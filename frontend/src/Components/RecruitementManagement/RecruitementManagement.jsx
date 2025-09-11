import React, { useState, useRef } from "react";
import { 
  Users, 
  Upload, 
  FileText, 
  Download, 
  Eye, 
  Search, 
  Filter, 
  Plus, 
  X, 
  Calendar,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  GraduationCap,
  Check,
  Clock,
  UserX,
  File,
  Image,
  FileSpreadsheet,
  Archive,
  Trash2,
  Edit3,
  User
} from "lucide-react";
import "./RecruitmentManagement.css";

const initialCandidates = [
  {
    id: 1,
    name: "Alice Johnson",
    position: "Senior Frontend Developer",
    email: "alice.johnson@email.com",
    phone: "+1-555-0123",
    location: "New York, NY",
    experience: "5 years",
    education: "BS Computer Science",
    applicationDate: "2025-09-01",
    status: "Interview Scheduled",
    stage: "Technical Interview",
    documents: [
      {
        id: 1,
        name: "Resume_Alice_Johnson.pdf",
        type: "Resume",
        category: "personal",
        uploadDate: "2025-09-01",
        size: "245KB",
        url: "/documents/resume_alice.pdf"
      },
      {
        id: 2,
        name: "Cover_Letter_Alice.pdf",
        type: "Cover Letter",
        category: "personal",
        uploadDate: "2025-09-01",
        size: "156KB",
        url: "/documents/cover_alice.pdf"
      },
      {
        id: 3,
        name: "Degree_Certificate.pdf",
        type: "Degree Certificate",
        category: "official",
        uploadDate: "2025-09-02",
        size: "892KB",
        url: "/documents/degree_alice.pdf"
      }
    ]
  },
  {
    id: 2,
    name: "Michael Chen",
    position: "Backend Developer",
    email: "michael.chen@email.com",
    phone: "+1-555-0456",
    location: "San Francisco, CA",
    experience: "3 years",
    education: "MS Software Engineering",
    applicationDate: "2025-08-28",
    status: "Under Review",
    stage: "HR Screening",
    documents: [
      {
        id: 4,
        name: "Michael_Chen_Resume.pdf",
        type: "Resume",
        category: "personal",
        uploadDate: "2025-08-28",
        size: "198KB",
        url: "/documents/resume_michael.pdf"
      },
      {
        id: 5,
        name: "Portfolio.zip",
        type: "Portfolio",
        category: "personal",
        uploadDate: "2025-08-28",
        size: "2.1MB",
        url: "/documents/portfolio_michael.zip"
      }
    ]
  },
  {
    id: 3,
    name: "Sarah Williams",
    position: "UI/UX Designer",
    email: "sarah.williams@email.com",
    phone: "+1-555-0789",
    location: "Los Angeles, CA",
    experience: "4 years",
    education: "BA Graphic Design",
    applicationDate: "2025-09-05",
    status: "Hired",
    stage: "Completed",
    documents: [
      {
        id: 6,
        name: "Sarah_Resume.pdf",
        type: "Resume",
        category: "personal",
        uploadDate: "2025-09-05",
        size: "203KB",
        url: "/documents/resume_sarah.pdf"
      },
      {
        id: 7,
        name: "Design_Portfolio.pdf",
        type: "Portfolio",
        category: "personal",
        uploadDate: "2025-09-05",
        size: "5.2MB",
        url: "/documents/portfolio_sarah.pdf"
      },
      {
        id: 8,
        name: "Background_Check.pdf",
        type: "Background Check",
        category: "official",
        uploadDate: "2025-09-08",
        size: "445KB",
        url: "/documents/background_sarah.pdf"
      }
    ]
  }
];

