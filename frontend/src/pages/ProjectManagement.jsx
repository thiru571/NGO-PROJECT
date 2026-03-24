import { useState, useEffect } from "react";
import { 
  FaPlus, 
  FaEdit, 
  FaTrash, 
  FaFilePdf, 
  FaSearch, 
  FaChartBar,
  FaFilter,
  FaSortAmountDown,
  FaSortAmountUp,
  FaDownload,
  FaEye,
  FaCheckCircle,
  FaTimesCircle,
  FaClock,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaFolderOpen,
  FaProjectDiagram
} from "react-icons/fa";
import { MdVerified, MdLocationOn, MdAttachMoney, MdAnalytics } from "react-icons/md";
import { BsFillLightningFill, BsGraphUp } from "react-icons/bs";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const ProjectManagement = () => {
  const ngoEmail = localStorage.getItem("ngoEmail");

  const [projects, setProjects] = useState(() => {
    // Get all projects from all NGOs
    const allProjects = JSON.parse(localStorage.getItem("allNgoProjects")) || [];
    // Filter only current NGO's projects
    const myProjects = allProjects.filter(p => p.ngoEmail === ngoEmail);
    return myProjects.length > 0 ? myProjects : [];
  });

  const [form, setForm] = useState({
    name: "",
    location: "",
    budget: "",
    status: "Active"
  });

  const [editId, setEditId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  const [selectedProject, setSelectedProject] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Save projects with NGO email filtering
  useEffect(() => {
    // Get all projects from localStorage
    const allProjects = JSON.parse(localStorage.getItem("allNgoProjects")) || [];
    
    // Remove current NGO's old projects
    const otherNgoProjects = allProjects.filter(p => p.ngoEmail !== ngoEmail);
    
    // Add current NGO's projects with NGO email
    const currentNgoProjects = projects.map(p => ({ ...p, ngoEmail }));
    
    // Save back to localStorage
    const updatedAllProjects = [...otherNgoProjects, ...currentNgoProjects];
    localStorage.setItem("allNgoProjects", JSON.stringify(updatedAllProjects));
    
    // Also keep the old key for backward compatibility
    localStorage.setItem("ngoProjects", JSON.stringify(projects));
  }, [projects, ngoEmail]);

  /* ---------------- STATS ---------------- */
  const totalBudget = projects.reduce((sum, p) => sum + Number(p.budget || 0), 0);
  const activeProjects = projects.filter(p => p.status === "Active").length;
  const completedProjects = projects.filter(p => p.status === "Completed").length;
  const pendingProjects = projects.filter(p => p.status === "Pending").length;
  
  // Additional stats
  const averageBudget = projects.length > 0 ? (totalBudget / projects.length).toFixed(2) : 0;
  const uniqueLocations = [...new Set(projects.map(p => p.location))].length;

  /* ---------------- FILTER & SORT ---------------- */
  const filteredProjects = projects
    .filter((project) => {
      const matchSearch =
        (project.name && project.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (project.location && project.location.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchStatus = filterStatus === "All" || project.status === filterStatus;

      return matchSearch && matchStatus;
    })
    .sort((a, b) => {
      let comp = 0;
      
      if (sortBy === "name") comp = (a.name || "").localeCompare(b.name || "");
      if (sortBy === "budget") comp = Number(a.budget || 0) - Number(b.budget || 0);
      if (sortBy === "location") comp = (a.location || "").localeCompare(b.location || "");
      if (sortBy === "status") comp = (a.status || "").localeCompare(b.status || "");
      
      return sortOrder === "asc" ? comp : -comp;
    });

  /* ---------------- ADD / UPDATE ---------------- */
  const handleSubmit = (e) => {
  e.preventDefault();
  setIsSubmitting(true);

  if (editId !== null) {
    const updated = projects.map((item) =>
      item.id === editId
        ? { ...item, ...form, budget: Number(form.budget), ngoEmail }
        : item
    );

    setProjects(updated);
    setEditId(null);

    setTimeout(() => {
      setIsSubmitting(false);
      showNotification("Project updated successfully!", "success");
    }, 500);
  } 
  else {
    const newProject = {
      id: Date.now(),
      ...form,
      budget: Number(form.budget),
      ngoEmail
    };

    setProjects([...projects, newProject]);

    setTimeout(() => {
      setIsSubmitting(false);
      showNotification("Project added successfully!", "success");
    }, 500);
  }

  setForm({
    name: "",
    location: "",
    budget: "",
    status: "Active"
  });
};

  /* ---------------- EDIT ---------------- */
  const handleEdit = (item) => {
    setForm({
      name: item.name || "",
      location: item.location || "",
      budget: item.budget || "",
      status: item.status || "Active"
    });

    setEditId(item.id);
    
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
    
    showNotification("Editing project. Update and save changes.", "info");
  };

  /* ---------------- DELETE ---------------- */
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      const updated = projects.filter((item) => item.id !== id);
      setProjects(updated);
      showNotification("Project deleted successfully!", "info");
    }
  };

  /* ---------------- VIEW DETAILS ---------------- */
  const handleView = (project) => {
    setSelectedProject(project);
    setShowModal(true);
  };

  /* ---------------- NOTIFICATION ---------------- */
  const showNotification = (message, type) => {
    const notification = document.createElement('div');
    notification.className = `fixed top-24 right-4 px-6 py-3 rounded-lg shadow-lg z-50 animate-slideIn ${
      type === 'success' ? 'bg-green-500' : type === 'info' ? 'bg-blue-500' : 'bg-red-500'
    } text-white`;
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
  };

  /* ---------------- EXPORT PDF ---------------- */
  const exportPDF = () => {
  const doc = new jsPDF();

  // Title
  doc.setFontSize(22);
  doc.setTextColor(22, 163, 74);
  doc.text("NGO Project Report", 14, 15);

  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 22);
  doc.text(`Organization: ${ngoEmail || "N/A"}`, 14, 29);

  // Summary
  doc.setFontSize(11);
  doc.setTextColor(0, 0, 0);

  doc.text(`Total Projects: ${projects.length}`, 14, 40);
  doc.text(`Total Budget: Rs. ${Number(totalBudget).toLocaleString("en-IN")}`, 14, 47);
  doc.text(`Active: ${activeProjects} | Completed: ${completedProjects} | Pending: ${pendingProjects}`, 14, 54);

  // Table Data
  const rows = projects.map((p) => [
    p.name || "N/A",
    p.location || "N/A",
    "Rs. " + Number(p.budget || 0).toLocaleString("en-IN"),
    p.status || "N/A"
  ]);

  autoTable(doc, {
    head: [["Project", "Location", "Budget", "Status"]],
    body: rows,
    startY: 60,
    headStyles: {
      fillColor: [22, 163, 74],
      textColor: 255
    },
    alternateRowStyles: {
      fillColor: [240, 240, 240]
    }
  });

  doc.save(`ngo-project-report-${ngoEmail}.pdf`);
  showNotification("PDF exported successfully!", "success");
};

  const clearFilters = () => {
    setSearchTerm("");
    setFilterStatus("All");
    setSortBy("name");
    setSortOrder("asc");
  };

  const getStatusColor = (status) => {
    switch(status) {
      case "Active": return "bg-green-100 text-green-700 border-green-200";
      case "Completed": return "bg-blue-100 text-blue-700 border-blue-200";
      case "Pending": return "bg-yellow-100 text-yellow-700 border-yellow-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case "Active": return <FaCheckCircle className="text-xs" />;
      case "Completed": return <MdVerified className="text-xs" />;
      case "Pending": return <FaClock className="text-xs" />;
      default: return null;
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
              <FaProjectDiagram className="text-2xl text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                Project Management
              </h1>
              <p className="text-gray-600 mt-1">
                Manage and track all NGO projects efficiently
                {ngoEmail && <span className="ml-2 text-sm text-gray-400">({ngoEmail})</span>}
              </p>
            </div>
          </div>
        </div>

        {/* Enhanced Stats Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500 transform hover:scale-105 transition-all duration-300">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">Total Projects</p>
                <p className="text-3xl font-bold text-green-600 mt-2">{projects.length}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <FaFolderOpen className="text-2xl text-green-600" />
              </div>
            </div>
            <div className="mt-2 text-xs text-gray-500">+{projects.length} total</div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500 transform hover:scale-105 transition-all duration-300">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">Active Projects</p>
                <p className="text-3xl font-bold text-blue-600 mt-2">{activeProjects}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <div className="w-6 h-6 bg-blue-600 rounded-full animate-pulse"></div>
              </div>
            </div>
            <div className="mt-2 text-xs text-gray-500">{((activeProjects/projects.length)*100 || 0).toFixed(1)}% of total</div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-yellow-500 transform hover:scale-105 transition-all duration-300">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-3xl font-bold text-yellow-600 mt-2">{completedProjects}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-lg">
                <MdVerified className="text-2xl text-yellow-600" />
              </div>
            </div>
            <div className="mt-2 text-xs text-gray-500">{((completedProjects/projects.length)*100 || 0).toFixed(1)}% done</div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-purple-500 transform hover:scale-105 transition-all duration-300">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">Total Budget</p>
                <p className="text-3xl font-bold text-purple-600 mt-2">₹{totalBudget.toLocaleString()}</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-lg">
                <MdAttachMoney className="text-2xl text-purple-600" />
              </div>
            </div>
            <div className="mt-2 text-xs text-gray-500">Avg: ₹{averageBudget}</div>
          </div>
        </div>

        {/* Enhanced Form */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8 transform hover:shadow-xl transition-all duration-300">
          <div className="flex items-center gap-2 mb-6">
            <div className={`p-2 rounded-lg ${editId ? 'bg-yellow-100' : 'bg-green-100'}`}>
              {editId ? <FaEdit className="text-yellow-600" /> : <FaPlus className="text-green-600" />}
            </div>
            <h2 className="text-xl font-semibold text-gray-800">
              {editId ? "Edit Project" : "Add New Project"}
            </h2>
            {editId && (
              <button
                onClick={() => {
                  setEditId(null);
                  setForm({ name: "", location: "", budget: "", status: "Active" });
                }}
                className="ml-auto text-sm text-gray-500 hover:text-gray-700 bg-gray-100 px-3 py-1 rounded-full"
              >
                Cancel Edit
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="grid md:grid-cols-4 gap-4">
            <div className="relative">
              <FaProjectDiagram className="absolute left-3 top-3.5 text-gray-400" />
              <input
                type="text"
                placeholder="Project Name"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>

            <div className="relative">
              <FaMapMarkerAlt className="absolute left-3 top-3.5 text-gray-400" />
              <input
                type="text"
                placeholder="Location"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                required
              />
            </div>

            <div className="relative">
              <FaMoneyBillWave className="absolute left-3 top-3.5 text-gray-400" />
              <input
                type="number"
                placeholder="Budget"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                required
              />
              <span className="absolute right-3 top-3 text-gray-400">₹</span>
            </div>

            <div className="relative">
              <select
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all appearance-none bg-white"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option>Active</option>
                <option>Completed</option>
                <option>Pending</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`md:col-span-4 py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg ${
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
                editId ? "Update Project" : "Add Project"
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
                placeholder="Search projects by name or location..."
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex gap-2">
              <select
                className="px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none bg-white min-w-[140px]"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="All">All Status</option>
                <option>Active</option>
                <option>Completed</option>
                <option>Pending</option>
              </select>

              <select
                className="px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 outline-none bg-white min-w-[140px]"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="name">Sort by Name</option>
                <option value="budget">Sort by Budget</option>
                <option value="location">Sort by Location</option>
                <option value="status">Sort by Status</option>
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

          {/* Active Filters */}
          {(searchTerm || filterStatus !== "All") && (
            <div className="flex items-center gap-2 mt-3">
              <span className="text-sm text-gray-500">Active filters:</span>
              {searchTerm && (
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm flex items-center gap-1">
                  Search: {searchTerm}
                  <button onClick={() => setSearchTerm("")} className="ml-1 hover:text-green-900">×</button>
                </span>
              )}
              {filterStatus !== "All" && (
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm flex items-center gap-1">
                  Status: {filterStatus}
                  <button onClick={() => setFilterStatus("All")} className="ml-1 hover:text-blue-900">×</button>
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
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gradient-to-r from-green-50 to-emerald-50">
                  <th className="p-4 text-gray-700 font-semibold">Project Name</th>
                  <th className="p-4 text-gray-700 font-semibold">Location</th>
                  <th className="p-4 text-gray-700 font-semibold">Budget</th>
                  <th className="p-4 text-gray-700 font-semibold">Status</th>
                  <th className="p-4 text-gray-700 font-semibold text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredProjects.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="p-8 text-center text-gray-500">
                      <FaFolderOpen className="text-4xl text-gray-300 mx-auto mb-2" />
                      <p>No projects found</p>
                      <button
                        onClick={clearFilters}
                        className="mt-2 text-green-600 hover:text-green-700 text-sm"
                      >
                        Clear filters
                      </button>
                    </td>
                  </tr>
                ) : (
                  filteredProjects.map((project, index) => (
                    <tr 
                      key={project.id || index} 
                      className="border-b border-gray-100 hover:bg-gray-50 transition-all duration-200 transform hover:scale-[1.01]"
                    >
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                            <FaProjectDiagram className="text-green-600 text-sm" />
                          </div>
                          <span className="font-medium text-gray-800">{project.name || "N/A"}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-1 text-gray-600">
                          <FaMapMarkerAlt className="text-xs text-gray-400" />
                          {project.location || "N/A"}
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="font-medium text-green-600">
                          ₹{Number(project.budget || 0).toLocaleString()}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`px-3 py-1.5 rounded-full text-sm font-medium inline-flex items-center gap-1 border ${getStatusColor(project.status)}`}>
                          {getStatusIcon(project.status)}
                          {project.status || "N/A"}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => handleView(project)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 hover:scale-110"
                            title="View Details"
                          >
                            <FaEye className="text-lg" />
                          </button>
                          <button
                            onClick={() => handleEdit(project)}
                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-all duration-200 hover:scale-110"
                            title="Edit"
                          >
                            <FaEdit className="text-lg" />
                          </button>
                          <button
                            onClick={() => handleDelete(project.id)}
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
              Showing {filteredProjects.length} of {projects.length} projects
            </p>
            <div className="flex gap-2">
              <button className="px-3 py-1 border rounded hover:bg-gray-100 transition text-sm">
                Previous
              </button>
              <button className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition text-sm">
                1
              </button>
              <button className="px-3 py-1 border rounded hover:bg-gray-100 transition text-sm">
                Next
              </button>
            </div>
          </div>
        </div>

        {/* View Modal */}
        {showModal && selectedProject && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 max-w-md w-full transform scale-100 transition-all">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-gray-800">Project Details</h3>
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
                    <FaProjectDiagram />
                  </div>
                  <div>
                    <p className="font-semibold text-lg text-gray-800">{selectedProject.name}</p>
                    <p className="text-sm text-gray-600">ID: {selectedProject.id}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="text-xs text-blue-600">Location</p>
                    <p className="font-medium flex items-center gap-1">
                      <FaMapMarkerAlt className="text-blue-500 text-xs" />
                      {selectedProject.location}
                    </p>
                  </div>
                  <div className="p-3 bg-green-50 rounded-lg">
                    <p className="text-xs text-green-600">Budget</p>
                    <p className="font-medium text-green-600">
                      ₹{Number(selectedProject.budget).toLocaleString()}
                    </p>
                  </div>
                  <div className="p-3 bg-purple-50 rounded-lg">
                    <p className="text-xs text-purple-600">Status</p>
                    <p className={`font-medium inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${getStatusColor(selectedProject.status)}`}>
                      {getStatusIcon(selectedProject.status)}
                      {selectedProject.status}
                    </p>
                  </div>
                  <div className="p-3 bg-orange-50 rounded-lg">
                    <p className="text-xs text-orange-600">Organization</p>
                    <p className="font-medium text-sm truncate">{selectedProject.ngoEmail || ngoEmail}</p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 mt-6">
                <button
                  onClick={() => {
                    handleEdit(selectedProject);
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

export default ProjectManagement;