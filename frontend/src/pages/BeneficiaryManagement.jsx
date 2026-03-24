import React, { useState, useEffect } from "react";
import { 
  FaEdit, 
  FaTrash, 
  FaFilePdf, 
  FaSearch, 
  FaUserGraduate, 
  FaUsers, 
  FaMapMarkerAlt, 
  FaMoneyBillWave, 
  FaIdCard,
  FaEye,
  FaPlus,
  FaTimesCircle,
  FaCheckCircle,
  FaDownload
} from "react-icons/fa";
import { MdPeople, MdAttachMoney, MdVerified } from "react-icons/md";
import { GiFamilyTree } from "react-icons/gi";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const BeneficiaryManagement = () => {
  const ngoEmail = localStorage.getItem("ngoEmail");
  const storageKey = `beneficiaries_${ngoEmail}`;

  const [beneficiaries, setBeneficiaries] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : [];
  });

  const [form, setForm] = useState({
    idNumber: "",
    name: "",
    type: "",
    location: "",
    amount: ""
  });

  const [editId, setEditId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  const [selectedBeneficiary, setSelectedBeneficiary] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(beneficiaries));
  }, [beneficiaries, storageKey]);

  // Statistics
  const totalBeneficiaries = beneficiaries.length;
  const totalAmount = beneficiaries.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const studentCount = beneficiaries.filter(b => b.type === "Student").length;
  const communityCount = beneficiaries.filter(b => b.type === "Community").length;
  const averageAmount = totalBeneficiaries > 0 ? (totalAmount / totalBeneficiaries).toFixed(2) : 0;
  const uniqueLocations = [...new Set(beneficiaries.map(b => b.location))].length;

  // Filter and sort beneficiaries
  const filteredBeneficiaries = beneficiaries
    .filter((b) => {
      const search = searchTerm.toLowerCase();
      const matchSearch =
        (b.name && b.name.toLowerCase().includes(search)) ||
        (b.location && b.location.toLowerCase().includes(search)) ||
        (b.idNumber && b.idNumber.toLowerCase().includes(search));

      const matchType = filterType === "All" || b.type === filterType;
      return matchSearch && matchType;
    })
    .sort((a, b) => {
      let comp = 0;
      if (sortBy === "name") comp = (a.name || "").localeCompare(b.name || "");
      if (sortBy === "amount") comp = Number(a.amount || 0) - Number(b.amount || 0);
      if (sortBy === "location") comp = (a.location || "").localeCompare(b.location || "");
      if (sortBy === "id") comp = (a.idNumber || "").localeCompare(b.idNumber || "");
      return sortOrder === "asc" ? comp : -comp;
    });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (editId) {
      const updated = beneficiaries.map((item) =>
        item.id === editId ? { ...item, ...form } : item
      );
      setBeneficiaries(updated);
      setEditId(null);
      
      setTimeout(() => {
        setIsSubmitting(false);
        showNotification("Beneficiary updated successfully!", "success");
      }, 500);
    } else {
      const newBeneficiary = {
        id: Date.now(),
        ...form
      };
      setBeneficiaries([...beneficiaries, newBeneficiary]);
      
      setTimeout(() => {
        setIsSubmitting(false);
        showNotification("Beneficiary added successfully!", "success");
      }, 500);
    }

    setForm({
      idNumber: "",
      name: "",
      type: "",
      location: "",
      amount: ""
    });
  };

  const handleEdit = (item) => {
    setForm({
      idNumber: item.idNumber || "",
      name: item.name || "",
      type: item.type || "",
      location: item.location || "",
      amount: item.amount || ""
    });
    setEditId(item.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
    showNotification("Editing beneficiary. Update and save changes.", "info");
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this beneficiary?")) {
      const updated = beneficiaries.filter((item) => item.id !== id);
      setBeneficiaries(updated);
      showNotification("Beneficiary deleted successfully!", "info");
    }
  };

  const handleView = (item) => {
    setSelectedBeneficiary(item);
    setShowModal(true);
  };

  const showNotification = (message, type) => {
    const notification = document.createElement('div');
    notification.className = `fixed top-24 right-4 px-6 py-3 rounded-lg shadow-lg z-50 animate-slideIn ${
      type === 'success' ? 'bg-green-500' : type === 'info' ? 'bg-blue-500' : 'bg-red-500'
    } text-white`;
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
  };

  const exportPDF = () => {
    const doc = new jsPDF();

    // Title with styling
    doc.setFontSize(22);
    doc.setTextColor(37, 99, 235);
    doc.text("NGO Beneficiary Report", 14, 15);

    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 22);
    doc.text(`Organization: ${ngoEmail || "N/A"}`, 14, 29);

    // Summary
    doc.setFontSize(11);
    doc.setTextColor(0, 0, 0);
    doc.text(`Total Beneficiaries: ${totalBeneficiaries}`, 14, 39);
    doc.text(`Total Amount: ₹${totalAmount.toLocaleString("en-IN")}`, 14, 46);
    doc.text(`Students: ${studentCount} | Communities: ${communityCount}`, 14, 53);

    const rows = beneficiaries.map((b) => [
      b.idNumber || "N/A",
      b.name || "N/A",
      b.type || "N/A",
      b.location || "N/A",
      "₹" + Number(b.amount || 0).toLocaleString("en-IN")
    ]);

    autoTable(doc, {
      head: [["ID", "Name", "Type", "Location", "Amount"]],
      body: rows,
      startY: 60,
      headStyles: { fillColor: [37, 99, 235], textColor: 255 },
      alternateRowStyles: { fillColor: [240, 240, 240] }
    });

    doc.save(`beneficiaries-report-${ngoEmail}.pdf`);
    showNotification("PDF exported successfully!", "success");
  };

  const clearFilters = () => {
    setSearchTerm("");
    setFilterType("All");
    setSortBy("name");
    setSortOrder("asc");
  };

  const getInitials = (name) => {
    if (!name) return "?";
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="pt-28 px-6 max-w-7xl mx-auto pb-12 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      
      {/* Decorative background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <MdPeople className="text-2xl text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Beneficiary Management
              </h1>
              <p className="text-gray-600 mt-1">
                Manage and track all beneficiaries and allocations
                {ngoEmail && <span className="ml-2 text-sm text-gray-400">({ngoEmail})</span>}
              </p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500 transform hover:scale-105 transition-all duration-300">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">Total Beneficiaries</p>
                <p className="text-3xl font-bold text-blue-600 mt-2">{totalBeneficiaries}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <MdPeople className="text-2xl text-blue-600" />
              </div>
            </div>
            <div className="mt-2 text-xs text-gray-500">+{totalBeneficiaries} registered</div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500 transform hover:scale-105 transition-all duration-300">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">Total Allocated</p>
                <p className="text-3xl font-bold text-green-600 mt-2">₹{totalAmount.toLocaleString("en-IN")}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <MdAttachMoney className="text-2xl text-green-600" />
              </div>
            </div>
            <div className="mt-2 text-xs text-gray-500">Avg: ₹{averageAmount}</div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-purple-500 transform hover:scale-105 transition-all duration-300">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">Students</p>
                <p className="text-3xl font-bold text-purple-600 mt-2">{studentCount}</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-lg">
                <FaUserGraduate className="text-2xl text-purple-600" />
              </div>
            </div>
            <div className="mt-2 text-xs text-gray-500">{((studentCount/totalBeneficiaries)*100 || 0).toFixed(1)}% of total</div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-orange-500 transform hover:scale-105 transition-all duration-300">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">Communities</p>
                <p className="text-3xl font-bold text-orange-600 mt-2">{communityCount}</p>
              </div>
              <div className="p-3 bg-orange-100 rounded-lg">
                <GiFamilyTree className="text-2xl text-orange-600" />
              </div>
            </div>
            <div className="mt-2 text-xs text-gray-500">{uniqueLocations} locations</div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8 transform hover:shadow-xl transition-all duration-300">
          <div className="flex items-center gap-2 mb-6">
            <div className={`p-2 rounded-lg ${editId ? 'bg-yellow-100' : 'bg-blue-100'}`}>
              {editId ? <FaEdit className="text-yellow-600" /> : <FaPlus className="text-blue-600" />}
            </div>
            <h2 className="text-xl font-semibold text-gray-800">
              {editId ? "Edit Beneficiary" : "Add New Beneficiary"}
            </h2>
            {editId && (
              <button
                onClick={() => {
                  setEditId(null);
                  setForm({ idNumber: "", name: "", type: "", location: "", amount: "" });
                }}
                className="ml-auto text-sm text-gray-500 hover:text-gray-700 bg-gray-100 px-3 py-1 rounded-full"
              >
                Cancel Edit
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="grid md:grid-cols-5 gap-4">
            <div className="relative">
              <FaIdCard className="absolute left-3 top-3.5 text-gray-400" />
              <input
                type="text"
                placeholder="Beneficiary ID"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                value={form.idNumber}
                onChange={(e) => setForm({ ...form, idNumber: e.target.value })}
                required
              />
            </div>

            <div className="relative">
              <FaUserGraduate className="absolute left-3 top-3.5 text-gray-400" />
              <input
                type="text"
                placeholder="Full Name"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>

            <div className="relative">
              <FaUsers className="absolute left-3 top-3.5 text-gray-400" />
              <select
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all appearance-none bg-white"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                required
              >
                <option value="">Select Type</option>
                <option>Student</option>
                <option>Community</option>
              </select>
            </div>

            <div className="relative">
              <FaMapMarkerAlt className="absolute left-3 top-3.5 text-gray-400" />
              <input
                type="text"
                placeholder="Location"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                required
              />
            </div>

            <div className="relative">
              <FaMoneyBillWave className="absolute left-3 top-3.5 text-gray-400" />
              <input
                type="number"
                placeholder="Amount"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                required
              />
              <span className="absolute right-3 top-3 text-gray-400">₹</span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`md:col-span-5 py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg ${
                editId 
                  ? "bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 shadow-yellow-500/25" 
                  : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-blue-600/25"
              } text-white`}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </span>
              ) : (
                editId ? "Update Beneficiary" : "Add Beneficiary"
              )}
            </button>
          </form>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-xl shadow-lg p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <FaSearch className="absolute left-3 top-3.5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by ID, name, or location..."
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex gap-2">
              <select
                className="px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white min-w-[140px]"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option value="All">All Types</option>
                <option>Student</option>
                <option>Community</option>
              </select>

              <select
                className="px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white min-w-[140px]"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="name">Sort by Name</option>
                <option value="id">Sort by ID</option>
                <option value="amount">Sort by Amount</option>
                <option value="location">Sort by Location</option>
              </select>

              <button
                onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
                className="px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition min-w-[50px] flex items-center justify-center"
              >
                {sortOrder === "asc" ? "↑" : "↓"}
              </button>

              <button
                onClick={exportPDF}
                className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-300 shadow-lg shadow-green-600/25"
              >
                <FaFilePdf /> Export
              </button>
            </div>
          </div>

          {/* Active Filters */}
          {(searchTerm || filterType !== "All") && (
            <div className="flex items-center gap-2 mt-3">
              <span className="text-sm text-gray-500">Active filters:</span>
              {searchTerm && (
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm flex items-center gap-1">
                  Search: {searchTerm}
                  <button onClick={() => setSearchTerm("")} className="ml-1 hover:text-blue-900">×</button>
                </span>
              )}
              {filterType !== "All" && (
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm flex items-center gap-1">
                  Type: {filterType}
                  <button onClick={() => setFilterType("All")} className="ml-1 hover:text-purple-900">×</button>
                </span>
              )}
              <button
                onClick={clearFilters}
                className="text-sm text-gray-500 hover:text-gray-700 underline"
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gradient-to-r from-blue-50 to-purple-50">
                  <th className="p-4 text-gray-700 font-semibold">ID</th>
                  <th className="p-4 text-gray-700 font-semibold">Name</th>
                  <th className="p-4 text-gray-700 font-semibold">Type</th>
                  <th className="p-4 text-gray-700 font-semibold">Location</th>
                  <th className="p-4 text-gray-700 font-semibold">Amount</th>
                  <th className="p-4 text-gray-700 font-semibold text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredBeneficiaries.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="p-8 text-center text-gray-500">
                      <MdPeople className="text-4xl text-gray-300 mx-auto mb-2" />
                      <p>No beneficiaries found</p>
                      <button
                        onClick={clearFilters}
                        className="mt-2 text-blue-600 hover:text-blue-700 text-sm"
                      >
                        Clear filters
                      </button>
                    </td>
                  </tr>
                ) : (
                  filteredBeneficiaries.map((item) => (
                    <tr 
                      key={item.id} 
                      className="border-b border-gray-100 hover:bg-gray-50 transition-all duration-200"
                    >
                      <td className="p-4">
                        <span className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">
                          {item.idNumber || "N/A"}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium
                            ${item.type === 'Student' ? 'bg-purple-500' : 'bg-orange-500'}`}>
                            {getInitials(item.name)}
                          </div>
                          <span className="font-medium text-gray-800">{item.name || "N/A"}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium inline-flex items-center gap-1
                          ${item.type === 'Student' 
                            ? 'bg-purple-100 text-purple-700 border border-purple-200' 
                            : 'bg-orange-100 text-orange-700 border border-orange-200'}`}>
                          {item.type === 'Student' ? <FaUserGraduate className="text-xs" /> : <FaUsers className="text-xs" />}
                          {item.type || "N/A"}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-1 text-gray-600">
                          <FaMapMarkerAlt className="text-xs text-gray-400" />
                          {item.location || "N/A"}
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="font-medium text-green-600">
                          ₹{Number(item.amount || 0).toLocaleString("en-IN")}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => handleView(item)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 hover:scale-110"
                            title="View Details"
                          >
                            <FaEye className="text-lg" />
                          </button>
                          <button
                            onClick={() => handleEdit(item)}
                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-all duration-200 hover:scale-110"
                            title="Edit"
                          >
                            <FaEdit className="text-lg" />
                          </button>
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 hover:scale-110"
                            title="Delete"
                          >
                            <FaTrash className="text-lg" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="bg-gray-50 px-4 py-3 flex justify-between items-center border-t border-gray-200">
            <p className="text-sm text-gray-600">
              Showing {filteredBeneficiaries.length} of {beneficiaries.length} beneficiaries
            </p>
            <div className="flex gap-2">
              <button className="px-3 py-1 border rounded hover:bg-gray-100 transition text-sm">
                Previous
              </button>
              <button className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition text-sm">
                1
              </button>
              <button className="px-3 py-1 border rounded hover:bg-gray-100 transition text-sm">
                Next
              </button>
            </div>
          </div>
        </div>

        {/* View Modal */}
        {showModal && selectedBeneficiary && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 max-w-md w-full transform scale-100 transition-all">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold">Beneficiary Details</h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <FaTimesCircle />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white text-xl font-medium
                    ${selectedBeneficiary.type === 'Student' ? 'bg-purple-500' : 'bg-orange-500'}`}>
                    {getInitials(selectedBeneficiary.name)}
                  </div>
                  <div>
                    <p className="font-semibold text-lg">{selectedBeneficiary.name}</p>
                    <p className="text-sm text-gray-600">ID: {selectedBeneficiary.idNumber}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="text-xs text-blue-600">Type</p>
                    <p className="font-medium">{selectedBeneficiary.type}</p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg">
                    <p className="text-xs text-green-600">Amount</p>
                    <p className="font-medium text-green-600">
                      ₹{Number(selectedBeneficiary.amount).toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg col-span-2">
                    <p className="text-xs text-purple-600">Location</p>
                    <p className="font-medium">{selectedBeneficiary.location}</p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 mt-6">
                <button
                  onClick={() => {
                    handleEdit(selectedBeneficiary);
                    setShowModal(false);
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Edit
                </button>
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border rounded-lg hover:bg-gray-50"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add custom CSS for animations */}
      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .animate-slideIn {
          animation: slideIn 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default BeneficiaryManagement;