function RecruitmentManagement() {
  const [candidates, setCandidates] = useState(initialCandidates);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [showCandidateDetails, setShowCandidateDetails] = useState(false);
  const [showAddCandidate, setShowAddCandidate] = useState(false);
  const [showDocumentModal, setShowDocumentModal] = useState(false);
  const [activeTab, setActiveTab] = useState("candidates");
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const [candidateForm, setCandidateForm] = useState({
    name: "",
    position: "",
    email: "",
    phone: "",
    location: "",
    experience: "",
    education: "",
    status: "Applied",
    stage: "Application Received"
  });

  const [documentForm, setDocumentForm] = useState({
    type: "",
    category: "personal",
    files: []
  });

  // Filter candidates
  const filteredCandidates = candidates.filter(candidate => {
    const matchesSearch = candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         candidate.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         candidate.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "all" || candidate.status.toLowerCase() === filterStatus.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  // Handle candidate form submission
  const handleCandidateSubmit = (e) => {
    e.preventDefault();
    const newCandidate = {
      ...candidateForm,
      id: Math.max(...candidates.map(c => c.id), 0) + 1,
      applicationDate: new Date().toISOString().split('T')[0],
      documents: []
    };
    setCandidates(prev => [...prev, newCandidate]);
    setCandidateForm({
      name: "",
      position: "",
      email: "",
      phone: "",
      location: "",
      experience: "",
      education: "",
      status: "Applied",
      stage: "Application Received"
    });
    setShowAddCandidate(false);
  };

  // Handle file upload
  const handleFileUpload = (files) => {
    if (!selectedCandidate) return;

    const newDocuments = Array.from(files).map((file, index) => ({
      id: Date.now() + index,
      name: file.name,
      type: documentForm.type || getFileType(file.name),
      category: documentForm.category,
      uploadDate: new Date().toISOString().split('T')[0],
      size: formatFileSize(file.size),
      url: URL.createObjectURL(file),
      file: file
    }));

    setCandidates(prev => prev.map(candidate => 
      candidate.id === selectedCandidate.id 
        ? { ...candidate, documents: [...candidate.documents, ...newDocuments] }
        : candidate
    ));

    setDocumentForm({ type: "", category: "personal", files: [] });
    setShowDocumentModal(false);
    
    // Update selected candidate
    setSelectedCandidate(prev => ({
      ...prev,
      documents: [...prev.documents, ...newDocuments]
    }));
  };

  // Handle drag and drop
  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;
    handleFileUpload(files);
  };

  // Utility functions
  const getFileType = (fileName) => {
    const extension = fileName.split('.').pop().toLowerCase();
    switch (extension) {
      case 'pdf': return 'PDF Document';
      case 'doc':
      case 'docx': return 'Word Document';
      case 'jpg':
      case 'jpeg':
      case 'png': return 'Image';
      case 'zip': return 'Archive';
      default: return 'Document';
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (fileName) => {
    const extension = fileName.split('.').pop().toLowerCase();
    switch (extension) {
      case 'pdf': return <FileText className="file-icon" />;
      case 'doc':
      case 'docx': return <FileText className="file-icon" />;
      case 'jpg':
      case 'jpeg':
      case 'png': return <Image className="file-icon" />;
      case 'xls':
      case 'xlsx': return <FileSpreadsheet className="file-icon" />;
      case 'zip': return <Archive className="file-icon" />;
      default: return <File className="file-icon" />;
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status.toLowerCase()) {
      case 'hired': return 'status-hired';
      case 'interview scheduled': return 'status-interview';
      case 'under review': return 'status-review';
      case 'rejected': return 'status-rejected';
      case 'applied': return 'status-applied';
      default: return 'status-default';
    }
  };

  // Handle status update
  const handleStatusUpdate = (candidateId, newStatus, newStage) => {
    setCandidates(prev => prev.map(candidate => 
      candidate.id === candidateId 
        ? { ...candidate, status: newStatus, stage: newStage }
        : candidate
    ));
    
    if (selectedCandidate && selectedCandidate.id === candidateId) {
      setSelectedCandidate(prev => ({ ...prev, status: newStatus, stage: newStage }));
    }
  };

  // Delete document
  const handleDeleteDocument = (documentId) => {
    setCandidates(prev => prev.map(candidate => 
      candidate.id === selectedCandidate.id 
        ? { ...candidate, documents: candidate.documents.filter(doc => doc.id !== documentId) }
        : candidate
    ));
    
    setSelectedCandidate(prev => ({
      ...prev,
      documents: prev.documents.filter(doc => doc.id !== documentId)
    }));
  };

  return (
    <div className="recruitment-container">
      {/* Header */}
      <div className="recruitment-header">
        <h2>Recruitment Management</h2>
        <div className="header-actions">
          <div className="search-container">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search candidates..."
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
              <option value="applied">Applied</option>
              <option value="under review">Under Review</option>
              <option value="interview scheduled">Interview Scheduled</option>
              <option value="hired">Hired</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
          <button 
            className="add-btn"
            onClick={() => setShowAddCandidate(true)}
          >
            <Plus size={18} />
            Add Candidate
          </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="tab-navigation">
        <button
          className={`tab-btn ${activeTab === "candidates" ? "active" : ""}`}
          onClick={() => setActiveTab("candidates")}
        >
          <Users size={20} />
          Candidates
        </button>
        <button
          className={`tab-btn ${activeTab === "documents" ? "active" : ""}`}
          onClick={() => setActiveTab("documents")}
        >
          <FileText size={20} />
          Documents
        </button>
      </div>

      {/* Candidates Tab */}
      {activeTab === "candidates" && (
        <div className="candidates-content">
          <div className="candidates-grid">
            {filteredCandidates.map(candidate => (
              <div key={candidate.id} className="candidate-card">
                <div className="candidate-header">
                  <div className="candidate-info">
                    <h3>{candidate.name}</h3>
                    <p className="candidate-position">{candidate.position}</p>
                  </div>
                  <span className={`status-badge ${getStatusBadgeClass(candidate.status)}`}>
                    {candidate.status}
                  </span>
                </div>
                
                <div className="candidate-details">
                  <div className="detail-row">
                    <Mail size={16} />
                    <span>{candidate.email}</span>
                  </div>
                  <div className="detail-row">
                    <Phone size={16} />
                    <span>{candidate.phone}</span>
                  </div>
                  <div className="detail-row">
                    <MapPin size={16} />
                    <span>{candidate.location}</span>
                  </div>
                  <div className="detail-row">
                    <Briefcase size={16} />
                    <span>{candidate.experience}</span>
                  </div>
                  <div className="detail-row">
                    <GraduationCap size={16} />
                    <span>{candidate.education}</span>
                  </div>
                  <div className="detail-row">
                    <Calendar size={16} />
                    <span>Applied: {candidate.applicationDate}</span>
                  </div>
                </div>

                <div className="candidate-documents">
                  <div className="documents-count">
                    <FileText size={16} />
                    <span>{candidate.documents.length} Documents</span>
                  </div>
                </div>

                <div className="candidate-actions">
                  <button
                    className="view-btn"
                    onClick={() => {
                      setSelectedCandidate(candidate);
                      setShowCandidateDetails(true);
                    }}
                  >
                    <Eye size={16} />
                    View Details
                  </button>
                  <button
                    className="documents-btn"
                    onClick={() => {
                      setSelectedCandidate(candidate);
                      setShowDocumentModal(true);
                    }}
                  >
                    <Upload size={16} />
                    Upload Document
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Documents Tab */}
      {activeTab === "documents" && (
        <div className="documents-content">
          <div className="documents-summary">
            <h3>Document Overview</h3>
            <div className="summary-grid">
              <div className="summary-card">
                <FileText size={24} />
                <div>
                  <h4>Total Documents</h4>
                  <p>{candidates.reduce((sum, c) => sum + c.documents.length, 0)}</p>
                </div>
              </div>
              <div className="summary-card">
                <User size={24} />
                <div>
                  <h4>Personal Documents</h4>
                  <p>{candidates.reduce((sum, c) => sum + c.documents.filter(d => d.category === 'personal').length, 0)}</p>
                </div>
              </div>
              <div className="summary-card">
                <Briefcase size={24} />
                <div>
                  <h4>Official Documents</h4>
                  <p>{candidates.reduce((sum, c) => sum + c.documents.filter(d => d.category === 'official').length, 0)}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="all-documents-list">
            <h3>All Documents</h3>
            <div className="documents-table">
              <table>
                <thead>
                  <tr>
                    <th>Document</th>
                    <th>Candidate</th>
                    <th>Type</th>
                    <th>Category</th>
                    <th>Upload Date</th>
                    <th>Size</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {candidates.flatMap(candidate => 
                    candidate.documents.map(document => (
                      <tr key={`${candidate.id}-${document.id}`}>
                        <td>
                          <div className="document-info">
                            {getFileIcon(document.name)}
                            <span>{document.name}</span>
                          </div>
                        </td>
                        <td>{candidate.name}</td>
                        <td>{document.type}</td>
                        <td>
                          <span className={`category-badge ${document.category}`}>
                            {document.category}
                          </span>
                        </td>
                        <td>{document.uploadDate}</td>
                        <td>{document.size}</td>
                        <td>
                          <div className="action-buttons">
                            <button className="view-doc-btn" title="View">
                              <Eye size={14} />
                            </button>
                            <button className="download-btn" title="Download">
                              <Download size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Add Candidate Modal */}
      {showAddCandidate && (
        <div className="modal-backdrop">
          <div className="form-modal">
            <h2>Add New Candidate</h2>
            <form onSubmit={handleCandidateSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={candidateForm.name}
                    onChange={(e) => setCandidateForm(prev => ({...prev, name: e.target.value}))}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Position</label>
                  <input
                    type="text"
                    value={candidateForm.position}
                    onChange={(e) => setCandidateForm(prev => ({...prev, position: e.target.value}))}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={candidateForm.email}
                    onChange={(e) => setCandidateForm(prev => ({...prev, email: e.target.value}))}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input
                    type="tel"
                    value={candidateForm.phone}
                    onChange={(e) => setCandidateForm(prev => ({...prev, phone: e.target.value}))}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Location</label>
                  <input
                    type="text"
                    value={candidateForm.location}
                    onChange={(e) => setCandidateForm(prev => ({...prev, location: e.target.value}))}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Experience</label>
                  <input
                    type="text"
                    value={candidateForm.experience}
                    onChange={(e) => setCandidateForm(prev => ({...prev, experience: e.target.value}))}
                    required
                  />
                </div>
                <div className="form-group full-width">
                  <label>Education</label>
                  <input
                    type="text"
                    value={candidateForm.education}
                    onChange={(e) => setCandidateForm(prev => ({...prev, education: e.target.value}))}
                    required
                  />
                </div>
              </div>
              <div className="form-actions">
                <button type="submit" className="submit-btn">Add Candidate</button>
                <button 
                  type="button" 
                  className="cancel-btn"
                  onClick={() => setShowAddCandidate(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Candidate Details Modal */}
      {showCandidateDetails && selectedCandidate && (
        <div className="modal-backdrop">
          <div className="details-modal large">
            <div className="details-header">
              <h2>{selectedCandidate.name}</h2>
              <button
                className="close-btn"
                onClick={() => setShowCandidateDetails(false)}
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="details-content">
              <div className="candidate-profile">
                <div className="profile-header">
                  <div className="profile-info">
                    <h3>{selectedCandidate.name}</h3>
                    <p className="profile-position">{selectedCandidate.position}</p>
                    <span className={`status-badge ${getStatusBadgeClass(selectedCandidate.status)}`}>
                      {selectedCandidate.status}
                    </span>
                  </div>
                </div>

                <div className="profile-details">
                  <div className="detail-section">
                    <h4>Contact Information</h4>
                    <div className="detail-grid-modal">
                      <div className="detail-row">
                        <Mail size={16} />
                        <span>{selectedCandidate.email}</span>
                      </div>
                      <div className="detail-row">
                        <Phone size={16} />
                        <span>{selectedCandidate.phone}</span>
                      </div>
                      <div className="detail-row">
                        <MapPin size={16} />
                        <span>{selectedCandidate.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="detail-section">
                    <h4>Professional Information</h4>
                    <div className="detail-grid-modal">
                      <div className="detail-row">
                        <Briefcase size={16} />
                        <span>Experience: {selectedCandidate.experience}</span>
                      </div>
                      <div className="detail-row">
                        <GraduationCap size={16} />
                        <span>Education: {selectedCandidate.education}</span>
                      </div>
                      <div className="detail-row">
                        <Calendar size={16} />
                        <span>Applied: {selectedCandidate.applicationDate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="detail-section">
                    <h4>Application Status</h4>
                    <div className="status-update">
                      <select
                        value={selectedCandidate.status}
                        onChange={(e) => {
                          const newStatus = e.target.value;
                          let newStage = selectedCandidate.stage;
                          
                          switch (newStatus) {
                            case 'Applied': newStage = 'Application Received'; break;
                            case 'Under Review': newStage = 'HR Screening'; break;
                            case 'Interview Scheduled': newStage = 'Technical Interview'; break;
                            case 'Hired': newStage = 'Completed'; break;
                            case 'Rejected': newStage = 'Closed'; break;
                          }
                          
                          handleStatusUpdate(selectedCandidate.id, newStatus, newStage);
                        }}
                        className="status-select"
                      >
                        <option value="Applied">Applied</option>
                        <option value="Under Review">Under Review</option>
                        <option value="Interview Scheduled">Interview Scheduled</option>
                        <option value="Hired">Hired</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                      <span className="current-stage">Current Stage: {selectedCandidate.stage}</span>
                    </div>
                  </div>

                  <div className="detail-section">
                    <div className="section-header">
                      <h4>Documents ({selectedCandidate.documents.length})</h4>
                      <button
                        className="upload-doc-btn"
                        onClick={() => setShowDocumentModal(true)}
                      >
                        <Upload size={16} />
                        Upload Document
                      </button>
                    </div>
                    
                    <div className="documents-list">
                      {selectedCandidate.documents.map(document => (
                        <div key={document.id} className="document-item">
                          <div className="document-info">
                            {getFileIcon(document.name)}
                            <div className="document-details">
                              <span className="document-name">{document.name}</span>
                              <span className="document-meta">
                                {document.type} • {document.category} • {document.size} • {document.uploadDate}
                              </span>
                            </div>
                          </div>
                          <div className="document-actions">
                            <button className="view-doc-btn" title="View">
                              <Eye size={14} />
                            </button>
                            <button className="download-btn" title="Download">
                              <Download size={14} />
                            </button>
                            <button 
                              className="delete-doc-btn" 
                              title="Delete"
                              onClick={() => handleDeleteDocument(document.id)}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                      
                      {selectedCandidate.documents.length === 0 && (
                        <div className="no-documents">
                          <FileText size={48} />
                          <p>No documents uploaded yet</p>
                          <button
                            className="upload-first-doc-btn"
                            onClick={() => setShowDocumentModal(true)}
                          >
                            <Upload size={16} />
                            Upload First Document
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Document Upload Modal */}
      {showDocumentModal && selectedCandidate && (
        <div className="modal-backdrop">
          <div className="upload-modal">
            <div className="upload-header">
              <h2>Upload Document for {selectedCandidate.name}</h2>
              <button
                className="close-btn"
                onClick={() => setShowDocumentModal(false)}
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="upload-content">
              <div className="upload-form">
                <div className="form-group">
                  <label>Document Type</label>
                  <select
                    value={documentForm.type}
                    onChange={(e) => setDocumentForm(prev => ({...prev, type: e.target.value}))}
                  >
                    <option value="">Select Type</option>
                    <option value="Resume">Resume</option>
                    <option value="Cover Letter">Cover Letter</option>
                    <option value="Portfolio">Portfolio</option>
                    <option value="Degree Certificate">Degree Certificate</option>
                    <option value="Transcript">Transcript</option>
                    <option value="Reference Letter">Reference Letter</option>
                    <option value="Background Check">Background Check</option>
                    <option value="ID Document">ID Document</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Category</label>
                  <select
                    value={documentForm.category}
                    onChange={(e) => setDocumentForm(prev => ({...prev, category: e.target.value}))}
                  >
                    <option value="personal">Personal</option>
                    <option value="official">Official</option>
                  </select>
                </div>
              </div>

              <div 
                className={`upload-zone ${dragOver ? 'drag-over' : ''}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={48} />
                <h3>Drag & Drop Files Here</h3>
                <p>or click to browse files</p>
                <span className="upload-formats">Supported: PDF, DOC, DOCX, JPG, PNG, ZIP</span>
                
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.zip"
                  onChange={(e) => handleFileUpload(e.target.files)}
                  style={{ display: 'none' }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default RecruitmentManagement;
