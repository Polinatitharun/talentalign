import React, { useState } from 'react';
import Sidebar from './Sidebar';

// Icons - In a real app, use lucide-react
const Icons = {
  BookOpen: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>,
  CheckCircle: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
  Clock: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  Award: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>,
  Upload: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>,
  MessageSquare: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
  BarChart: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  Users: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  User: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  ExternalLink: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>,
  Download: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  Eye: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  Edit: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  XCircle: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
};

function DashboardTrainee({ userData, onLogout }) {
  const [activeTab, setActiveTab] = useState('progress');
  const [newRequest, setNewRequest] = useState({
    type: 'course',
    title: '',
    description: '',
    justification: '',
    urgency: 'medium'
  });
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [selectedCourseForCompletion, setSelectedCourseForCompletion] = useState(null);
  const [screenshotFile, setScreenshotFile] = useState(null);

  // Initial data
  const [taRecommendedCourses, setTaRecommendedCourses] = useState([
    {
      id: 1,
      title: 'Advanced Node.js Development',
      taName: 'Sarah Johnson',
      dateRecommended: '2024-02-01',
      description: 'Comprehensive Node.js course covering backend development with Express, MongoDB, and API design',
      status: 'in_progress',
      progress: 45,
      startDate: '2024-02-05',
      expectedCompletion: '2024-03-15',
      courseUrl: 'https://nodejs-course.com',
      notes: 'Focus on building RESTful APIs and database integration',
      screenshot: null,
      completionDate: null,
      taFeedback: null
    },
    {
      id: 2,
      title: 'AWS Solutions Architect Certification Prep',
      taName: 'Sarah Johnson',
      dateRecommended: '2024-01-20',
      description: 'Prepare for AWS Solutions Architect Associate certification exam',
      status: 'pending',
      progress: 0,
      startDate: null,
      expectedCompletion: null,
      courseUrl: 'https://aws.training/certification',
      notes: 'Required for upcoming cloud projects',
      screenshot: null,
      completionDate: null,
      taFeedback: null
    },
    {
      id: 3,
      title: 'React Testing with Jest and React Testing Library',
      taName: 'Sarah Johnson',
      dateRecommended: '2024-01-15',
      description: 'Master testing React applications with modern testing tools',
      status: 'completed',
      progress: 100,
      startDate: '2024-01-20',
      expectedCompletion: '2024-02-10',
      courseUrl: 'https://react-testing-course.com',
      notes: 'Important for improving code quality',
      screenshot: 'react_testing_cert.png',
      completionDate: '2024-02-08',
      taFeedback: 'Great work! Screenshot verified and course marked as completed.'
    },
    {
      id: 4,
      title: 'Docker & Kubernetes Fundamentals',
      taName: 'Sarah Johnson',
      dateRecommended: '2024-02-10',
      description: 'Learn containerization and orchestration with Docker and Kubernetes',
      status: 'in_progress',
      progress: 25,
      startDate: '2024-02-12',
      expectedCompletion: '2024-03-30',
      courseUrl: 'https://docker-course.com',
      notes: 'Essential for DevOps practices',
      screenshot: null,
      completionDate: null,
      taFeedback: null
    }
  ]);

  const [upskillingRequests, setUpskillingRequests] = useState([
    {
      id: 1,
      type: 'course',
      title: 'Advanced TypeScript Mastery',
      description: 'In-depth TypeScript course covering advanced types, generics, and type safety',
      justification: 'Need to improve TypeScript skills for better code quality and team collaboration',
      urgency: 'high',
      dateSubmitted: '2024-02-05',
      status: 'pending',
      taResponse: null,
      responseDate: null
    },
    {
      id: 2,
      type: 'certification',
      title: 'Google Cloud Professional Certification',
      description: 'Google Cloud Professional Data Engineer certification',
      justification: 'Required for upcoming data engineering projects and cloud migration',
      urgency: 'medium',
      dateSubmitted: '2024-01-25',
      status: 'approved',
      taResponse: 'Approved. Please complete AWS course first, then start this certification.',
      responseDate: '2024-01-28'
    },
    {
      id: 3,
      type: 'workshop',
      title: 'Advanced SQL and Database Design Workshop',
      description: '3-day intensive workshop on database design and optimization',
      justification: 'Need to improve database skills for full-stack development role',
      urgency: 'medium',
      dateSubmitted: '2024-01-20',
      status: 'rejected',
      taResponse: 'Rejected. Please focus on current courses first. We can revisit this later.',
      responseDate: '2024-01-22'
    }
  ]);

  const [certifications, setCertifications] = useState([
    {
      id: 1,
      name: 'React Professional Certification',
      issuer: 'Meta',
      dateCompleted: '2024-01-15',
      status: 'completed',
      certificateId: 'CERT-REACT-001',
      credentialUrl: 'https://meta.com/certificate/react',
      screenshot: 'react_cert.png',
      taVerified: true,
      verificationDate: '2024-01-20'
    },
    {
      id: 2,
      name: 'Frontend Development Specialization',
      issuer: 'Coursera',
      dateCompleted: '2023-12-10',
      status: 'completed',
      certificateId: 'CERT-FRONTEND-001',
      credentialUrl: 'https://coursera.org/certificate/frontend',
      screenshot: 'frontend_cert.png',
      taVerified: true,
      verificationDate: '2023-12-15'
    },
    {
      id: 3,
      name: 'AWS Cloud Practitioner',
      issuer: 'Amazon',
      dateCompleted: null,
      status: 'in_progress',
      progress: 60,
      expectedCompletion: '2024-03-30',
      taApproved: true,
      approvedDate: '2024-01-10'
    }
  ]);

  const traineeData = {
    id: 1,
    name: 'John Smith',
    email: 'john.smith@example.com',
    currentRole: 'Software Engineering Trainee',
    department: 'Technology',
    teamLead: 'Sarah Johnson',
    teamLeadEmail: 'sarah.j@example.com',
    overallScore: 85,
    readiness: 'Ready for Development',
    
    skills: [
      { name: 'React', score: 88, category: 'Frontend' },
      { name: 'JavaScript', score: 92, category: 'Frontend' },
      { name: 'HTML/CSS', score: 85, category: 'Frontend' },
      { name: 'Node.js', score: 70, category: 'Backend' },
      { name: 'SQL', score: 78, category: 'Database' },
      { name: 'AWS', score: 55, category: 'Cloud' },
      { name: 'Docker', score: 60, category: 'DevOps' },
      { name: 'Git', score: 82, category: 'Tools' }
    ],
    
    strengths: [
      'Strong frontend development skills',
      'Quick learner and adaptable',
      'Good team collaboration',
      'Attention to detail'
    ],
    
    areasToImprove: [
      'Backend development experience',
      'Cloud computing knowledge',
      'DevOps practices'
    ]
  };

  // Handle new upskilling request
  const handleRequestSubmit = (e) => {
    e.preventDefault();
    const newRequestObj = {
      id: upskillingRequests.length + 1,
      ...newRequest,
      dateSubmitted: new Date().toISOString().split('T')[0],
      status: 'pending',
      taResponse: null,
      responseDate: null
    };
    setUpskillingRequests([newRequestObj, ...upskillingRequests]);
    setNewRequest({
      type: 'course',
      title: '',
      description: '',
      justification: '',
      urgency: 'medium'
    });
    alert('Upskilling request submitted! Your TA will review it.');
  };

  // Handle course completion with screenshot
  const handleCourseCompletion = (courseId) => {
    if (!screenshotFile) {
      alert('Please upload a screenshot as proof of completion');
      return;
    }

    const updatedCourses = taRecommendedCourses.map(course => {
      if (course.id === courseId) {
        return {
          ...course,
          status: 'completed',
          progress: 100,
          screenshot: screenshotFile.name,
          completionDate: new Date().toISOString().split('T')[0],
          taFeedback: 'Pending TA verification'
        };
      }
      return course;
    });

    setTaRecommendedCourses(updatedCourses);
    setShowCompletionModal(false);
    setScreenshotFile(null);
    setSelectedCourseForCompletion(null);
    
    alert('Course marked as completed! Screenshot submitted for TA verification.');
  };

  // Handle starting a course
  const handleStartCourse = (courseId) => {
    const updatedCourses = taRecommendedCourses.map(course => {
      if (course.id === courseId) {
        return {
          ...course,
          status: 'in_progress',
          progress: 0,
          startDate: new Date().toISOString().split('T')[0]
        };
      }
      return course;
    });

    setTaRecommendedCourses(updatedCourses);
    alert('Course started! Remember to submit screenshot when completed.');
  };

  const renderProgressDashboard = () => {
    const inProgressCourses = taRecommendedCourses.filter(c => c.status === 'in_progress');
    const completedCourses = taRecommendedCourses.filter(c => c.status === 'completed');
    const pendingCourses = taRecommendedCourses.filter(c => c.status === 'pending');
    
    const totalSkills = traineeData.skills.length;
    const avgSkillScore = Math.round(traineeData.skills.reduce((sum, skill) => sum + skill.score, 0) / totalSkills);

    return (
      <div className="progress-section">
        <div className="overview-card">
          <div className="overview-header">
            <div className="welcome-message">
              <h2>Welcome back, {traineeData.name}!</h2>
              <p>{traineeData.currentRole} | TA: {traineeData.teamLead}</p>
            </div>
            <div className="readiness-badge">
              <span className="badge-text">{traineeData.readiness}</span>
              <div className="badge-score">{traineeData.overallScore}/100</div>
            </div>
          </div>

          <div className="progress-stats">
            <div className="progress-stat">
              <div className="stat-icon"><Icons.BookOpen /></div>
              <div className="stat-content">
                <h3>TA Recommended Courses</h3>
                <div className="stat-value">{taRecommendedCourses.length}</div>
                <div className="stat-desc">{inProgressCourses.length} in progress</div>
              </div>
            </div>
            <div className="progress-stat">
              <div className="stat-icon"><Icons.Award /></div>
              <div className="stat-content">
                <h3>Certifications</h3>
                <div className="stat-value">{certifications.filter(c => c.status === 'completed').length}</div>
                <div className="stat-desc">{certifications.filter(c => c.status === 'in_progress').length} in progress</div>
              </div>
            </div>
            <div className="progress-stat">
              <div className="stat-icon"><Icons.CheckCircle /></div>
              <div className="stat-content">
                <h3>Completed Courses</h3>
                <div className="stat-value">{completedCourses.length}</div>
                <div className="stat-desc">Verified by TA</div>
              </div>
            </div>
            <div className="progress-stat">
              <div className="stat-icon"><Icons.MessageSquare /></div>
              <div className="stat-content">
                <h3>Pending Requests</h3>
                <div className="stat-value">{upskillingRequests.filter(r => r.status === 'pending').length}</div>
                <div className="stat-desc">Awaiting TA review</div>
              </div>
            </div>
          </div>
        </div>

        <div className="content-grid">
          <div className="content-card">
            <h3>Current Courses</h3>
            {inProgressCourses.length > 0 ? (
              <div className="current-courses-list">
                {inProgressCourses.map(course => (
                  <div key={course.id} className="course-item">
                    <div className="course-header">
                      <h4>{course.title}</h4>
                      <span className="course-ta">TA: {course.taName}</span>
                    </div>
                    <div className="course-progress">
                      <div className="progress-info">
                        <span className="progress-label">Progress:</span>
                        <span className="progress-value">{course.progress}%</span>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${course.progress}%` }}></div>
                      </div>
                    </div>
                    <div className="course-details">
                      <span className="detail-item">
                        <Icons.Clock /> Started: {course.startDate}
                      </span>
                      <span className="detail-item">
                        Due: {course.expectedCompletion}
                      </span>
                    </div>
                    <div className="course-actions">
                      <button 
                        className="btn-continue"
                        onClick={() => window.open(course.courseUrl, '_blank')}
                      >
                        <Icons.ExternalLink /> Continue Course
                      </button>
                      <button 
                        className="btn-complete"
                        onClick={() => {
                          setSelectedCourseForCompletion(course);
                          setShowCompletionModal(true);
                        }}
                      >
                        <Icons.Upload /> Submit Completion
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-courses">No active courses. Check TA Recommended Courses tab.</p>
            )}
          </div>

          <div className="content-card">
            <h3>Skill Overview</h3>
            <div className="skills-summary">
              <div className="skill-metrics">
                <div className="metric">
                  <span className="metric-label">Total Skills</span>
                  <span className="metric-value">{totalSkills}</span>
                </div>
                <div className="metric">
                  <span className="metric-label">Average Score</span>
                  <span className="metric-value">{avgSkillScore}%</span>
                </div>
                <div className="metric">
                  <span className="metric-label">Strengths</span>
                  <span className="metric-value">{traineeData.strengths.length}</span>
                </div>
              </div>
              
              <div className="strengths-list">
                <h4>Your Strengths:</h4>
                <ul>
                  {traineeData.strengths.map((strength, idx) => (
                    <li key={idx}>✓ {strength}</li>
                  ))}
                </ul>
              </div>
              
              <div className="improvement-list">
                <h4>Areas to Improve:</h4>
                <ul>
                  {traineeData.areasToImprove.map((area, idx) => (
                    <li key={idx}>⚠️ {area}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="completed-courses-section">
          <h3>Recently Completed</h3>
          <div className="completed-courses-grid">
            {taRecommendedCourses
              .filter(c => c.status === 'completed')
              .slice(0, 3)
              .map(course => (
                <div key={course.id} className="completed-course-card">
                  <div className="completed-course-header">
                    <h4>{course.title}</h4>
                    <span className="completion-status verified">
                      <Icons.CheckCircle /> TA Verified
                    </span>
                  </div>
                  <div className="completed-course-details">
                    <span>Completed: {course.completionDate}</span>
                    <span>TA: {course.taName}</span>
                  </div>
                  {course.taFeedback && (
                    <div className="ta-feedback">
                      <strong>TA Feedback:</strong> {course.taFeedback}
                    </div>
                  )}
                  {course.screenshot && (
                    <button className="btn-view-proof">
                      <Icons.Eye /> View Screenshot
                    </button>
                  )}
                </div>
              ))}
          </div>
        </div>
      </div>
    );
  };

  const renderTARecommendedCourses = () => (
    <div className="ta-courses-section">
      <div className="section-header">
        <h2>TA Recommended Courses</h2>
        <p className="section-subtitle">
          Courses recommended by your TA. Start learning and submit screenshots for completion.
        </p>
      </div>

      <div className="courses-tabs">
        <button className="tab-btn active">All Courses</button>
        <button className="tab-btn">In Progress</button>
        <button className="tab-btn">Pending</button>
        <button className="tab-btn">Completed</button>
      </div>

      <div className="courses-grid">
        {taRecommendedCourses.map(course => (
          <div key={course.id} className="course-card">
            <div className="course-card-header">
              <div className="course-title-section">
                <h3>{course.title}</h3>
                <span className={`status-badge status-${course.status}`}>
                  {course.status === 'in_progress' ? 'In Progress' : 
                   course.status === 'completed' ? 'Completed' : 'Pending Start'}
                </span>
              </div>
              <div className="course-ta-info">
                <span className="ta-label">Recommended by:</span>
                <span className="ta-name">{course.taName}</span>
                <span className="ta-date">{course.dateRecommended}</span>
              </div>
            </div>

            <div className="course-description">
              <h4>Description</h4>
              <p>{course.description}</p>
            </div>

            <div className="course-details">
              <div className="detail-row">
                <span className="detail-label">Course URL:</span>
                <a href={course.courseUrl} target="_blank" rel="noopener noreferrer" className="course-link">
                  <Icons.ExternalLink /> Visit Course
                </a>
              </div>
              
              {course.notes && (
                <div className="detail-row">
                  <span className="detail-label">TA Notes:</span>
                  <span className="detail-value">{course.notes}</span>
                </div>
              )}
              
              {course.startDate && (
                <div className="detail-row">
                  <span className="detail-label">Start Date:</span>
                  <span className="detail-value">{course.startDate}</span>
                </div>
              )}
              
              {course.expectedCompletion && (
                <div className="detail-row">
                  <span className="detail-label">Expected Completion:</span>
                  <span className="detail-value">{course.expectedCompletion}</span>
                </div>
              )}
            </div>

            {course.status === 'in_progress' && (
              <div className="course-progress-section">
                <div className="progress-info">
                  <span className="progress-label">Your Progress:</span>
                  <span className="progress-value">{course.progress}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${course.progress}%` }}></div>
                </div>
              </div>
            )}

            {course.status === 'completed' && (
              <div className="completion-info">
                <div className="completion-details">
                  <span className="detail-item">
                    <Icons.CheckCircle /> Completed: {course.completionDate}
                  </span>
                  {course.screenshot && (
                    <span className="detail-item">
                      <Icons.Eye /> Screenshot Submitted
                    </span>
                  )}
                </div>
                {course.taFeedback && (
                  <div className="ta-feedback-box">
                    <h5>TA Feedback:</h5>
                    <p>{course.taFeedback}</p>
                  </div>
                )}
              </div>
            )}

            <div className="course-actions">
              {course.status === 'pending' ? (
                <button 
                  className="btn-start-course"
                  onClick={() => handleStartCourse(course.id)}
                >
                  <Icons.BookOpen /> Start Course
                </button>
              ) : course.status === 'in_progress' ? (
                <>
                  <button 
                    className="btn-continue-course"
                    onClick={() => window.open(course.courseUrl, '_blank')}
                  >
                    <Icons.ExternalLink /> Continue Learning
                  </button>
                  <button 
                    className="btn-complete-course"
                    onClick={() => {
                      setSelectedCourseForCompletion(course);
                      setShowCompletionModal(true);
                    }}
                  >
                    <Icons.Upload /> Mark Complete
                  </button>
                </>
              ) : (
                <>
                  <button 
                    className="btn-view-certificate"
                    onClick={() => window.open(course.courseUrl, '_blank')}
                  >
                    <Icons.Eye /> View Certificate
                  </button>
                  {course.screenshot && (
                    <button className="btn-view-screenshot">
                      <Icons.Download /> View Screenshot
                    </button>
                  )}
                </>
              )}
              
              <button className="btn-contact-ta">
                <Icons.MessageSquare /> Contact TA
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderUpskillingRequests = () => (
    <div className="requests-section">
      <div className="section-header">
        <h2>Upskilling Requests</h2>
        <p className="section-subtitle">
          Request new courses, certifications, or workshops from your TA
        </p>
      </div>

      <div className="request-form-card">
        <h3>Submit New Request</h3>
        <form onSubmit={handleRequestSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Request Type *</label>
              <select
                className="form-control"
                value={newRequest.type}
                onChange={(e) => setNewRequest({...newRequest, type: e.target.value})}
                required
              >
                <option value="course">Course</option>
                <option value="certification">Certification</option>
                <option value="workshop">Workshop/Training</option>
                <option value="conference">Conference</option>
                <option value="tool">Software/Tool Access</option>
              </select>
            </div>
            <div className="form-group">
              <label>Urgency Level *</label>
              <select
                className="form-control"
                value={newRequest.urgency}
                onChange={(e) => setNewRequest({...newRequest, urgency: e.target.value})}
                required
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Title/Name *</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g., 'Advanced Docker Course', 'AWS Solutions Architect Certification'"
              value={newRequest.title}
              onChange={(e) => setNewRequest({...newRequest, title: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea
              className="form-control"
              rows="3"
              placeholder="Describe what you want to learn and what the course/certification includes..."
              value={newRequest.description}
              onChange={(e) => setNewRequest({...newRequest, description: e.target.value})}
              required
            ></textarea>
          </div>

          <div className="form-group">
            <label>Justification/Business Need *</label>
            <textarea
              className="form-control"
              rows="3"
              placeholder="Explain why this is important for your role, career growth, or current projects..."
              value={newRequest.justification}
              onChange={(e) => setNewRequest({...newRequest, justification: e.target.value})}
              required
            ></textarea>
          </div>

          <div className="form-actions">
            <button 
              type="button" 
              className="btn-secondary"
              onClick={() => setNewRequest({
                type: 'course',
                title: '',
                description: '',
                justification: '',
                urgency: 'medium'
              })}
            >
              <Icons.XCircle /> Clear Form
            </button>
            <button type="submit" className="btn-primary">
              <Icons.MessageSquare /> Submit to TA
            </button>
          </div>
        </form>
      </div>

      <div className="requests-history">
        <h3>Request History</h3>
        <div className="requests-list">
          {upskillingRequests.map(request => (
            <div key={request.id} className="request-item">
              <div className="request-header">
                <div className="request-title-section">
                  <h4>{request.title}</h4>
                  <span className={`urgency-badge urgency-${request.urgency}`}>
                    {request.urgency} priority
                  </span>
                  <span className={`status-badge status-${request.status}`}>
                    {request.status}
                  </span>
                </div>
                <div className="request-meta">
                  <span className="request-type">{request.type}</span>
                  <span className="request-date">Submitted: {request.dateSubmitted}</span>
                </div>
              </div>
              
              <div className="request-content">
                <div className="request-description">
                  <strong>Description:</strong> {request.description}
                </div>
                <div className="request-justification">
                  <strong>Justification:</strong> {request.justification}
                </div>
              </div>
              
              {request.taResponse && (
                <div className="ta-response">
                  <div className="response-header">
                    <Icons.MessageSquare />
                    <span className="response-title">TA Response:</span>
                    <span className="response-date">{request.responseDate}</span>
                  </div>
                  <p className="response-text">{request.taResponse}</p>
                </div>
              )}
              
              {request.status === 'approved' && (
                <div className="request-actions">
                  <button className="btn-start-learning">
                    <Icons.BookOpen /> Start Learning
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderCertifications = () => (
    <div className="certifications-section">
      <div className="section-header">
        <h2>Certifications</h2>
        <p className="section-subtitle">
          View your certifications and submit screenshots for TA verification
        </p>
      </div>

      <div className="certifications-tabs">
        <button className="tab-btn active">All</button>
        <button className="tab-btn">Completed</button>
        <button className="tab-btn">In Progress</button>
        <button className="tab-btn">Pending Verification</button>
      </div>

      <div className="certifications-grid">
        {certifications.map(cert => (
          <div key={cert.id} className="certification-card">
            <div className="cert-header">
              <div className="cert-title-section">
                <h3>{cert.name}</h3>
                <span className={`status-badge status-${cert.status}`}>
                  {cert.status === 'completed' ? 'Completed' : 'In Progress'}
                </span>
                {cert.taVerified && (
                  <span className="verification-badge">
                    <Icons.CheckCircle /> TA Verified
                  </span>
                )}
              </div>
              <div className="cert-issuer">{cert.issuer}</div>
            </div>

            <div className="cert-details">
              {cert.dateCompleted && (
                <div className="detail-row">
                  <span className="detail-label">Date Completed:</span>
                  <span className="detail-value">{cert.dateCompleted}</span>
                </div>
              )}
              
              {cert.certificateId && (
                <div className="detail-row">
                  <span className="detail-label">Certificate ID:</span>
                  <span className="detail-value">{cert.certificateId}</span>
                </div>
              )}
              
              {cert.progress && (
                <div className="detail-row">
                  <span className="detail-label">Progress:</span>
                  <div className="progress-container">
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${cert.progress}%` }}></div>
                    </div>
                    <span className="progress-value">{cert.progress}%</span>
                  </div>
                </div>
              )}
              
              {cert.expectedCompletion && (
                <div className="detail-row">
                  <span className="detail-label">Expected Completion:</span>
                  <span className="detail-value">{cert.expectedCompletion}</span>
                </div>
              )}
              
              {cert.taVerified && cert.verificationDate && (
                <div className="detail-row">
                  <span className="detail-label">Verified by TA:</span>
                  <span className="detail-value">{cert.verificationDate}</span>
                </div>
              )}
            </div>

            <div className="cert-actions">
              {cert.status === 'completed' ? (
                <>
                  {cert.credentialUrl && (
                    <button 
                      className="btn-view-cert"
                      onClick={() => window.open(cert.credentialUrl, '_blank')}
                    >
                      <Icons.Eye /> View Certificate
                    </button>
                  )}
                  {cert.screenshot && (
                    <button className="btn-view-screenshot">
                      <Icons.Download /> View Screenshot
                    </button>
                  )}
                </>
              ) : (
                <>
                  <button className="btn-submit-proof">
                    <Icons.Upload /> Submit Completion Proof
                  </button>
                  <button className="btn-track-progress">
                    <Icons.Edit /> Update Progress
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="certification-instructions">
        <h3>How to Submit Certification Completion</h3>
        <ol>
          <li>Complete the certification exam/course</li>
          <li>Take a screenshot of your completion certificate</li>
          <li>Click "Submit Completion Proof" on the certification card</li>
          <li>Upload the screenshot and fill in completion details</li>
          <li>Your TA will verify and mark it as completed</li>
        </ol>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="profile-section">
      <div className="section-header">
        <h2>My Profile</h2>
        <button className="btn-primary">
          <Icons.Edit /> Edit Profile
        </button>
      </div>

      <div className="profile-grid">
        <div className="profile-card">
          <h3>Personal Information</h3>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Full Name:</span>
              <span className="info-value">{traineeData.name}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Email:</span>
              <span className="info-value">{traineeData.email}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Current Role:</span>
              <span className="info-value">{traineeData.currentRole}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Department:</span>
              <span className="info-value">{traineeData.department}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Team Lead:</span>
              <span className="info-value">{traineeData.teamLead}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Team Lead Email:</span>
              <span className="info-value">{traineeData.teamLeadEmail}</span>
            </div>
          </div>
        </div>

        <div className="profile-card">
          <h3>Skills Summary</h3>
          <div className="skills-chart">
            {traineeData.skills.map(skill => (
              <div key={skill.name} className="skill-row">
                <div className="skill-info">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-category">{skill.category}</span>
                </div>
                <div className="skill-progress">
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${skill.score}%` }}></div>
                  </div>
                  <span className="skill-score">{skill.score}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="profile-card">
          <h3>Current Statistics</h3>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">
                {taRecommendedCourses.filter(c => c.status === 'in_progress').length}
              </div>
              <div className="stat-label">Active Courses</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">
                {taRecommendedCourses.filter(c => c.status === 'completed').length}
              </div>
              <div className="stat-label">Completed Courses</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">
                {certifications.filter(c => c.status === 'completed').length}
              </div>
              <div className="stat-label">Certifications</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">
                {upskillingRequests.filter(r => r.status === 'approved').length}
              </div>
              <div className="stat-label">Approved Requests</div>
            </div>
          </div>
        </div>

        <div className="profile-card">
          <h3>TA Communication</h3>
          <div className="ta-communication">
            <div className="ta-info">
              <h4>Your Team Lead</h4>
              <p><strong>{traineeData.teamLead}</strong></p>
              <p>Email: {traineeData.teamLeadEmail}</p>
              <p>Available for questions about courses, certifications, and requests</p>
            </div>
            <div className="communication-actions">
              <button className="btn-contact-ta">
                <Icons.MessageSquare /> Send Message
              </button>
              <button className="btn-request-meeting">
                <Icons.Users /> Request Meeting
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCompletionModal = () => {
    if (!selectedCourseForCompletion) return null;

    return (
      <div className="modal-overlay" onClick={() => setShowCompletionModal(false)}>
        <div className="modal-content modal-sm" onClick={e => e.stopPropagation()}>
          <div className="modal-header">
            <h2>Submit Course Completion</h2>
            <button className="modal-close" onClick={() => setShowCompletionModal(false)}>×</button>
          </div>
          
          <div className="modal-body">
            <div className="course-info">
              <h4>{selectedCourseForCompletion.title}</h4>
              <p>TA: {selectedCourseForCompletion.taName}</p>
            </div>

            <div className="form-group">
              <label>Upload Completion Proof (Screenshot)*</label>
              <div 
                className="upload-area"
                onClick={() => document.getElementById('screenshot-upload').click()}
              >
                <Icons.Upload />
                <div className="upload-text">
                  <p>Click to upload screenshot</p>
                  <p className="upload-hint">PNG, JPG up to 5MB</p>
                </div>
                <input 
                  type="file" 
                  id="screenshot-upload"
                  accept="image/*"
                  className="file-input"
                  onChange={(e) => {
                    if (e.target.files[0]) {
                      setScreenshotFile(e.target.files[0]);
                    }
                  }}
                />
              </div>
              {screenshotFile && (
                <div className="file-preview">
                  <span className="file-name">{screenshotFile.name}</span>
                  <button 
                    className="btn-remove"
                    onClick={() => setScreenshotFile(null)}
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            <div className="form-group">
              <label>Completion Date</label>
              <input 
                type="date" 
                className="form-input"
                defaultValue={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div className="form-group">
              <label>Final Score/Grade (if applicable)</label>
              <input 
                type="text" 
                className="form-input"
                placeholder="e.g., 95%, A, Pass"
              />
            </div>

            <div className="form-group">
              <label>Additional Notes for TA</label>
              <textarea 
                className="form-textarea" 
                placeholder="Any notes about your completion, difficulties faced, or key learnings..."
                rows="3"
              ></textarea>
            </div>

            <div className="important-note">
              <strong>Important:</strong> Your TA will verify the screenshot before marking the course as completed. 
              Ensure the screenshot clearly shows your name, course name, and completion status.
            </div>
          </div>
          
          <div className="modal-actions">
            <button 
              className="btn-primary"
              onClick={() => handleCourseCompletion(selectedCourseForCompletion.id)}
              disabled={!screenshotFile}
            >
              <Icons.Upload /> Submit for TA Verification
            </button>
            <button 
              className="btn-secondary"
              onClick={() => setShowCompletionModal(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  };

  const sidebarItems = [
    { id: 'progress', label: 'Progress Dashboard', icon: <Icons.BarChart /> },
    { id: 'ta-courses', label: 'TA Recommended Courses', icon: <Icons.BookOpen />, 
      badge: taRecommendedCourses.filter(c => c.status === 'pending').length },
    { id: 'upskilling', label: 'Request Upskilling', icon: <Icons.MessageSquare />,
      badge: upskillingRequests.filter(r => r.status === 'pending').length },
    { id: 'certifications', label: 'Certifications', icon: <Icons.Award /> },
    { id: 'profile', label: 'My Profile', icon: <Icons.User /> },
  ];

  return (
    <div className="dashboard">
      <style>{`
        .dashboard {
          display: flex;
          min-height: 100vh;
          background: #f8fafc;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
        }
        
        .main-content {
          flex: 1;
          padding: 30px;
          overflow-y: auto;
        }
        
        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
          padding-bottom: 20px;
          border-bottom: 1px solid #e2e8f0;
        }
        
        .header-title h1 {
          font-size: 28px;
          color: #1a202c;
          margin-bottom: 8px;
          font-weight: 700;
        }
        
        .header-subtitle {
          color: #718096;
          font-size: 14px;
        }
        
        .btn-primary {
          padding: 10px 20px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        
        .btn-secondary {
          padding: 10px 20px;
          background: white;
          color: #4a5568;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        
        /* Progress Dashboard */
        .overview-card {
          background: white;
          border-radius: 12px;
          padding: 30px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          margin-bottom: 30px;
          border: 1px solid #e2e8f0;
        }
        
        .overview-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }
        
        .welcome-message h2 {
          font-size: 24px;
          color: #2d3748;
          margin-bottom: 8px;
          font-weight: 600;
        }
        
        .welcome-message p {
          color: #718096;
          font-size: 16px;
        }
        
        .readiness-badge {
          display: flex;
          flex-direction: column;
          align-items: center;
          background: linear-gradient(135deg, #10b981 0%, #34d399 100%);
          padding: 16px 24px;
          border-radius: 12px;
          color: white;
          min-width: 120px;
        }
        
        .badge-text {
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 8px;
        }
        
        .badge-score {
          font-size: 24px;
          font-weight: 700;
        }
        
        .progress-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
        }
        
        .progress-stat {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 20px;
          background: #f7fafc;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
        }
        
        .stat-icon {
          width: 40px;
          height: 40px;
          background: white;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
        }
        
        .stat-content h3 {
          font-size: 14px;
          color: #718096;
          margin-bottom: 4px;
          font-weight: 500;
        }
        
        .stat-value {
          font-size: 20px;
          font-weight: 700;
          color: #2d3748;
          margin-bottom: 2px;
        }
        
        .stat-desc {
          font-size: 12px;
          color: #a0aec0;
        }
        
        .content-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          margin-bottom: 30px;
        }
        
        @media (max-width: 768px) {
          .content-grid {
            grid-template-columns: 1fr;
          }
        }
        
        .content-card {
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          border: 1px solid #e2e8f0;
        }
        
        .content-card h3 {
          font-size: 18px;
          color: #2d3748;
          margin-bottom: 20px;
          font-weight: 600;
          border-bottom: 1px solid #e2e8f0;
          padding-bottom: 12px;
        }
        
        .current-courses-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .course-item {
          padding: 20px;
          background: #f7fafc;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
        }
        
        .course-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 16px;
        }
        
        .course-header h4 {
          font-size: 16px;
          color: #2d3748;
          font-weight: 600;
          flex: 1;
        }
        
        .course-ta {
          font-size: 12px;
          color: #718096;
          background: #ebf8ff;
          padding: 4px 8px;
          border-radius: 4px;
        }
        
        .course-progress {
          margin-bottom: 16px;
        }
        
        .progress-info {
          display: flex;
          justify-content: space-between;
          margin-bottom: 8px;
          font-size: 14px;
        }
        
        .progress-label {
          color: #718096;
        }
        
        .progress-value {
          font-weight: 600;
          color: #2d3748;
        }
        
        .progress-bar {
          height: 6px;
          background: #e2e8f0;
          border-radius: 3px;
          overflow: hidden;
        }
        
        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #4299e1, #667eea);
          border-radius: 3px;
        }
        
        .course-details {
          display: flex;
          gap: 16px;
          margin-bottom: 20px;
          font-size: 14px;
          color: #718096;
        }
        
        .detail-item {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        
        .course-actions {
          display: flex;
          gap: 12px;
        }
        
        .btn-continue, .btn-complete {
          flex: 1;
          padding: 10px;
          border: none;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        
        .btn-continue {
          background: #ebf8ff;
          color: #3182ce;
          border: 1px solid #bee3f8;
        }
        
        .btn-complete {
          background: #c6f6d5;
          color: #22543d;
          border: 1px solid #9ae6b4;
        }
        
        .no-courses {
          text-align: center;
          color: #a0aec0;
          padding: 40px 20px;
          font-style: italic;
        }
        
        .skills-summary {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        
        .skill-metrics {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }
        
        .metric {
          text-align: center;
          padding: 16px;
          background: #f7fafc;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
        }
        
        .metric-label {
          display: block;
          font-size: 12px;
          color: #718096;
          margin-bottom: 4px;
          font-weight: 500;
        }
        
        .metric-value {
          font-size: 20px;
          font-weight: 700;
          color: #2d3748;
        }
        
        .strengths-list, .improvement-list {
          padding: 16px;
          background: #f7fafc;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
        }
        
        .strengths-list h4, .improvement-list h4 {
          font-size: 14px;
          color: #2d3748;
          margin-bottom: 12px;
          font-weight: 600;
        }
        
        .strengths-list ul, .improvement-list ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        
        .strengths-list li {
          color: #22543d;
          margin-bottom: 8px;
          font-size: 14px;
        }
        
        .improvement-list li {
          color: #c53030;
          margin-bottom: 8px;
          font-size: 14px;
        }
        
        .completed-courses-section {
          background: white;
          border-radius: 12px;
          padding: 30px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          border: 1px solid #e2e8f0;
        }
        
        .completed-courses-section h3 {
          font-size: 18px;
          color: #2d3748;
          margin-bottom: 24px;
          font-weight: 600;
        }
        
        .completed-courses-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
        }
        
        .completed-course-card {
          padding: 20px;
          background: #f0fff4;
          border-radius: 8px;
          border: 1px solid #c6f6d5;
        }
        
        .completed-course-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }
        
        .completed-course-header h4 {
          font-size: 16px;
          color: #22543d;
          font-weight: 600;
          flex: 1;
        }
        
        .completion-status {
          font-size: 12px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 4px;
        }
        
        .completion-status.verified {
          color: #22543d;
        }
        
        .completed-course-details {
          display: flex;
          justify-content: space-between;
          font-size: 14px;
          color: #718096;
          margin-bottom: 12px;
        }
        
        .ta-feedback {
          font-size: 14px;
          color: #4a5568;
          margin-bottom: 16px;
          padding: 12px;
          background: white;
          border-radius: 6px;
          border: 1px solid #e2e8f0;
        }
        
        .btn-view-proof {
          width: 100%;
          padding: 10px;
          background: #ebf8ff;
          color: #3182ce;
          border: 1px solid #bee3f8;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        
        /* TA Recommended Courses */
        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 30px;
        }
        
        .section-header h2 {
          font-size: 24px;
          color: #2d3748;
          font-weight: 600;
          margin-bottom: 8px;
        }
        
        .section-subtitle {
          color: #718096;
          font-size: 14px;
          max-width: 600px;
        }
        
        .courses-tabs {
          display: flex;
          gap: 8px;
          margin-bottom: 30px;
          border-bottom: 1px solid #e2e8f0;
          padding-bottom: 8px;
        }
        
        .tab-btn {
          padding: 10px 20px;
          background: none;
          border: none;
          border-bottom: 3px solid transparent;
          font-size: 14px;
          font-weight: 600;
          color: #718096;
          cursor: pointer;
        }
        
        .tab-btn.active {
          color: #4299e1;
          border-bottom-color: #4299e1;
        }
        
        .courses-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
          gap: 30px;
        }
        
        @media (max-width: 768px) {
          .courses-grid {
            grid-template-columns: 1fr;
          }
        }
        
        .course-card {
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          border: 1px solid #e2e8f0;
          border-top: 4px solid #4299e1;
        }
        
        .course-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
        }
        
        .course-title-section {
          flex: 1;
        }
        
        .course-title-section h3 {
          font-size: 18px;
          color: #2d3748;
          margin-bottom: 8px;
          font-weight: 600;
        }
        
        .status-badge {
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          display: inline-block;
        }
        
        .status-pending {
          background: #feebc8;
          color: #744210;
          border: 1px solid #fbd38d;
        }
        
        .status-in_progress {
          background: #bee3f8;
          color: #2c5282;
          border: 1px solid #90cdf4;
        }
        
        .status-completed {
          background: #c6f6d5;
          color: #22543d;
          border: 1px solid #9ae6b4;
        }
        
        .course-ta-info {
          text-align: right;
          font-size: 14px;
        }
        
        .ta-label {
          display: block;
          color: #718096;
          font-size: 12px;
        }
        
        .ta-name {
          font-weight: 600;
          color: #2d3748;
        }
        
        .ta-date {
          display: block;
          font-size: 12px;
          color: #a0aec0;
        }
        
        .course-description {
          margin-bottom: 20px;
        }
        
        .course-description h4 {
          font-size: 14px;
          color: #4a5568;
          margin-bottom: 8px;
          font-weight: 600;
        }
        
        .course-description p {
          color: #718096;
          font-size: 14px;
          line-height: 1.6;
        }
        
        .course-details {
          margin-bottom: 20px;
        }
        
        .detail-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
          font-size: 14px;
        }
        
        .detail-label {
          color: #4a5568;
          font-weight: 500;
        }
        
        .detail-value {
          color: #2d3748;
        }
        
        .course-link {
          color: #4299e1;
          text-decoration: none;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 4px;
        }
        
        .course-progress-section {
          margin-bottom: 20px;
        }
        
        .completion-info {
          padding: 16px;
          background: #f0fff4;
          border-radius: 8px;
          margin-bottom: 20px;
          border: 1px solid #c6f6d5;
        }
        
        .completion-details {
          display: flex;
          gap: 16px;
          margin-bottom: 12px;
          font-size: 14px;
        }
        
        .detail-item {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        
        .ta-feedback-box {
          padding: 12px;
          background: white;
          border-radius: 6px;
          border: 1px solid #e2e8f0;
        }
        
        .ta-feedback-box h5 {
          font-size: 14px;
          color: #4a5568;
          margin-bottom: 8px;
          font-weight: 600;
        }
        
        .course-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }
        
        .btn-start-course, .btn-continue-course, .btn-complete-course,
        .btn-view-certificate, .btn-view-screenshot, .btn-contact-ta {
          flex: 1;
          padding: 10px;
          border: none;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-width: 120px;
        }
        
        .btn-start-course {
          background: #e0e7ff;
          color: #3730a3;
          border: 1px solid #c7d2fe;
        }
        
        .btn-continue-course {
          background: #ebf8ff;
          color: #3182ce;
          border: 1px solid #bee3f8;
        }
        
        .btn-complete-course {
          background: #c6f6d5;
          color: #22543d;
          border: 1px solid #9ae6b4;
        }
        
        .btn-view-certificate {
          background: #fef3c7;
          color: #92400e;
          border: 1px solid #fde68a;
        }
        
        .btn-view-screenshot {
          background: #f3f4f6;
          color: #4a5568;
          border: 1px solid #e5e7eb;
        }
        
        .btn-contact-ta {
          background: #e0e7ff;
          color: #3730a3;
          border: 1px solid #c7d2fe;
        }
        
        /* Upskilling Requests */
        .request-form-card {
          background: white;
          border-radius: 12px;
          padding: 30px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          margin-bottom: 40px;
          border: 1px solid #e2e8f0;
        }
        
        .request-form-card h3 {
          font-size: 20px;
          color: #2d3748;
          margin-bottom: 30px;
          font-weight: 600;
          border-bottom: 1px solid #e2e8f0;
          padding-bottom: 16px;
        }
        
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 20px;
        }
        
        @media (max-width: 768px) {
          .form-row {
            grid-template-columns: 1fr;
          }
        }
        
        .form-group {
          margin-bottom: 20px;
        }
        
        .form-group label {
          display: block;
          font-size: 14px;
          color: #4a5568;
          margin-bottom: 8px;
          font-weight: 500;
        }
        
        .form-control {
          width: 100%;
          padding: 12px;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          font-size: 14px;
          color: #4a5568;
          background: white;
        }
        
        .form-control:focus {
          outline: none;
          border-color: #4299e1;
          box-shadow: 0 0 0 3px rgba(66, 153, 225, 0.1);
        }
        
        .form-actions {
          display: flex;
          gap: 12px;
          justify-content: flex-end;
          margin-top: 30px;
        }
        
        .requests-history {
          background: white;
          border-radius: 12px;
          padding: 30px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          border: 1px solid #e2e8f0;
        }
        
        .requests-history h3 {
          font-size: 20px;
          color: #2d3748;
          margin-bottom: 24px;
          font-weight: 600;
        }
        
        .requests-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .request-item {
          padding: 24px;
          background: #f7fafc;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
        }
        
        .request-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 16px;
        }
        
        .request-title-section {
          flex: 1;
        }
        
        .request-title-section h4 {
          font-size: 16px;
          color: #2d3748;
          margin-bottom: 8px;
          font-weight: 600;
        }
        
        .urgency-badge, .status-badge {
          display: inline-block;
          padding: 4px 8px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 600;
          margin-right: 8px;
        }
        
        .urgency-high {
          background: #fed7d7;
          color: #c53030;
          border: 1px solid #fc8181;
        }
        
        .urgency-medium {
          background: #feebc8;
          color: #744210;
          border: 1px solid #fbd38d;
        }
        
        .urgency-low {
          background: #c6f6d5;
          color: #22543d;
          border: 1px solid #9ae6b4;
        }
        
        .request-meta {
          text-align: right;
          font-size: 14px;
        }
        
        .request-type {
          display: block;
          color: #718096;
          margin-bottom: 4px;
        }
        
        .request-date {
          color: #a0aec0;
          font-size: 12px;
        }
        
        .request-content {
          margin-bottom: 20px;
        }
        
        .request-description, .request-justification {
          margin-bottom: 12px;
          font-size: 14px;
          color: #718096;
          line-height: 1.6;
        }
        
        .ta-response {
          padding: 16px;
          background: white;
          border-radius: 8px;
          margin-bottom: 20px;
          border: 1px solid #e2e8f0;
        }
        
        .response-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 12px;
          font-size: 14px;
        }
        
        .response-title {
          font-weight: 600;
          color: #2d3748;
        }
        
        .response-date {
          color: #a0aec0;
          font-size: 12px;
          margin-left: auto;
        }
        
        .response-text {
          color: #4a5568;
          font-size: 14px;
          line-height: 1.6;
        }
        
        .request-actions {
          display: flex;
          gap: 12px;
        }
        
        .btn-start-learning {
          padding: 10px 20px;
          background: #e0e7ff;
          color: #3730a3;
          border: 1px solid #c7d2fe;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        /* Certifications */
        .certifications-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 30px;
          margin-bottom: 40px;
        }
        
        .certification-card {
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          border: 1px solid #e2e8f0;
        }
        
        .cert-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
        }
        
        .cert-title-section {
          flex: 1;
        }
        
        .cert-title-section h3 {
          font-size: 18px;
          color: #2d3748;
          margin-bottom: 8px;
          font-weight: 600;
        }
        
        .verification-badge {
          font-size: 12px;
          color: #22543d;
          display: flex;
          align-items: center;
          gap: 4px;
          margin-top: 4px;
        }
        
        .cert-issuer {
          font-size: 14px;
          color: #718096;
          text-align: right;
        }
        
        .cert-details {
          margin-bottom: 20px;
        }
        
        .progress-container {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .progress-value {
          font-size: 14px;
          font-weight: 600;
          color: #2d3748;
          min-width: 40px;
        }
        
        .cert-actions {
          display: flex;
          gap: 12px;
        }
        
        .btn-view-cert, .btn-view-screenshot, .btn-submit-proof, .btn-track-progress {
          flex: 1;
          padding: 10px;
          border: none;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        
        .btn-view-cert {
          background: #ebf8ff;
          color: #3182ce;
          border: 1px solid #bee3f8;
        }
        
        .btn-submit-proof {
          background: #c6f6d5;
          color: #22543d;
          border: 1px solid #9ae6b4;
        }
        
        .btn-track-progress {
          background: #fef3c7;
          color: #92400e;
          border: 1px solid #fde68a;
        }
        
        .certification-instructions {
          background: white;
          border-radius: 12px;
          padding: 30px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          border: 1px solid #e2e8f0;
        }
        
        .certification-instructions h3 {
          font-size: 18px;
          color: #2d3748;
          margin-bottom: 20px;
          font-weight: 600;
        }
        
        .certification-instructions ol {
          padding-left: 20px;
          color: #4a5568;
          line-height: 1.8;
        }
        
        .certification-instructions li {
          margin-bottom: 12px;
        }
        
        /* Profile */
        .profile-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
          gap: 30px;
        }
        
        .profile-card {
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          border: 1px solid #e2e8f0;
        }
        
        .profile-card h3 {
          font-size: 18px;
          color: #2d3748;
          margin-bottom: 20px;
          font-weight: 600;
          border-bottom: 1px solid #e2e8f0;
          padding-bottom: 12px;
        }
        
        .info-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
        
        .info-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        
        .info-label {
          font-size: 12px;
          color: #718096;
          font-weight: 500;
        }
        
        .info-value {
          font-size: 14px;
          color: #2d3748;
          font-weight: 500;
        }
        
        .skills-chart {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .skill-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .skill-info {
          width: 100px;
        }
        
        .skill-name {
          font-size: 14px;
          color: #2d3748;
          font-weight: 500;
        }
        
        .skill-category {
          font-size: 12px;
          color: #718096;
        }
        
        .skill-progress {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .skill-score {
          width: 40px;
          text-align: right;
          font-size: 14px;
          font-weight: 600;
          color: #2d3748;
        }
        
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }
        
        .stat-card {
          text-align: center;
          padding: 20px;
          background: #f7fafc;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
        }
        
        .stat-card .stat-value {
          font-size: 24px;
          font-weight: 700;
          color: #2d3748;
          margin-bottom: 4px;
        }
        
        .stat-card .stat-label {
          font-size: 12px;
          color: #718096;
        }
        
        .ta-communication {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .ta-info h4 {
          font-size: 16px;
          color: #2d3748;
          margin-bottom: 12px;
          font-weight: 600;
        }
        
        .ta-info p {
          color: #718096;
          margin-bottom: 8px;
          font-size: 14px;
        }
        
        .communication-actions {
          display: flex;
          gap: 12px;
        }
        
        .btn-contact-ta, .btn-request-meeting {
          flex: 1;
          padding: 10px;
          border: none;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        
        .btn-request-meeting {
          background: #fef3c7;
          color: #92400e;
          border: 1px solid #fde68a;
        }
        
        /* Completion Modal */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
          padding: 20px;
        }
        
        .modal-content {
          background: white;
          border-radius: 12px;
          width: 90%;
          max-width: 600px;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
        }
        
        .modal-content.modal-sm {
          max-width: 500px;
        }
        
        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px;
          border-bottom: 1px solid #e2e8f0;
        }
        
        .modal-header h2 {
          font-size: 24px;
          color: #2d3748;
          font-weight: 600;
        }
        
        .modal-close {
          background: none;
          border: none;
          font-size: 28px;
          color: #a0aec0;
          cursor: pointer;
          line-height: 1;
        }
        
        .modal-body {
          padding: 24px;
        }
        
        .course-info {
          background: #f7fafc;
          padding: 16px;
          border-radius: 8px;
          margin-bottom: 24px;
          border: 1px solid #e2e8f0;
        }
        
        .course-info h4 {
          font-size: 18px;
          color: #2d3748;
          margin-bottom: 8px;
          font-weight: 600;
        }
        
        .upload-area {
          border: 2px dashed #e2e8f0;
          border-radius: 8px;
          padding: 40px 20px;
          text-align: center;
          cursor: pointer;
          transition: all 0.2s;
          margin-bottom: 16px;
        }
        
        .upload-area:hover {
          border-color: #4299e1;
          background: #f7fafc;
        }
        
        .upload-area svg {
          width: 48px;
          height: 48px;
          color: #a0aec0;
          margin-bottom: 12px;
        }
        
        .upload-text {
          color: #718096;
          font-size: 14px;
        }
        
        .upload-hint {
          font-size: 12px;
          color: #a0aec0;
          margin-top: 4px;
        }
        
        .file-input {
          display: none;
        }
        
        .file-preview {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px;
          background: #f0fff4;
          border-radius: 6px;
          border: 1px solid #c6f6d5;
          margin-bottom: 16px;
        }
        
        .file-name {
          font-size: 14px;
          color: #22543d;
          font-weight: 500;
        }
        
        .btn-remove {
          padding: 4px 8px;
          background: #fed7d7;
          color: #c53030;
          border: 1px solid #fc8181;
          border-radius: 4px;
          font-size: 12px;
          cursor: pointer;
        }
        
        .form-input, .form-textarea {
          width: 100%;
          padding: 12px;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          font-size: 14px;
          color: #4a5568;
          background: white;
        }
        
        .form-textarea {
          resize: vertical;
          min-height: 80px;
        }
        
        .important-note {
          padding: 16px;
          background: #fef3c7;
          border-radius: 8px;
          border: 1px solid #fde68a;
          color: #744210;
          font-size: 14px;
          margin-top: 24px;
        }
        
        .modal-actions {
          display: flex;
          gap: 12px;
          justify-content: flex-end;
          padding: 24px;
          border-top: 1px solid #e2e8f0;
        }
        
        @media (max-width: 768px) {
          .main-content {
            padding: 20px;
          }
          
          .section-header {
            flex-direction: column;
            gap: 16px;
          }
          
          .profile-grid, .courses-grid, .certifications-grid {
            grid-template-columns: 1fr;
          }
          
          .stats-grid {
            grid-template-columns: 1fr;
          }
          
          .course-actions, .cert-actions, .request-actions {
            flex-direction: column;
          }
          
          .communication-actions {
            flex-direction: column;
          }
          
          .modal-content {
            width: 95%;
          }
        }
      `}</style>

      <Sidebar 
        items={sidebarItems}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        userData={userData}
        onLogout={onLogout}
      />
      
      <div className="main-content">
        <div className="dashboard-header">
          <div className="header-title">
            <h1>Trainee Dashboard</h1>
            <div className="header-subtitle">
              Welcome, {traineeData.name} | {traineeData.currentRole} | TA: {traineeData.teamLead}
            </div>
          </div>
          <div className="header-actions">
            <button className="btn-primary">
              <Icons.Download /> Download Progress Report
            </button>
          </div>
        </div>
        
        {activeTab === 'progress' && renderProgressDashboard()}
        {activeTab === 'ta-courses' && renderTARecommendedCourses()}
        {activeTab === 'upskilling' && renderUpskillingRequests()}
        {activeTab === 'certifications' && renderCertifications()}
        {activeTab === 'profile' && renderProfile()}
        
        {showCompletionModal && renderCompletionModal()}
      </div>
    </div>
  );
}

export default DashboardTrainee;