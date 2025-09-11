import React, { useState } from "react";
import { 
  Target, 
  TrendingUp, 
  MessageSquare, 
  Plus, 
  Search, 
  Filter, 
  Calendar,
  User,
  Star,
  CheckCircle,
  Clock,
  AlertCircle,
  X,
  Edit3,
  Save,
  Eye,
  BarChart3,
  Award,
  Users,
  FileText,
  BookOpen,
  Zap,
  ThumbsUp,
  ThumbsDown
} from "lucide-react";
import "./PerformanceTracking.css";

const initialEmployees = [
  {
    id: 1,
    name: "John Doe",
    position: "Software Engineer",
    department: "Engineering",
    manager: "Sarah Johnson",
    avatar: "/avatars/john.jpg",
    overallScore: 4.2,
    goals: [
      {
        id: 1,
        title: "Complete React Migration Project",
        description: "Migrate legacy codebase to React 18 with TypeScript",
        category: "Technical",
        priority: "High",
        progress: 75,
        status: "In Progress",
        dueDate: "2025-10-15",
        createdDate: "2025-08-01"
      },
      {
        id: 2,
        title: "Mentor Junior Developer",
        description: "Provide mentorship to new team member",
        category: "Leadership",
        priority: "Medium",
        progress: 90,
        status: "On Track",
        dueDate: "2025-12-31",
        createdDate: "2025-09-01"
      }
    ],
    reviews: [
      {
        id: 1,
        title: "Q3 2025 Performance Review",
        reviewer: "Sarah Johnson",
        date: "2025-09-01",
        period: "Q3 2025",
        status: "Completed",
        overallRating: 4.2,
        categories: {
          technical: 4.5,
          communication: 4.0,
          teamwork: 4.0,
          initiative: 4.5
        },
        strengths: "Excellent technical skills, proactive problem-solving",
        improvements: "Could improve cross-team communication",
        comments: "John has shown exceptional growth in technical leadership..."
      }
    ],
    feedback: [
      {
        id: 1,
        from: "Sarah Johnson",
        type: "Positive",
        category: "Technical Skills",
        message: "Great work on the API optimization. Performance improved by 40%!",
        date: "2025-09-10",
        isPrivate: false
      },
      {
        id: 2,
        from: "Mike Wilson",
        type: "Constructive",
        category: "Communication",
        message: "Consider providing more detailed updates in team meetings",
        date: "2025-09-08",
        isPrivate: true
      }
    ]
  },
  {
    id: 2,
    name: "Jane Smith",
    position: "UX Designer",
    department: "Design",
    manager: "Tom Brown",
    avatar: "/avatars/jane.jpg",
    overallScore: 4.6,
    goals: [
      {
        id: 3,
        title: "Design System Implementation",
        description: "Create and implement comprehensive design system",
        category: "Design",
        priority: "High",
        progress: 60,
        status: "In Progress",
        dueDate: "2025-11-30",
        createdDate: "2025-07-15"
      }
    ],
    reviews: [
      {
        id: 2,
        title: "Q3 2025 Performance Review",
        reviewer: "Tom Brown",
        date: "2025-09-05",
        period: "Q3 2025",
        status: "Completed",
        overallRating: 4.6,
        categories: {
          creativity: 5.0,
          collaboration: 4.5,
          deliverables: 4.5,
          initiative: 4.5
        },
        strengths: "Exceptional design skills and user empathy",
        improvements: "Could take on more leadership responsibilities",
        comments: "Jane consistently delivers high-quality work..."
      }
    ],
    feedback: [
      {
        id: 3,
        from: "Tom Brown",
        type: "Positive",
        category: "Design Skills",
        message: "The new user flow design increased conversion by 25%",
        date: "2025-09-09",
        isPrivate: false
      }
    ]
  }
];

