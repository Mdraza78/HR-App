import React, { useState } from "react";
import { Calendar, Clock, CheckCircle, XCircle, Plus, Search, Filter, Download, Eye, Edit, Trash2, CalendarDays, User, BarChart3, Check, X, Briefcase } from "lucide-react";
import "./AttendanceLeave.css";

const initialAttendanceData = [
  {
    id: 1,
    employeeId: 1,
    employeeName: "John Doe",
    date: "2025-09-11",
    checkIn: "09:00",
    checkOut: "17:30",
    status: "Present",
    workingHours: "8.5",
  },
  {
    id: 2,
    employeeId: 2,
    employeeName: "Jane Smith",
    date: "2025-09-11",
    checkIn: "09:15",
    checkOut: "17:45",
    status: "Present",
    workingHours: "8.5",
  },
  {
    id: 3,
    employeeId: 1,
    employeeName: "John Doe",
    date: "2025-09-10",
    checkIn: "",
    checkOut: "",
    status: "Absent",
    workingHours: "0",
  }
];

const initialLeaveData = [
  {
    id: 1,
    employeeId: 1,
    employeeName: "John Doe",
    leaveType: "Annual Leave",
    startDate: "2025-09-15",
    endDate: "2025-09-17",
    days: 3,
    reason: "Family vacation",
    status: "Approved",
    appliedDate: "2025-09-05",
  },
  {
    id: 2,
    employeeId: 2,
    employeeName: "Jane Smith",
    leaveType: "Sick Leave",
    startDate: "2025-09-12",
    endDate: "2025-09-12",
    days: 1,
    reason: "Medical appointment",
    status: "Pending",
    appliedDate: "2025-09-10",
  },
  {
    id: 3,
    employeeId: 1,
    employeeName: "John Doe",
    leaveType: "Personal Leave",
    startDate: "2025-09-20",
    endDate: "2025-09-22",
    days: 3,
    reason: "Personal matters",
    status: "Pending",
    appliedDate: "2025-09-08",
  }
];

// NEW: Initial Leave Balances Data
const initialLeaveBalances = [
  {
    id: 1,
    employeeId: 1,
    employeeName: "John Doe",
    department: "Engineering",
    position: "Senior Developer",
    annualLeave: { total: 21, used: 3, remaining: 18 },
    sickLeave: { total: 10, used: 0, remaining: 10 },
    personalLeave: { total: 5, used: 3, remaining: 2 },
    emergencyLeave: { total: 3, used: 0, remaining: 3 }
  },
  {
    id: 2,
    employeeId: 2,
    employeeName: "Jane Smith",
    department: "Marketing",
    position: "Marketing Manager",
    annualLeave: { total: 21, used: 2, remaining: 19 },
    sickLeave: { total: 10, used: 1, remaining: 9 },
    personalLeave: { total: 5, used: 0, remaining: 5 },
    emergencyLeave: { total: 3, used: 0, remaining: 3 }
  },
  {
    id: 3,
    employeeId: 3,
    employeeName: "Mike Johnson",
    department: "Finance",
    position: "Financial Analyst",
    annualLeave: { total: 18, used: 5, remaining: 13 },
    sickLeave: { total: 8, used: 2, remaining: 6 },
    personalLeave: { total: 4, used: 1, remaining: 3 },
    emergencyLeave: { total: 2, used: 1, remaining: 1 }
  }
];

