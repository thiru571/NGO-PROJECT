import React, { useState, useEffect } from "react";
import { 
  FaEdit, 
  FaTrash, 
  FaFilePdf, 
  FaSearch, 
  FaFilter, 
  FaCalendarAlt, 
  FaUser, 
  FaMoneyBillWave, 
  FaProjectDiagram, 
  FaCreditCard,
  FaSortAmountDown,
  FaSortAmountUp,
  FaDownload,
  FaEye,
  FaCheckCircle,
  FaTimesCircle,
  FaClock,
  FaHandHoldingHeart,
  FaChartPie
} from "react-icons/fa";
import { MdPayment, MdVerified, MdAttachMoney } from "react-icons/md";
import { BsGraphUp, BsFillLightningFill } from "react-icons/bs";
import { GiTakeMyMoney } from "react-icons/gi";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const DonationTracking = () => {
  const userEmail = localStorage.getItem("ngoEmail");
  const storageKey = `donations_${userEmail}`;

  const [donations, setDonations] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : [];
  });

  const [form, setForm] = useState({
    donor: "",
    amount: "",
    project: "",
    date: "",
    paymentMethod: ""
  });

  const [editId, setEditId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterMethod, setFilterMethod] = useState("All");
  const [sortBy, setSortBy] = useState("date");
  const [sortOrder, setSortOrder] = useState("desc");
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const [selectedDonation, setSelectedDonation] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(donations));
  }, [donations, storageKey]);

  // Statistics
  const totalAmount = donations.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalDonors = new Set(donations.map(d => d.donor)).size;
  const averageDonation = donations.length > 0 ? (totalAmount / donations.length).toFixed(2) : 0;
  
  // Payment method distribution
  const paymentMethods = donations.reduce((acc, curr) => {
    acc[curr.paymentMethod] = (acc[curr.paymentMethod] || 0) + 1;
    return acc;
  }, {});
  
  const topMethod = Object.keys(paymentMethods).length > 0 
    ? Object.entries(paymentMethods).sort((a,b) => b[1] - a[1])[0][0]
    : "N/A";

  // Filter and sort donations
  const filteredDonations = donations
    .filter(donation => {
      const matchesSearch =
        (donation.donor && donation.donor.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (donation.project && donation.project.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesMethod =
        filterMethod === "All" || donation.paymentMethod === filterMethod;

      let matchesDate = true;

      if (dateRange.start && dateRange.end) {
        const donationDate = new Date(donation.date);
        const startDate = new Date(dateRange.start);
        const endDate = new Date(dateRange.end);
        matchesDate = donationDate >= startDate && donationDate <= endDate;
      }

      return matchesSearch && matchesMethod && matchesDate;
    })
    .sort((a, b) => {
      let comparison = 0;

      if (sortBy === "amount") comparison = Number(a.amount || 0) - Number(b.amount || 0);
      if (sortBy === "date") comparison = new Date(a.date) - new Date(b.date);
      if (sortBy === "donor") comparison = (a.donor || "").localeCompare(b.donor || "");

      return sortOrder === "asc" ? comparison : -comparison;
    });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (editId) {
      const updated = donations.map((item) =>
        item.id === editId ? { ...form, id: editId, amount: Number(form.amount) } : item
      );
      setDonations(updated);
      setEditId(null);
      
      setTimeout(() => {
        setIsSubmitting(false);
        showNotification("Donation updated successfully!", "success");
      }, 500);
    } else {
      const newDonation = {
        id: Date.now(),
        donor: form.donor,
        amount: Number(form.amount),
        project: form.project,
        date: form.date,
        paymentMethod: form.paymentMethod
      };
      setDonations([...donations, newDonation]);
      
      setTimeout(() => {
        setIsSubmitting(false);
        showNotification("Donation added successfully!", "success");
      }, 500);
    }

    setForm({
      donor: "",
      amount: "",
      project: "",
      date: "",
      paymentMethod: ""
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this donation?")) {
      setDonations(donations.filter((item) => item.id !== id));
      showNotification("Donation deleted successfully!", "info");
    }
  };

  const handleEdit = (item) => {
    setForm({
      donor: item.donor || "",
      amount: item.amount || "",
      project: item.project || "",
      date: item.date || "",
      paymentMethod: item.paymentMethod || ""
    });
    setEditId(item.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
    showNotification("Editing donation. Update and save changes.", "info");
  };

  const handleView = (item) => {
    setSelectedDonation(item);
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

  // Title
  doc.setFontSize(22);
  doc.setTextColor(22, 163, 74);
  doc.text("NGO Donation Report", 14, 15);

  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 22);
  doc.text(`Organization: ${userEmail || "N/A"}`, 14, 29);

  // Summary
  doc.setFontSize(11);
  doc.setTextColor(0, 0, 0);

  doc.text(`Total Donations: Rs. ${Number(totalAmount).toLocaleString("en-IN")}`, 14, 40);
  doc.text(`Total Donors: ${totalDonors}`, 14, 47);
  doc.text(`Average Donation: Rs. ${Number(averageDonation).toLocaleString("en-IN")}`, 14, 54);

  // Table
  const tableColumn = ["Donor Name", "Amount", "Project", "Date", "Payment Method"];

  const tableRows = donations.map((item) => [
    item.donor || "N/A",
    "Rs. " + Number(item.amount || 0).toLocaleString("en-IN"),
    item.project || "N/A",
    item.date ? new Date(item.date).toLocaleDateString() : "N/A",
    item.paymentMethod || "N/A"
  ]);

  autoTable(doc, {
    head: [tableColumn],
    body: tableRows,
    startY: 60,
    headStyles: {
      fillColor: [22, 163, 74],
      textColor: 255
    },
    alternateRowStyles: {
      fillColor: [240, 240, 240]
    }
  });

  doc.save(`ngo-donation-report-${userEmail}.pdf`);
  showNotification("PDF exported successfully!", "success");
};

  const clearFilters = () => {
    setSearchTerm("");
    setFilterMethod("All");
    setDateRange({ start: "", end: "" });
    setSortBy("date");
    setSortOrder("desc");
  };

  const getPaymentMethodColor = (method) => {
    switch(method) {
      case "Cash": return "bg-green-100 text-green-700 border-green-200";
      case "UPI": return "bg-blue-100 text-blue-700 border-blue-200";
      case "Bank Transfer": return "bg-purple-100 text-purple-700 border-purple-200";
      case "Credit Card": return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "Debit Card": return "bg-orange-100 text-orange-700 border-orange-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <div className="pt-28 px-6 max-w-7xl mx-auto pb-12 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      
      {/* Decorative background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
              <GiTakeMyMoney className="text-2xl text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                Donation Tracking
              </h1>
              <p className="text-gray-600 mt-1">
                Track and manage all donations efficiently
                {userEmail && <span className="ml-2 text-sm text-gray-400">({userEmail})</span>}
              </p>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500 transform hover:scale-105 transition-all duration-300">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">Total Donations</p>
                <p className="text-3xl font-bold text-green-600 mt-2">₹{totalAmount.toLocaleString()}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <FaMoneyBillWave className="text-2xl text-green-600" />
              </div>
            </div>
            <div className="mt-2 text-xs text-gray-500">{donations.length} transactions</div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500 transform hover:scale-105 transition-all duration-300">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">Total Donors</p>
                <p className="text-3xl font-bold text-blue-600 mt-2">{totalDonors}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <FaUser className="text-2xl text-blue-600" />
              </div>
            </div>
            <div className="mt-2 text-xs text-gray-500">Unique contributors</div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-purple-500 transform hover:scale-105 transition-all duration-300">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">Average Donation</p>
                <p className="text-3xl font-bold text-purple-600 mt-2">₹{averageDonation}</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-lg">
                <BsGraphUp className="text-2xl text-purple-600" />
              </div>
            </div>
            <div className="mt-2 text-xs text-gray-500">Per transaction</div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-yellow-500 transform hover:scale-105 transition-all duration-300">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">Top Method</p>
                <p className="text-3xl font-bold text-yellow-600 mt-2">{topMethod}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-lg">
                <MdPayment className="text-2xl text-yellow-600" />
              </div>
            </div>
            <div className="mt-2 text-xs text-gray-500">Most used</div>
          </div>
        </div>

        {/* Add/Edit Form - Enhanced */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8 transform hover:shadow-xl transition-all duration-300">
          <div className="flex items-center gap-2 mb-6">
            <div className={`p-2 rounded-lg ${editId ? 'bg-yellow-100' : 'bg-green-100'}`}>
              {editId ? <FaEdit className="text-yellow-600" /> : <FaHandHoldingHeart className="text-green-600" />}
            </div>
            <h2 className="text-xl font-semibold text-gray-800">
              {editId ? "Edit Donation" : "Add New Donation"}
            </h2>
            {editId && (
              <button
                onClick={() => {
                  setEditId(null);
                  setForm({ donor: "", amount: "", project: "", date: "", paymentMethod: "" });
                }}
                className="ml-auto text-sm text-gray-500 hover:text-gray-700 bg-gray-100 px-3 py-1 rounded-full"
              >
                Cancel Edit
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="grid md:grid-cols-5 gap-4">
            <div className="relative">
              <FaUser className="absolute left-3 top-3.5 text-gray-400" />
              <input
                type="text"
                placeholder="Donor Name"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                value={form.donor}
                onChange={(e) => setForm({ ...form, donor: e.target.value })}
                required
              />
            </div>

            <div className="relative">
              <FaMoneyBillWave className="absolute left-3 top-3.5 text-gray-400" />
              <input
                type="number"
                placeholder="Amount"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                required
              />
              <span className="absolute right-3 top-3 text-gray-400">₹</span>
            </div>

            <div className="relative">
              <FaProjectDiagram className="absolute left-3 top-3.5 text-gray-400" />
              <input
                type="text"
                placeholder="Project"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                value={form.project}
                onChange={(e) => setForm({ ...form, project: e.target.value })}
                required
              />
            </div>

            <div className="relative">
              <FaCalendarAlt className="absolute left-3 top-3.5 text-gray-400" />
              <input
                type="date"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                required
              />
            </div>

            <div className="relative">
              <FaCreditCard className="absolute left-3 top-3.5 text-gray-400" />
              <select
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all appearance-none bg-white"
                value={form.paymentMethod}
                onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
                required
              >
                <option value="">Payment Method</option>
                <option>Cash</option>
                <option>UPI</option>
                <option>Bank Transfer</option>
                <option>Credit Card</option>
                <option>Debit Card</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`md:col-span-5 py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg ${
                editId 
                  ? "bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 shadow-yellow-500/25" 
                  : "bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-green-600/25"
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
                editId ? "Update Donation" : "Add Donation"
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
                placeholder="Search by donor or project..."
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex gap-2">
              <select
                className="px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none bg-white min-w-[140px]"
                value={filterMethod}
                onChange={(e) => setFilterMethod(e.target.value)}
              >
                <option value="All">All Methods</option>
                <option>Cash</option>
                <option>UPI</option>
                <option>Bank Transfer</option>
                <option>Credit Card</option>
                <option>Debit Card</option>
              </select>

              <select
                className="px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none bg-white min-w-[140px]"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="date">Sort by Date</option>
                <option value="amount">Sort by Amount</option>
                <option value="donor">Sort by Donor</option>
              </select>

              <button
                onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
                className="px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition min-w-[50px] flex items-center justify-center"
              >
                {sortOrder === "asc" ? <FaSortAmountUp /> : <FaSortAmountDown />}
              </button>

              <button
                onClick={exportPDF}
                className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all duration-300 shadow-lg shadow-green-600/25"
              >
                <FaFilePdf /> Export
              </button>
            </div>
          </div>

          {/* Date Range Filter */}
          <div className="flex flex-col md:flex-row gap-4 mt-4">
            <div className="flex-1 relative">
              <FaCalendarAlt className="absolute left-3 top-3.5 text-gray-400" />
              <input
                type="date"
                placeholder="Start Date"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                value={dateRange.start}
                onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
              />
            </div>
            <div className="flex-1 relative">
              <FaCalendarAlt className="absolute left-3 top-3.5 text-gray-400" />
              <input
                type="date"
                placeholder="End Date"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                value={dateRange.end}
                onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
              />
            </div>
          </div>

          {/* Active Filters */}
          {(searchTerm || filterMethod !== "All" || dateRange.start || dateRange.end) && (
            <div className="flex items-center gap-2 mt-3 flex-wrap">
              <span className="text-sm text-gray-500">Active filters:</span>
              {searchTerm && (
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm flex items-center gap-1">
                  Search: {searchTerm}
                  <button onClick={() => setSearchTerm("")} className="ml-1 hover:text-green-900">×</button>
                </span>
              )}
              {filterMethod !== "All" && (
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm flex items-center gap-1">
                  Method: {filterMethod}
                  <button onClick={() => setFilterMethod("All")} className="ml-1 hover:text-blue-900">×</button>
                </span>
              )}
              {(dateRange.start || dateRange.end) && (
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm flex items-center gap-1">
                  Date Range
                  <button onClick={() => setDateRange({ start: "", end: "" })} className="ml-1 hover:text-purple-900">×</button>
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

        {/* Enhanced Table */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="flex justify-between items-center p-6 pb-2">
            <h2 className="text-xl font-semibold text-gray-800">
              Donation Records
            </h2>
            <span className="text-sm text-gray-500">
              Showing {filteredDonations.length} of {donations.length} donations
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gradient-to-r from-green-50 to-emerald-50">
                  <th className="p-4 text-gray-700 font-semibold">Donor</th>
                  <th className="p-4 text-gray-700 font-semibold">Amount</th>
                  <th className="p-4 text-gray-700 font-semibold">Project</th>
                  <th className="p-4 text-gray-700 font-semibold">Date</th>
                  <th className="p-4 text-gray-700 font-semibold">Payment Method</th>
                  <th className="p-4 text-gray-700 font-semibold text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredDonations.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="p-8 text-center text-gray-500">
                      <FaMoneyBillWave className="text-4xl text-gray-300 mx-auto mb-2" />
                      <p>No donations found</p>
                      <button
                        onClick={clearFilters}
                        className="mt-2 text-green-600 hover:text-green-700 text-sm"
                      >
                        Clear filters
                      </button>
                    </td>
                  </tr>
                ) : (
                  filteredDonations.map((item, index) => (
                    <tr 
                      key={item.id || index} 
                      className="border-b border-gray-100 hover:bg-gray-50 transition-all duration-200"
                    >
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                            <FaUser className="text-green-600 text-sm" />
                          </div>
                          <span className="font-medium text-gray-800">{item.donor || "N/A"}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="font-bold text-green-600">
                          ₹{Number(item.amount || 0).toLocaleString()}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-1">
                          <FaProjectDiagram className="text-xs text-gray-400" />
                          {item.project || "N/A"}
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-1">
                          <FaCalendarAlt className="text-xs text-gray-400" />
                          {item.date ? new Date(item.date).toLocaleDateString() : "N/A"}
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={`px-3 py-1.5 rounded-full text-sm font-medium inline-flex items-center gap-1 border ${getPaymentMethodColor(item.paymentMethod)}`}>
                          <FaCreditCard className="text-xs" />
                          {item.paymentMethod || "N/A"}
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
          <div className="bg-gray-50 px-6 py-3 flex justify-between items-center border-t border-gray-200">
            <p className="text-sm text-gray-600">
              Page 1 of 1
            </p>
            <div className="flex gap-2">
              <button className="px-3 py-1 border rounded hover:bg-gray-100 transition text-sm disabled:opacity-50" disabled>
                Previous
              </button>
              <button className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition text-sm">
                1
              </button>
              <button className="px-3 py-1 border rounded hover:bg-gray-100 transition text-sm disabled:opacity-50" disabled>
                Next
              </button>
            </div>
          </div>
        </div>

        {/* View Modal */}
        {showModal && selectedDonation && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 max-w-md w-full transform scale-100 transition-all">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-gray-800">Donation Details</h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <FaTimesCircle />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center text-white text-xl">
                    <FaUser />
                  </div>
                  <div>
                    <p className="font-semibold text-lg text-gray-800">{selectedDonation.donor}</p>
                    <p className="text-sm text-gray-600">Donation ID: {selectedDonation.id}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="text-xs text-blue-600">Amount</p>
                    <p className="font-bold text-green-600 text-lg">
                      ₹{Number(selectedDonation.amount).toLocaleString()}
                    </p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <p className="text-xs text-purple-600">Project</p>
                    <p className="font-medium">{selectedDonation.project}</p>
                  </div>
                  <div className="p-3 bg-yellow-50 rounded-lg">
                    <p className="text-xs text-yellow-600">Date</p>
                    <p className="font-medium">{new Date(selectedDonation.date).toLocaleDateString()}</p>
                  </div>
                  <div className="p-3 bg-orange-50 rounded-lg">
                    <p className="text-xs text-orange-600">Payment Method</p>
                    <p className={`font-medium inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${getPaymentMethodColor(selectedDonation.paymentMethod)}`}>
                      <FaCreditCard />
                      {selectedDonation.paymentMethod}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 mt-6">
                <button
                  onClick={() => {
                    handleEdit(selectedDonation);
                    setShowModal(false);
                  }}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition"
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

export default DonationTracking;