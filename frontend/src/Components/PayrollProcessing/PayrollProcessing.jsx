import React, { useState } from 'react';
import { Users, DollarSign, CreditCard, FileText, Plus, Eye, Edit, Search, Filter, Download, ChevronLeft, ChevronRight, Calendar, Building } from 'lucide-react';
import './PayrollProcessing.css';

const PayrollProcessing = () => {
  const [activeTab, setActiveTab] = useState('salary');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showBankModal, setShowBankModal] = useState(false);
  const [showPayslipModal, setShowPayslipModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Sample data
  const [employees, setEmployees] = useState([
    {
      id: 1,
      employeeId: 'EMP001',
      name: 'John Doe',
      department: 'Engineering',
      position: 'Senior Developer',
      baseSalary: 95000,
      allowances: 15000,
      deductions: 8500,
      netSalary: 101500,
      bankName: 'Chase Bank',
      accountNumber: '****1234',
      routingNumber: '021000021',
      lastPayslip: '2025-08-31'
    },
    {
      id: 2,
      employeeId: 'EMP002',
      name: 'Jane Smith',
      department: 'Marketing',
      position: 'Marketing Manager',
      baseSalary: 85000,
      allowances: 12000,
      deductions: 7200,
      netSalary: 89800,
      bankName: 'Bank of America',
      accountNumber: '****5678',
      routingNumber: '026009593',
      lastPayslip: '2025-08-31'
    }
  ]);

  const [payslipHistory, setPayslipHistory] = useState([
    {
      id: 1,
      employeeId: 'EMP001',
      employeeName: 'John Doe',
      period: '2025-08',
      payDate: '2025-08-31',
      grossSalary: 110500,
      netSalary: 101500,
      status: 'Paid'
    },
    {
      id: 2,
      employeeId: 'EMP002',
      employeeName: 'Jane Smith',
      period: '2025-08',
      payDate: '2025-08-31',
      grossSalary: 97000,
      netSalary: 89800,
      status: 'Paid'
    }
  ]);

  // Filter and pagination logic
  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         emp.employeeId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = filterDepartment === 'all' || emp.department === filterDepartment;
    return matchesSearch && matchesDepartment;
  });

  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentEmployees = filteredEmployees.slice(startIndex, startIndex + itemsPerPage);

  const departments = [...new Set(employees.map(emp => emp.department))];

  const handleAddSalary = (formData) => {
    setShowAddModal(false);
  };

  const handleUpdateBank = (formData) => {
    setShowBankModal(false);
  };

  const handleGeneratePayslip = (employeeId) => {
    console.log('Generating payslip for employee:', employeeId);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  return (
    <div className="payroll-processing-container">
      {/* Header */}
      <div className="payroll-processing-header">
        <h1>Payroll Processing</h1>
        <div className="payroll-header-actions">
          <div className="payroll-search-container">
            <Search className="payroll-search-icon" size={20} />
            <input
              type="text"
              placeholder="Search records..."
              className="payroll-search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="payroll-filter-container">
            <Filter className="payroll-filter-icon" size={20} />
            <select
              className="payroll-filter-select"
              value={filterDepartment}
              onChange={(e) => setFilterDepartment(e.target.value)}
            >
              <option value="all">All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>
          <button className="payroll-export-btn">
            <Download size={18} />
            Export
          </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="payroll-tab-navigation">
        <button
          className={`payroll-tab-btn ${activeTab === 'salary' ? 'active' : ''}`}
          onClick={() => setActiveTab('salary')}
        >
          <DollarSign size={20} />
          Salary Management
        </button>
        <button
          className={`payroll-tab-btn ${activeTab === 'bank' ? 'active' : ''}`}
          onClick={() => setActiveTab('bank')}
        >
          <CreditCard size={20} />
          Bank Details
        </button>
        <button
          className={`payroll-tab-btn ${activeTab === 'payslips' ? 'active' : ''}`}
          onClick={() => setActiveTab('payslips')}
        >
          <FileText size={20} />
          Payslips History
        </button>
      </div>

      {/* Content Area */}
      <div className="payroll-tab-content">
        {activeTab === 'salary' && (
          <div className="payroll-salary-content">
            <div className="payroll-content-header">
              <h3>Employee Salary Information</h3>
              <button
                className="payroll-add-btn"
                onClick={() => setShowAddModal(true)}
              >
                <Plus size={18} />
                Add Salary
              </button>
            </div>

            <div className="payroll-table-container">
              <table className="payroll-data-table">
                <thead>
                  <tr>
                    <th>Employee</th>
                    <th>Department</th>
                    <th>Position</th>
                    <th>Base Salary</th>
                    <th>Allowances</th>
                    <th>Deductions</th>
                    <th>Net Salary</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentEmployees.map((employee) => (
                    <tr key={employee.id}>
                      <td>
                        <div className="payroll-employee-info">
                          <Users className="payroll-employee-icon" size={18} />
                          <div>
                            <div className="payroll-employee-name">{employee.name}</div>
                            <div className="payroll-employee-id">{employee.employeeId}</div>
                          </div>
                        </div>
                      </td>
                      <td>{employee.department}</td>
                      <td>{employee.position}</td>
                      <td>{formatCurrency(employee.baseSalary)}</td>
                      <td className="payroll-positive-amount">{formatCurrency(employee.allowances)}</td>
                      <td className="payroll-negative-amount">{formatCurrency(employee.deductions)}</td>
                      <td className="payroll-net-salary">{formatCurrency(employee.netSalary)}</td>
                      <td>
                        <div className="payroll-action-buttons">
                          <button
                            className="payroll-edit-btn"
                            onClick={() => {
                              setSelectedEmployee(employee);
                              setShowAddModal(true);
                            }}
                            title="Edit Salary"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            className="payroll-generate-btn"
                            onClick={() => handleGeneratePayslip(employee.id)}
                            title="Generate Payslip"
                          >
                            <FileText size={16} />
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

        {activeTab === 'bank' && (
          <div className="payroll-bank-content">
            <div className="payroll-content-header">
              <h3>Employee Bank Details</h3>
              <button
                className="payroll-add-btn"
                onClick={() => setShowBankModal(true)}
              >
                <Plus size={18} />
                Add Bank Info
              </button>
            </div>

            <div className="payroll-table-container">
              <table className="payroll-data-table">
                <thead>
                  <tr>
                    <th>Employee</th>
                    <th>Department</th>
                    <th>Bank Name</th>
                    <th>Account Number</th>
                    <th>Routing Number</th>
                    <th>Last Updated</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentEmployees.map((employee) => (
                    <tr key={employee.id}>
                      <td>
                        <div className="payroll-employee-info">
                          <Users className="payroll-employee-icon" size={18} />
                          <div>
                            <div className="payroll-employee-name">{employee.name}</div>
                            <div className="payroll-employee-id">{employee.employeeId}</div>
                          </div>
                        </div>
                      </td>
                      <td>{employee.department}</td>
                      <td>
                        <div className="payroll-bank-info">
                          <Building className="payroll-bank-icon" size={16} />
                          {employee.bankName}
                        </div>
                      </td>
                      <td className="payroll-account-number">{employee.accountNumber}</td>
                      <td className="payroll-routing-number">{employee.routingNumber}</td>
                      <td>{employee.lastPayslip}</td>
                      <td>
                        <div className="payroll-action-buttons">
                          <button
                            className="payroll-edit-btn"
                            onClick={() => {
                              setSelectedEmployee(employee);
                              setShowBankModal(true);
                            }}
                            title="Edit Bank Details"
                          >
                            <Edit size={16} />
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

        {activeTab === 'payslips' && (
          <div className="payroll-payslips-content">
            <div className="payroll-content-header">
              <h3>Payslips History</h3>
              <div className="payroll-payslip-actions">
                <button className="payroll-generate-all-btn">
                  <FileText size={18} />
                  Generate All
                </button>
                <button
                  className="payroll-add-btn"
                  onClick={() => setShowPayslipModal(true)}
                >
                  <Plus size={18} />
                  New Payslip
                </button>
              </div>
            </div>

            <div className="payroll-table-container">
              <table className="payroll-data-table">
                <thead>
                  <tr>
                    <th>Employee</th>
                    <th>Pay Period</th>
                    <th>Pay Date</th>
                    <th>Gross Salary</th>
                    <th>Net Salary</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {payslipHistory.map((payslip) => (
                    <tr key={payslip.id}>
                      <td>
                        <div className="payroll-employee-info">
                          <Users className="payroll-employee-icon" size={18} />
                          <div>
                            <div className="payroll-employee-name">{payslip.employeeName}</div>
                            <div className="payroll-employee-id">{payslip.employeeId}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="payroll-pay-period">
                          <Calendar className="payroll-calendar-icon" size={16} />
                          {payslip.period}
                        </div>
                      </td>
                      <td>{payslip.payDate}</td>
                      <td>{formatCurrency(payslip.grossSalary)}</td>
                      <td className="payroll-net-salary">{formatCurrency(payslip.netSalary)}</td>
                      <td>
                        <span className={`payroll-status-badge ${payslip.status.toLowerCase()}`}>
                          {payslip.status}
                        </span>
                      </td>
                      <td>
                        <div className="payroll-action-buttons">
                          <button
                            className="payroll-view-btn"
                            title="View Payslip"
                          >
                            <Eye size={16} />
                          </button>
                          <button
                            className="payroll-download-btn"
                            title="Download PDF"
                          >
                            <Download size={16} />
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
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="payroll-pagination-container">
          <div className="payroll-pagination-wrapper">
            <div className="payroll-pagination-info">
              Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredEmployees.length)} of {filteredEmployees.length} entries
            </div>
            <div className="payroll-pagination">
              <button
                className="payroll-pagination-btn"
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft size={16} />
              </button>
              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index + 1}
                  className={`payroll-pagination-btn ${currentPage === index + 1 ? 'active' : ''}`}
                  onClick={() => setCurrentPage(index + 1)}
                >
                  {index + 1}
                </button>
              ))}
              <button
                className="payroll-pagination-btn"
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      <SalaryModal
        isOpen={showAddModal}
        onClose={() => {
          setShowAddModal(false);
          setSelectedEmployee(null);
        }}
        onSubmit={handleAddSalary}
        employee={selectedEmployee}
      />

      <BankModal
        isOpen={showBankModal}
        onClose={() => {
          setShowBankModal(false);
          setSelectedEmployee(null);
        }}
        onSubmit={handleUpdateBank}
        employee={selectedEmployee}
      />

      <PayslipModal
        isOpen={showPayslipModal}
        onClose={() => setShowPayslipModal(false)}
        employees={employees}
      />
    </div>
  );
};

// Modal components remain the same but with updated class names
const SalaryModal = ({ isOpen, onClose, onSubmit, employee }) => {
  const [formData, setFormData] = useState({
    employeeId: '',
    baseSalary: '',
    allowances: '',
    deductions: '',
    effectiveDate: ''
  });

  React.useEffect(() => {
    if (employee) {
      setFormData({
        employeeId: employee.employeeId,
        baseSalary: employee.baseSalary,
        allowances: employee.allowances,
        deductions: employee.deductions,
        effectiveDate: new Date().toISOString().split('T')[0]
      });
    } else {
      setFormData({
        employeeId: '',
        baseSalary: '',
        allowances: '',
        deductions: '',
        effectiveDate: ''
      });
    }
  }, [employee]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="payroll-modal-backdrop">
      <div className="payroll-form-modal">
        <h2>{employee ? 'Update Salary' : 'Add New Salary'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="payroll-form-grid">
            <div className="payroll-form-group">
              <label>Employee ID:</label>
              <input
                type="text"
                value={formData.employeeId}
                onChange={(e) => setFormData({...formData, employeeId: e.target.value})}
                required
              />
            </div>
            <div className="payroll-form-group">
              <label>Effective Date:</label>
              <input
                type="date"
                value={formData.effectiveDate}
                onChange={(e) => setFormData({...formData, effectiveDate: e.target.value})}
                required
              />
            </div>
            <div className="payroll-form-group">
              <label>Base Salary:</label>
              <input
                type="number"
                value={formData.baseSalary}
                onChange={(e) => setFormData({...formData, baseSalary: e.target.value})}
                required
              />
            </div>
            <div className="payroll-form-group">
              <label>Allowances:</label>
              <input
                type="number"
                value={formData.allowances}
                onChange={(e) => setFormData({...formData, allowances: e.target.value})}
              />
            </div>
            <div className="payroll-form-group">
              <label>Deductions:</label>
              <input
                type="number"
                value={formData.deductions}
                onChange={(e) => setFormData({...formData, deductions: e.target.value})}
              />
            </div>
          </div>
          <div className="payroll-form-actions">
            <button type="submit" className="payroll-submit-btn">
              {employee ? 'Update' : 'Add'} Salary
            </button>
            <button type="button" className="payroll-cancel-btn" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const BankModal = ({ isOpen, onClose, onSubmit, employee }) => {
  const [formData, setFormData] = useState({
    employeeId: '',
    bankName: '',
    accountNumber: '',
    routingNumber: '',
    accountType: 'checking',
    branchAddress: ''
  });

  React.useEffect(() => {
    if (employee) {
      setFormData({
        employeeId: employee.employeeId,
        bankName: employee.bankName || '',
        accountNumber: employee.accountNumber || '',
        routingNumber: employee.routingNumber || '',
        accountType: 'checking',
        branchAddress: ''
      });
    }
  }, [employee]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="payroll-modal-backdrop">
      <div className="payroll-form-modal">
        <h2>Update Bank Details</h2>
        <form onSubmit={handleSubmit}>
          <div className="payroll-form-grid">
            <div className="payroll-form-group">
              <label>Employee ID:</label>
              <input
                type="text"
                value={formData.employeeId}
                onChange={(e) => setFormData({...formData, employeeId: e.target.value})}
                required
              />
            </div>
            <div className="payroll-form-group">
              <label>Bank Name:</label>
              <input
                type="text"
                value={formData.bankName}
                onChange={(e) => setFormData({...formData, bankName: e.target.value})}
                required
              />
            </div>
            <div className="payroll-form-group">
              <label>Account Number:</label>
              <input
                type="text"
                value={formData.accountNumber}
                onChange={(e) => setFormData({...formData, accountNumber: e.target.value})}
                required
              />
            </div>
            <div className="payroll-form-group">
              <label>Routing Number:</label>
              <input
                type="text"
                value={formData.routingNumber}
                onChange={(e) => setFormData({...formData, routingNumber: e.target.value})}
                required
              />
            </div>
            <div className="payroll-form-group">
              <label>Account Type:</label>
              <select
                value={formData.accountType}
                onChange={(e) => setFormData({...formData, accountType: e.target.value})}
                required
              >
                <option value="checking">Checking</option>
                <option value="savings">Savings</option>
              </select>
            </div>
            <div className="payroll-form-group payroll-full-width">
              <label>Branch Address:</label>
              <textarea
                value={formData.branchAddress}
                onChange={(e) => setFormData({...formData, branchAddress: e.target.value})}
                rows="3"
              />
            </div>
          </div>
          <div className="payroll-form-actions">
            <button type="submit" className="payroll-submit-btn">
              Update Bank Details
            </button>
            <button type="button" className="payroll-cancel-btn" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const PayslipModal = ({ isOpen, onClose, employees }) => {
  const [formData, setFormData] = useState({
    employeeId: '',
    payPeriod: '',
    payDate: '',
    baseSalary: '',
    allowances: '',
    deductions: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Generate payslip:', formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="payroll-modal-backdrop">
      <div className="payroll-form-modal">
        <h2>Generate New Payslip</h2>
        <form onSubmit={handleSubmit}>
          <div className="payroll-form-grid">
            <div className="payroll-form-group">
              <label>Employee:</label>
              <select
                value={formData.employeeId}
                onChange={(e) => setFormData({...formData, employeeId: e.target.value})}
                required
              >
                <option value="">Select Employee</option>
                {employees.map(emp => (
                  <option key={emp.id} value={emp.employeeId}>
                    {emp.name} ({emp.employeeId})
                  </option>
                ))}
              </select>
            </div>
            <div className="payroll-form-group">
              <label>Pay Period:</label>
              <input
                type="month"
                value={formData.payPeriod}
                onChange={(e) => setFormData({...formData, payPeriod: e.target.value})}
                required
              />
            </div>
            <div className="payroll-form-group">
              <label>Pay Date:</label>
              <input
                type="date"
                value={formData.payDate}
                onChange={(e) => setFormData({...formData, payDate: e.target.value})}
                required
              />
            </div>
            <div className="payroll-form-group">
              <label>Base Salary:</label>
              <input
                type="number"
                value={formData.baseSalary}
                onChange={(e) => setFormData({...formData, baseSalary: e.target.value})}
                required
              />
            </div>
            <div className="payroll-form-group">
              <label>Allowances:</label>
              <input
                type="number"
                value={formData.allowances}
                onChange={(e) => setFormData({...formData, allowances: e.target.value})}
              />
            </div>
            <div className="payroll-form-group">
              <label>Deductions:</label>
              <input
                type="number"
                value={formData.deductions}
                onChange={(e) => setFormData({...formData, deductions: e.target.value})}
              />
            </div>
          </div>
          <div className="payroll-form-actions">
            <button type="submit" className="payroll-submit-btn">
              Generate Payslip
            </button>
            <button type="button" className="payroll-cancel-btn" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PayrollProcessing;