function AttendanceLeave() {
  const [activeTab, setActiveTab] = useState("attendance");
  const [attendanceData, setAttendanceData] = useState(initialAttendanceData);
  const [leaveData, setLeaveData] = useState(initialLeaveData);
  const [leaveBalances, setLeaveBalances] = useState(initialLeaveBalances); // NEW
  const [showAttendanceForm, setShowAttendanceForm] = useState(false);
  const [showLeaveForm, setShowLeaveForm] = useState(false);
  const [showLeaveDetails, setShowLeaveDetails] = useState(false);
  const [showBalanceModal, setShowBalanceModal] = useState(false); // NEW
  const [selectedLeave, setSelectedLeave] = useState(null);
  const [selectedBalance, setSelectedBalance] = useState(null); // NEW
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [editingAttendance, setEditingAttendance] = useState(null);
  const [editingLeave, setEditingLeave] = useState(null);

  const [attendanceForm, setAttendanceForm] = useState({
    employeeId: "",
    employeeName: "",
    date: "",
    checkIn: "",
    checkOut: "",
    status: "Present"
  });

  const [leaveForm, setLeaveForm] = useState({
    employeeId: "",
    employeeName: "",
    leaveType: "Annual Leave",
    startDate: "",
    endDate: "",
    reason: "",
    status: "Pending"
  });

  // NEW: Balance form state
  const [balanceForm, setBalanceForm] = useState({
    employeeId: "",
    employeeName: "",
    department: "",
    position: "",
    annualLeaveTotal: "",
    sickLeaveTotal: "",
    personalLeaveTotal: "",
    emergencyLeaveTotal: ""
  });

  const ITEMS_PER_PAGE = 10;

  // Handle form changes (existing code remains the same)
  const handleAttendanceFormChange = (e) => {
    const { name, value } = e.target;
    setAttendanceForm(prev => ({
      ...prev,
      [name]: value
    }));

    if (name === "checkIn" || name === "checkOut") {
      const checkIn = name === "checkIn" ? value : attendanceForm.checkIn;
      const checkOut = name === "checkOut" ? value : attendanceForm.checkOut;
      
      if (checkIn && checkOut) {
        const startTime = new Date(`2000-01-01 ${checkIn}`);
        const endTime = new Date(`2000-01-01 ${checkOut}`);
        const diffMs = endTime - startTime;
        const diffHours = (diffMs / (1000 * 60 * 60)).toFixed(1);
        
        setAttendanceForm(prev => ({
          ...prev,
          workingHours: diffHours > 0 ? diffHours : "0"
        }));
      }
    }
  };

  const handleLeaveFormChange = (e) => {
    const { name, value } = e.target;
    setLeaveForm(prev => ({
      ...prev,
      [name]: value
    }));

    if (name === "startDate" || name === "endDate") {
      const startDate = name === "startDate" ? value : leaveForm.startDate;
      const endDate = name === "endDate" ? value : leaveForm.endDate;
      
      if (startDate && endDate) {
        const start = new Date(startDate);
        const end = new Date(endDate);
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
        
        setLeaveForm(prev => ({
          ...prev,
          days: diffDays
        }));
      }
    }
  };

  // NEW: Handle balance form changes
  const handleBalanceFormChange = (e) => {
    const { name, value } = e.target;
    setBalanceForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Filter data (existing code remains the same)
  const filteredAttendance = attendanceData.filter(record => {
    const matchesSearch = record.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.date.includes(searchTerm);
    const matchesFilter = filterStatus === "all" || record.status.toLowerCase() === filterStatus.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  const filteredLeave = leaveData.filter(record => {
    const matchesSearch = record.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.leaveType.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "all" || record.status.toLowerCase() === filterStatus.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  // NEW: Filter leave balances
  const filteredBalances = leaveBalances.filter(balance => {
    const matchesSearch = balance.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         balance.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         balance.position.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  // Pagination (updated to handle balances)
  const getCurrentData = () => {
    switch(activeTab) {
      case "attendance": return filteredAttendance;
      case "leave": return filteredLeave;
      case "balances": return filteredBalances;
      default: return [];
    }
  };

  const currentData = getCurrentData();
  const totalPages = Math.ceil(currentData.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentItems = currentData.slice(startIndex, endIndex);

  // Handle submissions (existing code remains the same)
  const handleAttendanceSubmit = (e) => {
    e.preventDefault();
    if (editingAttendance) {
      setAttendanceData(prev => prev.map(record => 
        record.id === editingAttendance.id ? { ...attendanceForm, id: editingAttendance.id } : record
      ));
      setEditingAttendance(null);
    } else {
      const newRecord = {
        ...attendanceForm,
        id: Math.max(...attendanceData.map(r => r.id), 0) + 1,
        workingHours: attendanceForm.workingHours || "0"
      };
      setAttendanceData(prev => [...prev, newRecord]);
    }
    setAttendanceForm({
      employeeId: "",
      employeeName: "",
      date: "",
      checkIn: "",
      checkOut: "",
      status: "Present"
    });
    setShowAttendanceForm(false);
  };

  const handleLeaveSubmit = (e) => {
    e.preventDefault();
    if (editingLeave) {
      setLeaveData(prev => prev.map(record => 
        record.id === editingLeave.id ? { ...leaveForm, id: editingLeave.id } : record
      ));
      setEditingLeave(null);
    } else {
      const newRecord = {
        ...leaveForm,
        id: Math.max(...leaveData.map(r => r.id), 0) + 1,
        appliedDate: new Date().toISOString().split('T')[0],
        days: leaveForm.days || 1
      };
      setLeaveData(prev => [...prev, newRecord]);
    }
    setLeaveForm({
      employeeId: "",
      employeeName: "",
      leaveType: "Annual Leave",
      startDate: "",
      endDate: "",
      reason: "",
      status: "Pending"
    });
    setShowLeaveForm(false);
  };

  // NEW: Handle balance submission
  const handleBalanceSubmit = (e) => {
    e.preventDefault();
    const newBalance = {
      id: Math.max(...leaveBalances.map(b => b.id), 0) + 1,
      employeeId: parseInt(balanceForm.employeeId),
      employeeName: balanceForm.employeeName,
      department: balanceForm.department,
      position: balanceForm.position,
      annualLeave: { 
        total: parseInt(balanceForm.annualLeaveTotal), 
        used: 0, 
        remaining: parseInt(balanceForm.annualLeaveTotal) 
      },
      sickLeave: { 
        total: parseInt(balanceForm.sickLeaveTotal), 
        used: 0, 
        remaining: parseInt(balanceForm.sickLeaveTotal) 
      },
      personalLeave: { 
        total: parseInt(balanceForm.personalLeaveTotal), 
        used: 0, 
        remaining: parseInt(balanceForm.personalLeaveTotal) 
      },
      emergencyLeave: { 
        total: parseInt(balanceForm.emergencyLeaveTotal), 
        used: 0, 
        remaining: parseInt(balanceForm.emergencyLeaveTotal) 
      }
    };
    setLeaveBalances(prev => [...prev, newBalance]);
    setBalanceForm({
      employeeId: "",
      employeeName: "",
      department: "",
      position: "",
      annualLeaveTotal: "",
      sickLeaveTotal: "",
      personalLeaveTotal: "",
      emergencyLeaveTotal: ""
    });
    setShowBalanceModal(false);
  };

  // Handle attendance edit/delete (existing code remains the same)
  const handleEditAttendance = (record) => {
    setEditingAttendance(record);
    setAttendanceForm({
      employeeId: record.employeeId,
      employeeName: record.employeeName,
      date: record.date,
      checkIn: record.checkIn,
      checkOut: record.checkOut,
      status: record.status,
      workingHours: record.workingHours
    });
    setShowAttendanceForm(true);
  };

  const handleDeleteAttendance = (id) => {
    setAttendanceData(prev => prev.filter(record => record.id !== id));
  };

  // Handle leave view details (existing code remains the same)
  const handleViewLeaveDetails = (record) => {
    setSelectedLeave(record);
    setShowLeaveDetails(true);
  };

  // NEW: Handle balance view details
  const handleViewBalanceDetails = (balance) => {
    setSelectedBalance(balance);
    // You can add a balance details modal here if needed
  };

  // Handle leave approve/reject from details modal (existing code remains the same)
  const handleApproveLeaveFromDetails = () => {
    if (selectedLeave) {
      setLeaveData(prev => prev.map(record => 
        record.id === selectedLeave.id ? { ...record, status: "Approved" } : record
      ));
      setSelectedLeave(prev => ({ ...prev, status: "Approved" }));
    }
  };

  const handleRejectLeaveFromDetails = () => {
    if (selectedLeave) {
      setLeaveData(prev => prev.map(record => 
        record.id === selectedLeave.id ? { ...record, status: "Rejected" } : record
      ));
      setSelectedLeave(prev => ({ ...prev, status: "Rejected" }));
    }
  };

  // Close forms (existing code remains the same with balance additions)
  const handleCloseAttendanceForm = () => {
    setShowAttendanceForm(false);
    setEditingAttendance(null);
    setAttendanceForm({
      employeeId: "",
      employeeName: "",
      date: "",
      checkIn: "",
      checkOut: "",
      status: "Present"
    });
  };

  const handleCloseLeaveForm = () => {
    setShowLeaveForm(false);
    setEditingLeave(null);
    setLeaveForm({
      employeeId: "",
      employeeName: "",
      leaveType: "Annual Leave",
      startDate: "",
      endDate: "",
      reason: "",
      status: "Pending"
    });
  };

  const handleCloseLeaveDetails = () => {
    setShowLeaveDetails(false);
    setSelectedLeave(null);
  };

  // NEW: Close balance modal
  const handleCloseBalanceModal = () => {
    setShowBalanceModal(false);
    setBalanceForm({
      employeeId: "",
      employeeName: "",
      department: "",
      position: "",
      annualLeaveTotal: "",
      sickLeaveTotal: "",
      personalLeaveTotal: "",
      emergencyLeaveTotal: ""
    });
  };

  return (
    <div className="attendance-leave-container">
      {/* Header */}
      <div className="attendance-header">
        <h2>Attendance & Leave Management</h2>
        <div className="header-actions">
          <div className="search-container">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search records..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="filter-container">
            <Filter size={18} className="filter-icon" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Status</option>
              {activeTab === "attendance" ? (
                <>
                  <option value="present">Present</option>
                  <option value="absent">Absent</option>
                  <option value="late">Late</option>
                </>
              ) : activeTab === "leave" ? (
                <>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </>
              ) : null}
            </select>
          </div>
          <button className="export-btn">
            <Download size={18} />
            Export
          </button>
        </div>
      </div>

      {/* Tab Navigation - UPDATED with Balances tab */}
      <div className="tab-navigation">
        <button
          className={`tab-btn ${activeTab === "attendance" ? "active" : ""}`}
          onClick={() => setActiveTab("attendance")}
        >
          <Clock size={20} />
          Attendance
        </button>
        <button
          className={`tab-btn ${activeTab === "leave" ? "active" : ""}`}
          onClick={() => setActiveTab("leave")}
        >
          <CalendarDays size={20} />
          Leave Management
        </button>
        <button
          className={`tab-btn ${activeTab === "balances" ? "active" : ""}`}
          onClick={() => setActiveTab("balances")}
        >
          <Briefcase size={20} />
          Leave Balances
        </button>
        <button
          className={`tab-btn ${activeTab === "reports" ? "active" : ""}`}
          onClick={() => setActiveTab("reports")}
        >
          <BarChart3 size={20} />
          Reports
        </button>
      </div>

      {/* Content based on active tab */}
      {activeTab === "attendance" && (
        <div className="attendance-content">
          <div className="content-header">
            <h3>Attendance Records</h3>
            <button
              className="add-btn"
              onClick={() => setShowAttendanceForm(true)}
            >
              <Plus size={18} />
              Mark Attendance
            </button>
          </div>

          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Date</th>
                  <th>Check In</th>
                  <th>Check Out</th>
                  <th>Working Hours</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.map(record => (
                  <tr key={record.id}>
                    <td>
                      <div className="employee-info">
                        <User size={16} className="employee-icon" />
                        {record.employeeName}
                      </div>
                    </td>
                    <td>{record.date}</td>
                    <td>{record.checkIn || "-"}</td>
                    <td>{record.checkOut || "-"}</td>
                    <td>{record.workingHours}h</td>
                    <td>
                      <span className={`status-badge ${record.status.toLowerCase()}`}>
                        {record.status === "Present" && <CheckCircle size={14} />}
                        {record.status === "Absent" && <XCircle size={14} />}
                        {record.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="edit-btn"
                          onClick={() => handleEditAttendance(record)}
                          title="Edit"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          className="delete-btn"
                          onClick={() => handleDeleteAttendance(record.id)}
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "leave" && (
        <div className="leave-content">
          <div className="content-header">
            <h3>Leave Applications</h3>
            <button
              className="add-btn"
              onClick={() => setShowLeaveForm(true)}
            >
              <Plus size={18} />
              Apply Leave
            </button>
          </div>

          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Leave Type</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.map(record => (
                  <tr key={record.id}>
                    <td>
                      <div className="employee-info">
                        <User size={16} className="employee-icon" />
                        {record.employeeName}
                      </div>
                    </td>
                    <td>{record.leaveType}</td>
                    <td>
                      <span className={`status-badge ${record.status.toLowerCase()}`}>
                        {record.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="view-details-btn"
                          onClick={() => handleViewLeaveDetails(record)}
                          title="View Details"
                        >
                          <Eye size={16} />
                          View Details
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* NEW: Leave Balances Tab Content */}
      {activeTab === "balances" && (
        <div className="balances-content">
          <div className="content-header">
            <h3>Employee Leave Balances</h3>
            <button
              className="add-btn"
              onClick={() => setShowBalanceModal(true)}
            >
              <Plus size={18} />
              Add Balance
            </button>
          </div>

          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Department</th>
                  <th>Position</th>
                  <th>Annual Leave</th>
                  <th>Sick Leave</th>
                  <th>Personal Leave</th>
                  <th>Emergency Leave</th>
                  <th>Total Remaining</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.map(balance => {
                  const totalRemaining = balance.annualLeave.remaining + 
                                       balance.sickLeave.remaining + 
                                       balance.personalLeave.remaining + 
                                       balance.emergencyLeave.remaining;
                  return (
                    <tr key={balance.id}>
                      <td>
                        <div className="employee-info">
                          <User size={16} className="employee-icon" />
                          <div>
                            <div className="employee-name">{balance.employeeName}</div>
                            <div className="employee-id">ID: {balance.employeeId}</div>
                          </div>
                        </div>
                      </td>
                      <td>{balance.department}</td>
                      <td>{balance.position}</td>
                      <td>
                        <div className="balance-info">
                          <div className="balance-numbers">
                            {balance.annualLeave.remaining}/{balance.annualLeave.total}
                          </div>
                          <div className="balance-bar">
                            <div 
                              className="balance-used" 
                              style={{
                                width: `${(balance.annualLeave.used / balance.annualLeave.total) * 100}%`
                              }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="balance-info">
                          <div className="balance-numbers">
                            {balance.sickLeave.remaining}/{balance.sickLeave.total}
                          </div>
                          <div className="balance-bar">
                            <div 
                              className="balance-used" 
                              style={{
                                width: `${(balance.sickLeave.used / balance.sickLeave.total) * 100}%`
                              }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="balance-info">
                          <div className="balance-numbers">
                            {balance.personalLeave.remaining}/{balance.personalLeave.total}
                          </div>
                          <div className="balance-bar">
                            <div 
                              className="balance-used" 
                              style={{
                                width: `${(balance.personalLeave.used / balance.personalLeave.total) * 100}%`
                              }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="balance-info">
                          <div className="balance-numbers">
                            {balance.emergencyLeave.remaining}/{balance.emergencyLeave.total}
                          </div>
                          <div className="balance-bar">
                            <div 
                              className="balance-used" 
                              style={{
                                width: `${(balance.emergencyLeave.used / balance.emergencyLeave.total) * 100}%`
                              }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="total-remaining">{totalRemaining} days</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "reports" && (
        <div className="reports-content">
          <h3>Attendance & Leave Reports</h3>
          <p>Reports functionality coming soon...</p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination-container">
          <div className="pagination-info">
            Showing {startIndex + 1}-{Math.min(endIndex, currentData.length)} of {currentData.length} records
          </div>
          <div className="pagination">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Attendance Form Modal (existing code remains the same) */}
      {showAttendanceForm && (
        <div className="modal-backdrop">
          <div className="form-modal">
            <h2>{editingAttendance ? "Edit Attendance" : "Mark Attendance"}</h2>
            <form onSubmit={handleAttendanceSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Employee ID</label>
                  <input
                    type="number"
                    name="employeeId"
                    value={attendanceForm.employeeId}
                    onChange={handleAttendanceFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Employee Name</label>
                  <input
                    type="text"
                    name="employeeName"
                    value={attendanceForm.employeeName}
                    onChange={handleAttendanceFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Date</label>
                  <input
                    type="date"
                    name="date"
                    value={attendanceForm.date}
                    onChange={handleAttendanceFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select
                    name="status"
                    value={attendanceForm.status}
                    onChange={handleAttendanceFormChange}
                  >
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                    <option value="Late">Late</option>
                  </select>
                </div>
                {attendanceForm.status === "Present" && (
                  <>
                    <div className="form-group">
                      <label>Check In</label>
                      <input
                        type="time"
                        name="checkIn"
                        value={attendanceForm.checkIn}
                        onChange={handleAttendanceFormChange}
                      />
                    </div>
                    <div className="form-group">
                      <label>Check Out</label>
                      <input
                        type="time"
                        name="checkOut"
                        value={attendanceForm.checkOut}
                        onChange={handleAttendanceFormChange}
                      />
                    </div>
                  </>
                )}
              </div>
              <div className="form-actions">
                <button type="submit" className="submit-btn">
                  {editingAttendance ? "Update" : "Save"}
                </button>
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={handleCloseAttendanceForm}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Leave Form Modal (existing code remains the same) */}
      {showLeaveForm && (
        <div className="modal-backdrop">
          <div className="form-modal">
            <h2>{editingLeave ? "Edit Leave Application" : "Apply for Leave"}</h2>
            <form onSubmit={handleLeaveSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Employee ID</label>
                  <input
                    type="number"
                    name="employeeId"
                    value={leaveForm.employeeId}
                    onChange={handleLeaveFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Employee Name</label>
                  <input
                    type="text"
                    name="employeeName"
                    value={leaveForm.employeeName}
                    onChange={handleLeaveFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Leave Type</label>
                  <select
                    name="leaveType"
                    value={leaveForm.leaveType}
                    onChange={handleLeaveFormChange}
                  >
                    <option value="Annual Leave">Annual Leave</option>
                    <option value="Sick Leave">Sick Leave</option>
                    <option value="Personal Leave">Personal Leave</option>
                    <option value="Emergency Leave">Emergency Leave</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Start Date</label>
                  <input
                    type="date"
                    name="startDate"
                    value={leaveForm.startDate}
                    onChange={handleLeaveFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>End Date</label>
                  <input
                    type="date"
                    name="endDate"
                    value={leaveForm.endDate}
                    onChange={handleLeaveFormChange}
                    required
                  />
                </div>
                <div className="form-group full-width">
                  <label>Reason</label>
                  <textarea
                    name="reason"
                    value={leaveForm.reason}
                    onChange={handleLeaveFormChange}
                    rows="3"
                    required
                  />
                </div>
              </div>
              <div className="form-actions">
                <button type="submit" className="submit-btn">
                  {editingLeave ? "Update" : "Submit Application"}
                </button>
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={handleCloseLeaveForm}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* NEW: Balance Form Modal */}
      {showBalanceModal && (
        <div className="modal-backdrop">
          <div className="form-modal">
            <h2>Add Leave Balance</h2>
            <form onSubmit={handleBalanceSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Employee ID</label>
                  <input
                    type="number"
                    name="employeeId"
                    value={balanceForm.employeeId}
                    onChange={handleBalanceFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Employee Name</label>
                  <input
                    type="text"
                    name="employeeName"
                    value={balanceForm.employeeName}
                    onChange={handleBalanceFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Department</label>
                  <input
                    type="text"
                    name="department"
                    value={balanceForm.department}
                    onChange={handleBalanceFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Position</label>
                  <input
                    type="text"
                    name="position"
                    value={balanceForm.position}
                    onChange={handleBalanceFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Annual Leave (Days)</label>
                  <input
                    type="number"
                    name="annualLeaveTotal"
                    value={balanceForm.annualLeaveTotal}
                    onChange={handleBalanceFormChange}
                    min="0"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Sick Leave (Days)</label>
                  <input
                    type="number"
                    name="sickLeaveTotal"
                    value={balanceForm.sickLeaveTotal}
                    onChange={handleBalanceFormChange}
                    min="0"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Personal Leave (Days)</label>
                  <input
                    type="number"
                    name="personalLeaveTotal"
                    value={balanceForm.personalLeaveTotal}
                    onChange={handleBalanceFormChange}
                    min="0"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Emergency Leave (Days)</label>
                  <input
                    type="number"
                    name="emergencyLeaveTotal"
                    value={balanceForm.emergencyLeaveTotal}
                    onChange={handleBalanceFormChange}
                    min="0"
                    required
                  />
                </div>
              </div>
              <div className="form-actions">
                <button type="submit" className="submit-btn">
                  Add Balance
                </button>
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={handleCloseBalanceModal}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Leave Details Modal (existing code remains the same) */}
      {showLeaveDetails && selectedLeave && (
        <div className="modal-backdrop">
          <div className="details-modal">
            <div className="details-header">
              <h2>Leave Application Details</h2>
              <button
                className="close-btn"
                onClick={handleCloseLeaveDetails}
                title="Close"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="details-content">
              <div className="details-grid">
                <div className="detail-item">
                  <label>Employee ID:</label>
                  <input 
                    type="text" 
                    value={selectedLeave.employeeId} 
                    readOnly 
                    className="detail-input"
                  />
                </div>
                <div className="detail-item">
                  <label>Employee Name:</label>
                  <input 
                    type="text" 
                    value={selectedLeave.employeeName} 
                    readOnly 
                    className="detail-input"
                  />
                </div>
                <div className="detail-item">
                  <label>Leave Type:</label>
                  <input 
                    type="text" 
                    value={selectedLeave.leaveType} 
                    readOnly 
                    className="detail-input"
                  />
                </div>
                <div className="detail-item">
                  <label>Applied Date:</label>
                  <input 
                    type="text" 
                    value={selectedLeave.appliedDate} 
                    readOnly 
                    className="detail-input"
                  />
                </div>
                <div className="detail-item">
                  <label>Start Date:</label>
                  <input 
                    type="text" 
                    value={selectedLeave.startDate} 
                    readOnly 
                    className="detail-input"
                  />
                </div>
                <div className="detail-item">
                  <label>End Date:</label>
                  <input 
                    type="text" 
                    value={selectedLeave.endDate} 
                    readOnly 
                    className="detail-input"
                  />
                </div>
                <div className="detail-item">
                  <label>Total Days:</label>
                  <input 
                    type="text" 
                    value={`${selectedLeave.days} days`} 
                    readOnly 
                    className="detail-input"
                  />
                </div>
                <div className="detail-item">
                  <label>Current Status:</label>
                  <span className={`status-badge ${selectedLeave.status.toLowerCase()}`}>
                    {selectedLeave.status}
                  </span>
                </div>
                <div className="detail-item full-width">
                  <label>Reason:</label>
                  <textarea 
                    value={selectedLeave.reason} 
                    readOnly 
                    className="detail-textarea"
                    rows="3"
                  />
                </div>
              </div>
            </div>

            {selectedLeave.status === "Pending" && (
              <div className="details-actions">
                <div className="action-section">
                  <p className="action-text">Actions</p>
                  <div className="action-buttons-group">
                    <button
                      className="approve-btn-large"
                      onClick={handleApproveLeaveFromDetails}
                    >
                      <Check size={16} />
                      Approve Leave
                    </button>
                    <button
                      className="reject-btn-large"
                      onClick={handleRejectLeaveFromDetails}
                    >
                      <X size={16} />
                      Reject Leave
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default AttendanceLeave;