function PerformanceTracking() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddGoal, setShowAddGoal] = useState(false);
  const [showAddReview, setShowAddReview] = useState(false);
  const [showAddFeedback, setShowAddFeedback] = useState(false);
  const [showEmployeeDetails, setShowEmployeeDetails] = useState(false);

  const [goalForm, setGoalForm] = useState({
    title: "",
    description: "",
    category: "Technical",
    priority: "Medium",
    dueDate: "",
    employeeId: null
  });

  const [reviewForm, setReviewForm] = useState({
    title: "",
    period: "",
    technical: 3,
    communication: 3,
    teamwork: 3,
    initiative: 3,
    strengths: "",
    improvements: "",
    comments: "",
    employeeId: null
  });

  const [feedbackForm, setFeedbackForm] = useState({
    type: "Positive",
    category: "Technical Skills",
    message: "",
    isPrivate: false,
    employeeId: null
  });

  // Filter employees
  const filteredEmployees = employees.filter(employee =>
    employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get performance stats
  const getPerformanceStats = () => {
    const totalEmployees = employees.length;
    const totalGoals = employees.reduce((sum, emp) => sum + emp.goals.length, 0);
    const completedGoals = employees.reduce((sum, emp) => 
      sum + emp.goals.filter(goal => goal.status === "Completed").length, 0
    );
    const avgScore = employees.reduce((sum, emp) => sum + emp.overallScore, 0) / totalEmployees;
    
    return { totalEmployees, totalGoals, completedGoals, avgScore };
  };

  const stats = getPerformanceStats();

  // Handle goal submission
  const handleGoalSubmit = (e) => {
    e.preventDefault();
    const newGoal = {
      ...goalForm,
      id: Date.now(),
      progress: 0,
      status: "Not Started",
      createdDate: new Date().toISOString().split('T')[0]
    };

    setEmployees(prev => prev.map(emp => 
      emp.id === goalForm.employeeId 
        ? { ...emp, goals: [...emp.goals, newGoal] }
        : emp
    ));

    // Update selected employee if it matches
    if (selectedEmployee && selectedEmployee.id === goalForm.employeeId) {
      setSelectedEmployee(prev => ({
        ...prev,
        goals: [...prev.goals, newGoal]
      }));
    }

    setGoalForm({
      title: "",
      description: "",
      category: "Technical",
      priority: "Medium",
      dueDate: "",
      employeeId: null
    });
    setShowAddGoal(false);
  };

  // Handle review submission
  const handleReviewSubmit = (e) => {
    e.preventDefault();
    const overallRating = (
      parseFloat(reviewForm.technical) + 
      parseFloat(reviewForm.communication) + 
      parseFloat(reviewForm.teamwork) + 
      parseFloat(reviewForm.initiative)
    ) / 4;

    const newReview = {
      ...reviewForm,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      reviewer: "Current Manager",
      status: "Completed",
      overallRating: overallRating,
      categories: {
        technical: parseFloat(reviewForm.technical),
        communication: parseFloat(reviewForm.communication),
        teamwork: parseFloat(reviewForm.teamwork),
        initiative: parseFloat(reviewForm.initiative)
      }
    };

    setEmployees(prev => prev.map(emp => 
      emp.id === reviewForm.employeeId 
        ? { 
            ...emp, 
            reviews: [...emp.reviews, newReview],
            overallScore: overallRating
          }
        : emp
    ));

    setReviewForm({
      title: "",
      period: "",
      technical: 3,
      communication: 3,
      teamwork: 3,
      initiative: 3,
      strengths: "",
      improvements: "",
      comments: "",
      employeeId: null
    });
    setShowAddReview(false);
  };

  // Handle feedback submission
  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    const newFeedback = {
      ...feedbackForm,
      id: Date.now(),
      from: "Current User",
      date: new Date().toISOString().split('T')[0]
    };

    setEmployees(prev => prev.map(emp => 
      emp.id === feedbackForm.employeeId 
        ? { ...emp, feedback: [...emp.feedback, newFeedback] }
        : emp
    ));

    setFeedbackForm({
      type: "Positive",
      category: "Technical Skills",
      message: "",
      isPrivate: false,
      employeeId: null
    });
    setShowAddFeedback(false);
  };

  // Get priority color
  const getPriorityColor = (priority) => {
    switch (priority.toLowerCase()) {
      case 'high': return 'priority-high';
      case 'medium': return 'priority-medium';
      case 'low': return 'priority-low';
      default: return 'priority-medium';
    }
  };

  // Get status color
  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'completed': return 'status-completed';
      case 'in progress': return 'status-progress';
      case 'on track': return 'status-track';
      case 'at risk': return 'status-risk';
      case 'not started': return 'status-not-started';
      default: return 'status-progress';
    }
  };

  // Render star rating
  const renderStarRating = (rating) => {
    return (
      <div className="star-rating">
        {[1, 2, 3, 4, 5].map(star => (
          <Star 
            key={star} 
            size={16} 
            className={star <= rating ? 'star-filled' : 'star-empty'} 
          />
        ))}
        <span className="rating-text">({rating.toFixed(1)})</span>
      </div>
    );
  };

  return (
    <div className="performance-container">
      {/* Header */}
      <div className="performance-header">
        <h2>Performance Tracking</h2>
        <div className="header-actions">
          <div className="search-container">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search employees..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>
      </div>

      {/* Performance Stats */}
      <div className="performance-stats">
        <div className="stat-card">
          <Users size={24} />
          <div>
            <h3>{stats.totalEmployees}</h3>
            <p>Total Employees</p>
          </div>
        </div>
        <div className="stat-card">
          <Target size={24} />
          <div>
            <h3>{stats.totalGoals}</h3>
            <p>Active Goals</p>
          </div>
        </div>
        <div className="stat-card">
          <CheckCircle size={24} />
          <div>
            <h3>{stats.completedGoals}</h3>
            <p>Completed Goals</p>
          </div>
        </div>
        <div className="stat-card">
          <Award size={24} />
          <div>
            <h3>{stats.avgScore.toFixed(1)}</h3>
            <p>Average Score</p>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="tab-navigation">
        <button
          className={`tab-btn ${activeTab === "overview" ? "active" : ""}`}
          onClick={() => setActiveTab("overview")}
        >
          <BarChart3 size={20} />
          Overview
        </button>
        <button
          className={`tab-btn ${activeTab === "goals" ? "active" : ""}`}
          onClick={() => setActiveTab("goals")}
        >
          <Target size={20} />
          Goals
        </button>
        <button
          className={`tab-btn ${activeTab === "reviews" ? "active" : ""}`}
          onClick={() => setActiveTab("reviews")}
        >
          <FileText size={20} />
          Reviews
        </button>
        <button
          className={`tab-btn ${activeTab === "feedback" ? "active" : ""}`}
          onClick={() => setActiveTab("feedback")}
        >
          <MessageSquare size={20} />
          Feedback
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === "overview" && (
        <div className="overview-content">
          <div className="employees-grid">
            {filteredEmployees.map(employee => (
              <div key={employee.id} className="employee-card">
                <div className="employee-header">
                  <div className="employee-info">
                    <div className="employee-avatar">
                      <User size={32} />
                    </div>
                    <div>
                      <h3>{employee.name}</h3>
                      <p className="employee-position">{employee.position}</p>
                      <p className="employee-department">{employee.department}</p>
                    </div>
                  </div>
                  <div className="employee-score">
                    {renderStarRating(employee.overallScore)}
                  </div>
                </div>

                <div className="employee-stats">
                  <div className="stat-item">
                    <Target size={16} />
                    <span>{employee.goals.length} Goals</span>
                  </div>
                  <div className="stat-item">
                    <FileText size={16} />
                    <span>{employee.reviews.length} Reviews</span>
                  </div>
                  <div className="stat-item">
                    <MessageSquare size={16} />
                    <span>{employee.feedback.length} Feedback</span>
                  </div>
                </div>

                <div className="employee-actions">
                  <button
                    className="view-btn"
                    onClick={() => {
                      setSelectedEmployee(employee);
                      setShowEmployeeDetails(true);
                    }}
                  >
                    <Eye size={16} />
                    View Details
                  </button>
                  <button
                    className="add-goal-btn"
                    onClick={() => {
                      setGoalForm(prev => ({ ...prev, employeeId: employee.id }));
                      setShowAddGoal(true);
                    }}
                  >
                    <Plus size={16} />
                    Add Goal
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Goals Tab */}
      {activeTab === "goals" && (
        <div className="goals-content">
          <div className="goals-header">
            <h3>All Goals</h3>
            <button
              className="add-goal-btn"
              onClick={() => setShowAddGoal(true)}
            >
              <Plus size={18} />
              Add Goal
            </button>
          </div>

          <div className="goals-list">
            {employees.flatMap(employee => 
              employee.goals.map(goal => (
                <div key={`${employee.id}-${goal.id}`} className="goal-card">
                  <div className="goal-header">
                    <div className="goal-info">
                      <h4>{goal.title}</h4>
                      <p className="goal-employee">{employee.name} - {employee.position}</p>
                    </div>
                    <div className="goal-badges">
                      <span className={`priority-badge ${getPriorityColor(goal.priority)}`}>
                        {goal.priority}
                      </span>
                      <span className={`status-badge ${getStatusColor(goal.status)}`}>
                        {goal.status}
                      </span>
                    </div>
                  </div>

                  <p className="goal-description">{goal.description}</p>

                  <div className="goal-progress">
                    <div className="progress-header">
                      <span>Progress</span>
                      <span>{goal.progress}%</span>
                    </div>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${goal.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="goal-meta">
                    <div className="goal-dates">
                      <span>Created: {goal.createdDate}</span>
                      <span>Due: {goal.dueDate}</span>
                    </div>
                    <span className="goal-category">{goal.category}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Reviews Tab */}
      {activeTab === "reviews" && (
        <div className="reviews-content">
          <div className="reviews-header">
            <h3>Performance Reviews</h3>
            <button
              className="add-review-btn"
              onClick={() => setShowAddReview(true)}
            >
              <Plus size={18} />
              Add Review
            </button>
          </div>

          <div className="reviews-list">
            {employees.flatMap(employee => 
              employee.reviews.map(review => (
                <div key={`${employee.id}-${review.id}`} className="review-card">
                  <div className="review-header">
                    <div className="review-info">
                      <h4>{review.title}</h4>
                      <p className="review-employee">{employee.name} - {employee.position}</p>
                      <p className="review-meta">
                        By {review.reviewer} • {review.date} • {review.period}
                      </p>
                    </div>
                    <div className="review-rating">
                      {renderStarRating(review.overallRating)}
                    </div>
                  </div>

                  <div className="review-categories">
                    <div className="category-rating">
                      <span>Technical</span>
                      {renderStarRating(review.categories.technical)}
                    </div>
                    <div className="category-rating">
                      <span>Communication</span>
                      {renderStarRating(review.categories.communication)}
                    </div>
                    <div className="category-rating">
                      <span>Teamwork</span>
                      {renderStarRating(review.categories.teamwork)}
                    </div>
                    <div className="category-rating">
                      <span>Initiative</span>
                      {renderStarRating(review.categories.initiative)}
                    </div>
                  </div>

                  <div className="review-content">
                    <div className="review-section">
                      <h5>Strengths</h5>
                      <p>{review.strengths}</p>
                    </div>
                    <div className="review-section">
                      <h5>Areas for Improvement</h5>
                      <p>{review.improvements}</p>
                    </div>
                    <div className="review-section">
                      <h5>Additional Comments</h5>
                      <p>{review.comments}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Feedback Tab */}
      {activeTab === "feedback" && (
        <div className="feedback-content">
          <div className="feedback-header">
            <h3>Feedback & Notes</h3>
            <button
              className="add-feedback-btn"
              onClick={() => setShowAddFeedback(true)}
            >
              <Plus size={18} />
              Add Feedback
            </button>
          </div>

          <div className="feedback-list">
            {employees.flatMap(employee => 
              employee.feedback.map(feedback => (
                <div key={`${employee.id}-${feedback.id}`} className="feedback-card">
                  <div className="feedback-header">
                    <div className="feedback-info">
                      <div className="feedback-type">
                        {feedback.type === "Positive" ? 
                          <ThumbsUp size={16} className="positive" /> : 
                          <ThumbsDown size={16} className="constructive" />
                        }
                        <span className={`feedback-type-text ${feedback.type.toLowerCase()}`}>
                          {feedback.type}
                        </span>
                      </div>
                      <span className="feedback-category">{feedback.category}</span>
                    </div>
                    <div className="feedback-meta">
                      <span className="feedback-employee">{employee.name}</span>
                      <span className="feedback-date">{feedback.date}</span>
                    </div>
                  </div>

                  <p className="feedback-message">{feedback.message}</p>

                  <div className="feedback-footer">
                    <span className="feedback-from">From: {feedback.from}</span>
                    {feedback.isPrivate && (
                      <span className="private-badge">Private</span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Employee Details Modal */}
      {showEmployeeDetails && selectedEmployee && (
        <div className="modal-backdrop">
          <div className="details-modal large">
            <div className="details-header">
              <h2>{selectedEmployee.name} - Performance Details</h2>
              <button
                className="close-btn"
                onClick={() => setShowEmployeeDetails(false)}
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="details-content">
              <div className="employee-profile">
                <div className="profile-header">
                  <div className="employee-avatar">
                    <User size={48} />
                  </div>
                  <div className="profile-info">
                    <h3>{selectedEmployee.name}</h3>
                    <p className="profile-position">{selectedEmployee.position}</p>
                    <p className="profile-department">{selectedEmployee.department}</p>
                    <div className="profile-score">
                      {renderStarRating(selectedEmployee.overallScore)}
                    </div>
                  </div>
                </div>

                <div className="goals-section">
                  <div className="section-header">
                    <h4>All Goals ({selectedEmployee.goals.length})</h4>
                    <button
                      className="add-goal-btn-small"
                      onClick={() => {
                        setGoalForm(prev => ({ ...prev, employeeId: selectedEmployee.id }));
                        setShowAddGoal(true);
                      }}
                    >
                      <Plus size={16} />
                      Add Goal
                    </button>
                  </div>
                  
                  <div className="employee-goals-list">
                    {selectedEmployee.goals.length > 0 ? (
                      selectedEmployee.goals.map(goal => (
                        <div key={goal.id} className="goal-detail-card">
                          <div className="goal-detail-header">
                            <div className="goal-detail-info">
                              <h5>{goal.title}</h5>
                              <p className="goal-detail-description">{goal.description}</p>
                            </div>
                            <div className="goal-detail-badges">
                              <span className={`priority-badge ${getPriorityColor(goal.priority)}`}>
                                {goal.priority}
                              </span>
                              <span className={`status-badge ${getStatusColor(goal.status)}`}>
                                {goal.status}
                              </span>
                            </div>
                          </div>

                          <div className="goal-detail-progress">
                            <div className="progress-header">
                              <span>Progress</span>
                              <span>{goal.progress}%</span>
                            </div>
                            <div className="progress-bar">
                              <div 
                                className="progress-fill" 
                                style={{ width: `${goal.progress}%` }}
                              ></div>
                            </div>
                          </div>

                          <div className="goal-detail-meta">
                            <div className="goal-detail-dates">
                              <span>Created: {goal.createdDate}</span>
                              <span>Due: {goal.dueDate}</span>
                            </div>
                            <span className="goal-detail-category">{goal.category}</span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="no-goals">
                        <Target size={48} />
                        <p>No goals assigned yet</p>
                        <button
                          className="add-first-goal-btn"
                          onClick={() => {
                            setGoalForm(prev => ({ ...prev, employeeId: selectedEmployee.id }));
                            setShowAddGoal(true);
                          }}
                        >
                          <Plus size={16} />
                          Add First Goal
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="reviews-section">
                  <h4>Recent Reviews ({selectedEmployee.reviews.length})</h4>
                  <div className="employee-reviews-list">
                    {selectedEmployee.reviews.map(review => (
                      <div key={review.id} className="review-summary">
                        <div className="review-summary-header">
                          <h5>{review.title}</h5>
                          <div className="review-summary-rating">
                            {renderStarRating(review.overallRating)}
                          </div>
                        </div>
                        <p className="review-summary-meta">
                          By {review.reviewer} • {review.date} • {review.period}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="feedback-section">
                  <h4>Recent Feedback ({selectedEmployee.feedback.length})</h4>
                  <div className="employee-feedback-list">
                    {selectedEmployee.feedback.map(feedback => (
                      <div key={feedback.id} className="feedback-summary">
                        <div className="feedback-summary-header">
                          <div className="feedback-type">
                            {feedback.type === "Positive" ? 
                              <ThumbsUp size={14} className="positive" /> : 
                              <ThumbsDown size={14} className="constructive" />
                            }
                            <span className={`feedback-type-text ${feedback.type.toLowerCase()}`}>
                              {feedback.type}
                            </span>
                          </div>
                          <span className="feedback-date">{feedback.date}</span>
                        </div>
                        <p className="feedback-summary-message">{feedback.message}</p>
                        <span className="feedback-summary-from">From: {feedback.from}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Goal Modal */}
      {showAddGoal && (
        <div className="modal-backdrop">
          <div className="form-modal">
            <h2>Add New Goal</h2>
            <form onSubmit={handleGoalSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Employee</label>
                  <select
                    value={goalForm.employeeId || ""}
                    onChange={(e) => setGoalForm(prev => ({...prev, employeeId: parseInt(e.target.value)}))}
                    required
                  >
                    <option value="">Select Employee</option>
                    {employees.map(emp => (
                      <option key={emp.id} value={emp.id}>{emp.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select
                    value={goalForm.category}
                    onChange={(e) => setGoalForm(prev => ({...prev, category: e.target.value}))}
                  >
                    <option value="Technical">Technical</option>
                    <option value="Leadership">Leadership</option>
                    <option value="Communication">Communication</option>
                    <option value="Professional Development">Professional Development</option>
                    <option value="Project">Project</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Priority</label>
                  <select
                    value={goalForm.priority}
                    onChange={(e) => setGoalForm(prev => ({...prev, priority: e.target.value}))}
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Due Date</label>
                  <input
                    type="date"
                    value={goalForm.dueDate}
                    onChange={(e) => setGoalForm(prev => ({...prev, dueDate: e.target.value}))}
                    required
                  />
                </div>
                <div className="form-group full-width">
                  <label>Goal Title</label>
                  <input
                    type="text"
                    value={goalForm.title}
                    onChange={(e) => setGoalForm(prev => ({...prev, title: e.target.value}))}
                    required
                  />
                </div>
                <div className="form-group full-width">
                  <label>Description</label>
                  <textarea
                    value={goalForm.description}
                    onChange={(e) => setGoalForm(prev => ({...prev, description: e.target.value}))}
                    rows="4"
                    required
                  />
                </div>
              </div>
              <div className="form-actions">
                <button type="submit" className="submit-btn">Add Goal</button>
                <button 
                  type="button" 
                  className="cancel-btn"
                  onClick={() => setShowAddGoal(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Review Modal */}
      {showAddReview && (
        <div className="modal-backdrop">
          <div className="form-modal large">
            <h2>Add Performance Review</h2>
            <form onSubmit={handleReviewSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Employee</label>
                  <select
                    value={reviewForm.employeeId || ""}
                    onChange={(e) => setReviewForm(prev => ({...prev, employeeId: parseInt(e.target.value)}))}
                    required
                  >
                    <option value="">Select Employee</option>
                    {employees.map(emp => (
                      <option key={emp.id} value={emp.id}>{emp.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Review Period</label>
                  <input
                    type="text"
                    value={reviewForm.period}
                    onChange={(e) => setReviewForm(prev => ({...prev, period: e.target.value}))}
                    placeholder="e.g., Q4 2025"
                    required
                  />
                </div>
                <div className="form-group full-width">
                  <label>Review Title</label>
                  <input
                    type="text"
                    value={reviewForm.title}
                    onChange={(e) => setReviewForm(prev => ({...prev, title: e.target.value}))}
                    required
                  />
                </div>
              </div>

              <div className="rating-section">
                <h3>Performance Ratings (1-5)</h3>
                <div className="rating-grid">
                  <div className="rating-item">
                    <label>Technical Skills</label>
                    <select
                      value={reviewForm.technical}
                      onChange={(e) => setReviewForm(prev => ({...prev, technical: e.target.value}))}
                    >
                      {[1,2,3,4,5].map(rating => (
                        <option key={rating} value={rating}>{rating}</option>
                      ))}
                    </select>
                  </div>
                  <div className="rating-item">
                    <label>Communication</label>
                    <select
                      value={reviewForm.communication}
                      onChange={(e) => setReviewForm(prev => ({...prev, communication: e.target.value}))}
                    >
                      {[1,2,3,4,5].map(rating => (
                        <option key={rating} value={rating}>{rating}</option>
                      ))}
                    </select>
                  </div>
                  <div className="rating-item">
                    <label>Teamwork</label>
                    <select
                      value={reviewForm.teamwork}
                      onChange={(e) => setReviewForm(prev => ({...prev, teamwork: e.target.value}))}
                    >
                      {[1,2,3,4,5].map(rating => (
                        <option key={rating} value={rating}>{rating}</option>
                      ))}
                    </select>
                  </div>
                  <div className="rating-item">
                    <label>Initiative</label>
                    <select
                      value={reviewForm.initiative}
                      onChange={(e) => setReviewForm(prev => ({...prev, initiative: e.target.value}))}
                    >
                      {[1,2,3,4,5].map(rating => (
                        <option key={rating} value={rating}>{rating}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="form-grid">
                <div className="form-group full-width">
                  <label>Strengths</label>
                  <textarea
                    value={reviewForm.strengths}
                    onChange={(e) => setReviewForm(prev => ({...prev, strengths: e.target.value}))}
                    rows="3"
                  />
                </div>
                <div className="form-group full-width">
                  <label>Areas for Improvement</label>
                  <textarea
                    value={reviewForm.improvements}
                    onChange={(e) => setReviewForm(prev => ({...prev, improvements: e.target.value}))}
                    rows="3"
                  />
                </div>
                <div className="form-group full-width">
                  <label>Additional Comments</label>
                  <textarea
                    value={reviewForm.comments}
                    onChange={(e) => setReviewForm(prev => ({...prev, comments: e.target.value}))}
                    rows="4"
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" className="submit-btn">Add Review</button>
                <button 
                  type="button" 
                  className="cancel-btn"
                  onClick={() => setShowAddReview(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Feedback Modal */}
      {showAddFeedback && (
        <div className="modal-backdrop">
          <div className="form-modal">
            <h2>Add Feedback</h2>
            <form onSubmit={handleFeedbackSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Employee</label>
                  <select
                    value={feedbackForm.employeeId || ""}
                    onChange={(e) => setFeedbackForm(prev => ({...prev, employeeId: parseInt(e.target.value)}))}
                    required
                  >
                    <option value="">Select Employee</option>
                    {employees.map(emp => (
                      <option key={emp.id} value={emp.id}>{emp.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Feedback Type</label>
                  <select
                    value={feedbackForm.type}
                    onChange={(e) => setFeedbackForm(prev => ({...prev, type: e.target.value}))}
                  >
                    <option value="Positive">Positive</option>
                    <option value="Constructive">Constructive</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select
                    value={feedbackForm.category}
                    onChange={(e) => setFeedbackForm(prev => ({...prev, category: e.target.value}))}
                  >
                    <option value="Technical Skills">Technical Skills</option>
                    <option value="Communication">Communication</option>
                    <option value="Leadership">Leadership</option>
                    <option value="Teamwork">Teamwork</option>
                    <option value="Problem Solving">Problem Solving</option>
                    <option value="Initiative">Initiative</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>
                    <input
                      type="checkbox"
                      checked={feedbackForm.isPrivate}
                      onChange={(e) => setFeedbackForm(prev => ({...prev, isPrivate: e.target.checked}))}
                    />
                    Private Feedback
                  </label>
                </div>
                <div className="form-group full-width">
                  <label>Feedback Message</label>
                  <textarea
                    value={feedbackForm.message}
                    onChange={(e) => setFeedbackForm(prev => ({...prev, message: e.target.value}))}
                    rows="4"
                    required
                  />
                </div>
              </div>
              <div className="form-actions">
                <button type="submit" className="submit-btn">Add Feedback</button>
                <button 
                  type="button" 
                  className="cancel-btn"
                  onClick={() => setShowAddFeedback(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default PerformanceTracking;
