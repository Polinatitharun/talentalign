import React, { useState } from 'react';
import Sidebar from './Sidebar';

function DashboardTeamLead({ userData, onLogout }) {
  const [activeTab, setActiveTab] = useState('trainees');
  const [selectedTrainee, setSelectedTrainee] = useState(null);
  const [showRecommendModal, setShowRecommendModal] = useState(false);
  const [recommendationType, setRecommendationType] = useState('course');
  const [upskillingRequests, setUpskillingRequests] = useState([
    {
      id: 1,
      traineeId: 1,
      traineeName: 'John Smith',
      type: 'course',
      title: 'Advanced Node.js Course',
      reason: 'Need to improve backend skills for full-stack projects',
      status: 'pending',
      date: '2024-01-20',
      urgency: 'high'
    },
    {
      id: 2,
      traineeId: 2,
      traineeName: 'Emma Davis',
      type: 'certification',
      title: 'AWS Cloud Practitioner',
      reason: 'Required for upcoming cloud migration project',
      status: 'pending',
      date: '2024-01-19',
      urgency: 'medium'
    }
  ]);

  const trainees = [
    { 
      id: 1, 
      name: 'John Smith', 
      email: 'john@example.com',
      skills: ['React', 'JavaScript', 'CSS', 'TypeScript'],
      proficiency: { 'React': 85, 'JavaScript': 90, 'CSS': 80, 'TypeScript': 75 },
      score: 85,
      status: 'ready',
      location: 'New York',
      trainingProgress: 75,
      certifications: ['Frontend Fundamentals', 'React Advanced'],
      lastEvaluation: '2024-01-15',
      strengths: ['Fast Learner', 'Good Communication', 'Problem Solving'],
      gaps: ['Backend Knowledge', 'Testing'],
      projects: 4,
      managerRecommendation: false,
      recommendedCourses: ['Node.js Mastery', 'Testing with Jest']
    },
    { 
      id: 2, 
      name: 'Emma Davis', 
      email: 'emma@example.com',
      skills: ['Python', 'Machine Learning', 'SQL', 'Pandas'],
      proficiency: { 'Python': 88, 'Machine Learning': 82, 'SQL': 90, 'Pandas': 85 },
      score: 88,
      status: 'training',
      location: 'Remote',
      trainingProgress: 60,
      certifications: ['Data Science Basics', 'SQL Mastery'],
      lastEvaluation: '2024-01-10',
      strengths: ['Analytical Thinking', 'Data Visualization', 'Research Skills'],
      gaps: ['Cloud Computing', 'Big Data Tools'],
      projects: 3,
      managerRecommendation: true,
      recommendedCourses: ['AWS Fundamentals', 'Big Data Analytics']
    },
    { 
      id: 3, 
      name: 'Mike Johnson', 
      email: 'mike@example.com',
      skills: ['Java', 'Spring Boot', 'Microservices', 'Docker'],
      proficiency: { 'Java': 92, 'Spring Boot': 88, 'Microservices': 80, 'Docker': 75 },
      score: 82,
      status: 'needs_review',
      location: 'Chicago',
      trainingProgress: 45,
      certifications: ['Java OOP', 'Spring Framework'],
      lastEvaluation: '2024-01-05',
      strengths: ['System Design', 'Performance Optimization', 'Team Leadership'],
      gaps: ['Cloud Deployment', 'CI/CD'],
      projects: 5,
      managerRecommendation: false,
      recommendedCourses: ['Kubernetes', 'AWS DevOps']
    }
  ];

  const courses = [
    { id: 1, title: 'Advanced React Patterns', category: 'Frontend', duration: '4 weeks', level: 'Advanced', cost: '$299', skills: ['React', 'Hooks', 'Performance'] },
    { id: 2, title: 'Full Stack Development', category: 'Full Stack', duration: '8 weeks', level: 'Intermediate', cost: '$499', skills: ['Node.js', 'React', 'MongoDB'] },
    { id: 3, title: 'AWS Certified Solutions Architect', category: 'Cloud', duration: '6 weeks', level: 'Advanced', cost: '$399', skills: ['AWS', 'Cloud Architecture', 'DevOps'] },
    { id: 4, title: 'Machine Learning Fundamentals', category: 'Data Science', duration: '5 weeks', level: 'Beginner', cost: '$349', skills: ['Python', 'ML', 'Statistics'] },
    { id: 5, title: 'Testing with Jest and React', category: 'Testing', duration: '3 weeks', level: 'Intermediate', cost: '$199', skills: ['Jest', 'React Testing', 'Unit Testing'] },
  ];

  const certifications = [
    { id: 1, title: 'AWS Certified Developer', provider: 'Amazon', duration: '3 months', cost: '$150', exam: 'Required' },
    { id: 2, title: 'Google Cloud Professional', provider: 'Google', duration: '4 months', cost: '$200', exam: 'Required' },
    { id: 3, title: 'React Professional Certification', provider: 'Meta', duration: '2 months', cost: '$100', exam: 'Optional' },
    { id: 4, title: 'Python Institute Certification', provider: 'Python Institute', duration: '3 months', cost: '$250', exam: 'Required' },
  ];

  const recommendationsMade = [
    { id: 1, traineeName: 'John Smith', type: 'course', title: 'Advanced Node.js', status: 'pending_manager', date: '2024-01-18' },
    { id: 2, traineeName: 'Emma Davis', type: 'certification', title: 'AWS Cloud Practitioner', status: 'approved', date: '2024-01-15' },
    { id: 3, traineeName: 'Mike Johnson', type: 'manager', title: 'Promotion to Senior Developer', status: 'under_review', date: '2024-01-12' },
  ];

  const handleRecommendToManager = (traineeId, type) => {
    const trainee = trainees.find(t => t.id === traineeId);
    if (trainee) {
      alert(`Recommended ${trainee.name} to Manager for ${type === 'course' ? 'course approval' : 'job role/promotion'}`);
      // In real app, this would make an API call
    }
  };

  const handleRecommendCourse = (traineeId, courseId) => {
    const trainee = trainees.find(t => t.id === traineeId);
    const course = courses.find(c => c.id === courseId);
    if (trainee && course) {
      alert(`Recommended "${course.title}" to ${trainee.name}`);
      // In real app, this would make an API call
    }
  };

  const handleUpskillingRequest = (requestId, action) => {
    const request = upskillingRequests.find(r => r.id === requestId);
    if (request) {
      if (action === 'approve') {
        alert(`Approved upskilling request from ${request.traineeName} for ${request.title}`);
        // Update request status
        setUpskillingRequests(prev => 
          prev.map(req => req.id === requestId ? { ...req, status: 'approved' } : req)
        );
      } else if (action === 'reject') {
        alert(`Rejected upskilling request from ${request.traineeName}`);
        setUpskillingRequests(prev => 
          prev.map(req => req.id === requestId ? { ...req, status: 'rejected' } : req)
        );
      }
    }
  };

  const renderTrainees = () => (
    <div className="trainees-section">
      <div className="section-header">
        <h2>My Trainees ({trainees.length})</h2>
        <div className="search-filter">
          <input type="text" placeholder="Search trainees..." className="search-input" />
          <select className="filter-select">
            <option>All Status</option>
            <option>Ready for Job</option>
            <option>In Training</option>
            <option>Needs Review</option>
          </select>
          <select className="filter-select">
            <option>Sort by Score</option>
            <option>Sort by Name</option>
            <option>Sort by Progress</option>
          </select>
        </div>
      </div>

      <div className="trainees-grid">
        {trainees.map(trainee => (
          <div key={trainee.id} className="trainee-profile-card">
            <div className="profile-header">
              <div className="avatar">{trainee.name.charAt(0)}</div>
              <div className="profile-info">
                <h3>{trainee.name}</h3>
                <p className="profile-email">{trainee.email}</p>
                <div className="profile-meta">
                  <span className="profile-location">{trainee.location}</span>
                  <span className="profile-projects">{trainee.projects} projects</span>
                </div>
              </div>
              <div className={`status-badge status-${trainee.status}`}>
                {trainee.status === 'ready' ? 'Job Ready' : 
                 trainee.status === 'training' ? 'In Training' : 'Needs Review'}
              </div>
            </div>

            <div className="profile-stats">
              <div className="stat">
                <div className="stat-label">Overall Score</div>
                <div className="stat-value">{trainee.score}/100</div>
              </div>
              <div className="stat">
                <div className="stat-label">Training Progress</div>
                <div className="stat-value">{trainee.trainingProgress}%</div>
              </div>
              <div className="stat">
                <div className="stat-label">Certifications</div>
                <div className="stat-value">{trainee.certifications.length}</div>
              </div>
              <div className="stat">
                <div className="stat-label">Manager Rec</div>
                <div className="stat-value">
                  {trainee.managerRecommendation ? '✅' : '❌'}
                </div>
              </div>
            </div>

            <div className="skills-section">
              <h4>Key Skills</h4>
              <div className="skills-list">
                {trainee.skills.slice(0, 3).map(skill => (
                  <div key={skill} className="skill-item">
                    <span className="skill-name">{skill}</span>
                    <div className="skill-progress">
                      <div 
                        className="progress-bar" 
                        style={{ width: `${trainee.proficiency[skill]}%` }}
                      ></div>
                    </div>
                    <span className="skill-score">{trainee.proficiency[skill]}%</span>
                  </div>
                ))}
                {trainee.skills.length > 3 && (
                  <div className="more-skills">+{trainee.skills.length - 3} more</div>
                )}
              </div>
            </div>

            <div className="profile-actions">
              <button 
                className="btn-view-profile"
                onClick={() => setSelectedTrainee(trainee)}
              >
                View Profile
              </button>
              <button 
                className="btn-recommend"
                onClick={() => {
                  setSelectedTrainee(trainee);
                  setShowRecommendModal(true);
                }}
              >
                Recommend
              </button>
              <button 
                className="btn-manager"
                onClick={() => handleRecommendToManager(trainee.id, 'manager')}
                title="Recommend to Manager"
              >
                📤
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderRecommendations = () => (
    <div className="recommendations-section">
      <div className="section-header">
        <h2>AI Recommendations</h2>
        <div className="recommendation-filters">
          <select className="filter-select">
            <option>All Categories</option>
            <option>Courses</option>
            <option>Certifications</option>
            <option>Job Roles</option>
          </select>
          <select className="filter-select">
            <option>All Trainees</option>
            {trainees.map(t => (
              <option key={t.id}>{t.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="recommendations-grid">
        <div className="recommendation-card">
          <div className="recommendation-header">
            <div className="rec-type">Course</div>
            <div className="rec-confidence">92% Match</div>
          </div>
          <div className="recommendation-content">
            <h3>Advanced TypeScript Mastery</h3>
            <p className="rec-trainee">Recommended for: <strong>John Smith</strong></p>
            <p className="rec-description">Improve TypeScript proficiency from 75% to 90% for better full-stack development</p>
            <div className="rec-details">
              <div className="detail">
                <span className="detail-label">Duration:</span>
                <span className="detail-value">3 weeks</span>
              </div>
              <div className="detail">
                <span className="detail-label">Expected Impact:</span>
                <span className="detail-value">+15% score</span>
              </div>
              <div className="detail">
                <span className="detail-label">Skills Covered:</span>
                <span className="detail-value">Advanced Types, Generics</span>
              </div>
            </div>
            <div className="rec-actions">
              <button className="btn-approve">Approve for Submission</button>
              <button className="btn-customize">Customize</button>
              <button className="btn-view">View Details</button>
            </div>
          </div>
        </div>

        <div className="recommendation-card">
          <div className="recommendation-header">
            <div className="rec-type">Job Role</div>
            <div className="rec-confidence">88% Match</div>
          </div>
          <div className="recommendation-content">
            <h3>Frontend Developer - New York</h3>
            <p className="rec-trainee">Recommended for: <strong>Emma Davis</strong></p>
            <p className="rec-description">Matches 6/8 required skills, needs 2 additional certifications</p>
            <div className="rec-details">
              <div className="detail">
                <span className="detail-label">Missing Skills:</span>
                <span className="detail-value">AWS, GraphQL</span>
              </div>
              <div className="detail">
                <span className="detail-label">Location Match:</span>
                <span className="detail-value">Perfect</span>
              </div>
              <div className="detail">
                <span className="detail-label">Salary Range:</span>
                <span className="detail-value">$85k - $100k</span>
              </div>
            </div>
            <div className="rec-actions">
              <button className="btn-approve">Recommend for Role</button>
              <button className="btn-view">View Details</button>
            </div>
          </div>
        </div>

        <div className="recommendation-card">
          <div className="recommendation-header">
            <div className="rec-type">Certification</div>
            <div className="rec-confidence">85% Match</div>
          </div>
          <div className="recommendation-content">
            <h3>AWS Solutions Architect</h3>
            <p className="rec-trainee">Recommended for: <strong>Mike Johnson</strong></p>
            <p className="rec-description">Required for upcoming cloud migration project at client site</p>
            <div className="rec-details">
              <div className="detail">
                <span className="detail-label">Provider:</span>
                <span className="detail-value">Amazon</span>
              </div>
              <div className="detail">
                <span className="detail-label">Duration:</span>
                <span className="detail-value">6 weeks</span>
              </div>
              <div className="detail">
                <span className="detail-label">Cost:</span>
                <span className="detail-value">$399</span>
              </div>
            </div>
            <div className="rec-actions">
              <button className="btn-approve">Approve Certification</button>
              <button className="btn-view">View Details</button>
            </div>
          </div>
        </div>
      </div>

      <div className="my-recommendations">
        <h3>My Recommendations ({recommendationsMade.length})</h3>
        <div className="recommendations-table">
          <table>
            <thead>
              <tr>
                <th>Trainee</th>
                <th>Type</th>
                <th>Title</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {recommendationsMade.map(rec => (
                <tr key={rec.id}>
                  <td>{rec.traineeName}</td>
                  <td>
                    <span className={`type-badge type-${rec.type}`}>
                      {rec.type}
                    </span>
                  </td>
                  <td>{rec.title}</td>
                  <td>
                    <span className={`status-badge status-${rec.status}`}>
                      {rec.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td>{rec.date}</td>
                  <td>
                    <button className="btn-small">View</button>
                    <button className="btn-small">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderUpskillingRequests = () => (
    <div className="upskilling-requests">
      <div className="section-header">
        <h2>Upskilling Requests ({upskillingRequests.length})</h2>
        <div className="request-filters">
          <select className="filter-select">
            <option>All Status</option>
            <option>Pending</option>
            <option>Approved</option>
            <option>Rejected</option>
          </select>
          <select className="filter-select">
            <option>All Types</option>
            <option>Course</option>
            <option>Certification</option>
            <option>Workshop</option>
          </select>
        </div>
      </div>

      <div className="requests-list">
        {upskillingRequests.map(request => (
          <div key={request.id} className="request-card">
            <div className="request-header">
              <div className="request-trainee">
                <div className="avatar-small">{request.traineeName.charAt(0)}</div>
                <div>
                  <h4>{request.traineeName}</h4>
                  <p className="request-date">{request.date}</p>
                </div>
              </div>
              <div className="request-urgency">
                <span className={`urgency-badge urgency-${request.urgency}`}>
                  {request.urgency} priority
                </span>
              </div>
            </div>

            <div className="request-content">
              <h3>
                {request.type === 'course' ? '📚' : '🏅'} 
                {request.title}
              </h3>
              <p className="request-reason">{request.reason}</p>
              
              <div className="request-details">
                <div className="detail">
                  <span className="detail-label">Type:</span>
                  <span className="detail-value">{request.type}</span>
                </div>
                <div className="detail">
                  <span className="detail-label">Trainee Status:</span>
                  <span className="detail-value">
                    {trainees.find(t => t.id === request.traineeId)?.status || 'Unknown'}
                  </span>
                </div>
              </div>
            </div>

            <div className="request-actions">
              <button 
                className="btn-approve"
                onClick={() => handleUpskillingRequest(request.id, 'approve')}
                disabled={request.status !== 'pending'}
              >
                {request.status === 'pending' ? 'Approve' : 'Approved'}
              </button>
              <button 
                className="btn-reject"
                onClick={() => handleUpskillingRequest(request.id, 'reject')}
                disabled={request.status !== 'pending'}
              >
                {request.status === 'pending' ? 'Reject' : 'Rejected'}
              </button>
              <button 
                className="btn-view"
                onClick={() => {
                  const trainee = trainees.find(t => t.id === request.traineeId);
                  if (trainee) setSelectedTrainee(trainee);
                }}
              >
                View Trainee Profile
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="request-stats">
        <div className="stat-card">
          <div className="stat-value">{upskillingRequests.filter(r => r.status === 'pending').length}</div>
          <div className="stat-label">Pending Requests</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{upskillingRequests.filter(r => r.status === 'approved').length}</div>
          <div className="stat-label">Approved This Month</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">24</div>
          <div className="stat-label">Total Requests This Quarter</div>
        </div>
      </div>
    </div>
  );

  const renderCourses = () => (
    <div className="courses-section">
      <div className="section-header">
        <h2>Available Courses & Certifications</h2>
        <div className="course-filters">
          <input type="text" placeholder="Search courses..." className="search-input" />
          <select className="filter-select">
            <option>All Categories</option>
            <option>Frontend</option>
            <option>Backend</option>
            <option>Cloud</option>
            <option>Data Science</option>
          </select>
          <select className="filter-select">
            <option>All Levels</option>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </div>
      </div>

      <div className="tabs">
        <button 
          className={`tab-btn ${recommendationType === 'course' ? 'active' : ''}`}
          onClick={() => setRecommendationType('course')}
        >
          Courses
        </button>
        <button 
          className={`tab-btn ${recommendationType === 'certification' ? 'active' : ''}`}
          onClick={() => setRecommendationType('certification')}
        >
          Certifications
        </button>
      </div>

      {recommendationType === 'course' ? (
        <div className="courses-grid">
          {courses.map(course => (
            <div key={course.id} className="course-card">
              <div className="course-header">
                <h3>{course.title}</h3>
                <span className="course-category">{course.category}</span>
              </div>
              <div className="course-meta">
                <span className="course-duration">⏱️ {course.duration}</span>
                <span className="course-level">📊 {course.level}</span>
                <span className="course-cost">💰 {course.cost}</span>
              </div>
              <p className="course-description">
                Comprehensive course covering advanced concepts and practical applications
              </p>
              <div className="course-skills">
                <span className="skills-label">Skills:</span>
                <div className="skills-tags">
                  {course.skills.map((skill, idx) => (
                    <span key={idx} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
              <div className="course-footer">
                <select 
                  className="trainee-select"
                  defaultValue=""
                  onChange={(e) => {
                    if (e.target.value) {
                      handleRecommendCourse(parseInt(e.target.value), course.id);
                      e.target.value = '';
                    }
                  }}
                >
                  <option value="">Select trainee...</option>
                  {trainees.map(trainee => (
                    <option key={trainee.id} value={trainee.id}>
                      {trainee.name}
                    </option>
                  ))}
                </select>
                <button 
                  className="btn-recommend-course"
                  onClick={() => setShowRecommendModal(true)}
                >
                  Custom Recommendation
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="certifications-grid">
          {certifications.map(cert => (
            <div key={cert.id} className="cert-card">
              <div className="cert-header">
                <h3>{cert.title}</h3>
                <span className="cert-provider">{cert.provider}</span>
              </div>
              <div className="cert-meta">
                <span className="cert-duration">⏱️ {cert.duration}</span>
                <span className="cert-exam">📝 {cert.exam}</span>
                <span className="cert-cost">💰 {cert.cost}</span>
              </div>
              <div className="cert-footer">
                <select 
                  className="trainee-select"
                  defaultValue=""
                  onChange={(e) => {
                    if (e.target.value) {
                      const trainee = trainees.find(t => t.id === parseInt(e.target.value));
                      if (trainee) {
                        alert(`Recommended "${cert.title}" certification to ${trainee.name}`);
                        e.target.value = '';
                      }
                    }
                  }}
                >
                  <option value="">Select trainee...</option>
                  {trainees.map(trainee => (
                    <option key={trainee.id} value={trainee.id}>
                      {trainee.name}
                    </option>
                  ))}
                </select>
                <button className="btn-view-cert">View Details</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderTraineeModal = () => {
    if (!selectedTrainee) return null;

    return (
      <div className="modal-overlay" onClick={() => setSelectedTrainee(null)}>
        <div className="modal-content" onClick={e => e.stopPropagation()}>
          <div className="modal-header">
            <div className="trainee-header">
              <div className="avatar-large">{selectedTrainee.name.charAt(0)}</div>
              <div>
                <h2>{selectedTrainee.name}</h2>
                <p>{selectedTrainee.email} • {selectedTrainee.location}</p>
                <div className="modal-status">
                  <span className={`status-badge status-${selectedTrainee.status}`}>
                    {selectedTrainee.status === 'ready' ? 'Job Ready' : 
                     selectedTrainee.status === 'training' ? 'In Training' : 'Needs Review'}
                  </span>
                  <span className="projects-count">{selectedTrainee.projects} Projects</span>
                </div>
              </div>
            </div>
            <button className="modal-close" onClick={() => setSelectedTrainee(null)}>×</button>
          </div>
          
          <div className="modal-body">
            <div className="modal-grid">
              <div className="modal-section">
                <h3>Skills & Proficiencies</h3>
                {Object.entries(selectedTrainee.proficiency).map(([skill, score]) => (
                  <div key={skill} className="skill-row">
                    <span className="skill-name">{skill}</span>
                    <div className="skill-progress">
                      <div className="progress-bar" style={{ width: `${score}%` }}></div>
                    </div>
                    <span className="skill-score">{score}%</span>
                  </div>
                ))}
              </div>

              <div className="modal-section">
                <h3>Profile Details</h3>
                <div className="profile-details">
                  <div className="detail-item">
                    <span className="detail-label">Overall Score:</span>
                    <span className="detail-value">{selectedTrainee.score}/100</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Training Progress:</span>
                    <span className="detail-value">{selectedTrainee.trainingProgress}%</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Last Evaluation:</span>
                    <span className="detail-value">{selectedTrainee.lastEvaluation}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Manager Recommended:</span>
                    <span className="detail-value">
                      {selectedTrainee.managerRecommendation ? '✅ Yes' : '❌ No'}
                    </span>
                  </div>
                </div>

                <h3>Certifications</h3>
                <div className="certifications-list">
                  {selectedTrainee.certifications.map((cert, idx) => (
                    <span key={idx} className="cert-tag">{cert}</span>
                  ))}
                </div>

                <h3>Recommended Courses</h3>
                <div className="courses-list">
                  {selectedTrainee.recommendedCourses.map((course, idx) => (
                    <div key={idx} className="course-tag">
                      {course}
                      <button className="btn-recommend-small">Recommend</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="modal-section">
              <h3>Strengths & Skill Gaps</h3>
              <div className="strengths-gaps-grid">
                <div className="strengths-box">
                  <h4>Strengths</h4>
                  <div className="strengths-list">
                    {selectedTrainee.strengths.map(strength => (
                      <div key={strength} className="strength-item">✅ {strength}</div>
                    ))}
                  </div>
                </div>
                <div className="gaps-box">
                  <h4>Skill Gaps</h4>
                  <div className="gaps-list">
                    {selectedTrainee.gaps.map(gap => (
                      <div key={gap} className="gap-item">⚠️ {gap}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="modal-actions">
            <button 
              className="btn-primary"
              onClick={() => {
                setShowRecommendModal(true);
              }}
            >
              Recommend Course/Certification
            </button>
            <button 
              className="btn-secondary"
              onClick={() => handleRecommendToManager(selectedTrainee.id, 'manager')}
            >
              Recommend to Manager
            </button>
            <button className="btn-secondary">
              View Detailed Report
            </button>
            <button className="btn-secondary">
              Schedule Evaluation
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderRecommendModal = () => {
    if (!showRecommendModal) return null;

    return (
      <div className="modal-overlay" onClick={() => setShowRecommendModal(false)}>
        <div className="modal-content modal-sm" onClick={e => e.stopPropagation()}>
          <div className="modal-header">
            <h2>Recommend to {selectedTrainee?.name || 'Trainee'}</h2>
            <button className="modal-close" onClick={() => setShowRecommendModal(false)}>×</button>
          </div>
          
          <div className="modal-body">
            <div className="form-group">
              <label>Recommendation Type</label>
              <select className="form-select">
                <option>Course</option>
                <option>Certification</option>
                <option>Workshop</option>
                <option>Job Role</option>
              </select>
            </div>

            <div className="form-group">
              <label>Select Course/Certification</label>
              <select className="form-select">
                <option>Choose an option...</option>
                {courses.map(course => (
                  <option key={course.id}>{course.title}</option>
                ))}
                {certifications.map(cert => (
                  <option key={cert.id}>{cert.title}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Reason for Recommendation</label>
              <textarea 
                className="form-textarea" 
                placeholder="Explain why you're recommending this..."
                rows="4"
              ></textarea>
            </div>

            <div className="form-group">
              <label>Priority Level</label>
              <div className="priority-buttons">
                <button className="priority-btn low">Low</button>
                <button className="priority-btn medium active">Medium</button>
                <button className="priority-btn high">High</button>
              </div>
            </div>
          </div>
          
          <div className="modal-actions">
            <button 
              className="btn-primary"
              onClick={() => {
                alert('Recommendation submitted!');
                setShowRecommendModal(false);
              }}
            >
              Submit Recommendation
            </button>
            <button 
              className="btn-secondary"
              onClick={() => setShowRecommendModal(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  };

  const sidebarItems = [
    { id: 'trainees', label: 'My Trainees', icon: '👥' },
    { id: 'recommendations', label: 'AI Recommendations', icon: '🤖' },
    { id: 'upskilling', label: 'Upskilling Requests', icon: '💬', badge: upskillingRequests.filter(r => r.status === 'pending').length },
    { id: 'courses', label: 'Course Library', icon: '📚' },
    { id: 'reports', label: 'Reports', icon: '📊' },
  ];

  return (
    <div className="dashboard">
      <style>{`
        .dashboard {
          display: flex;
          min-height: 100vh;
          background: #f5f7fa;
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
          border-bottom: 1px solid #e5e7eb;
        }
        
        .header-title h1 {
          font-size: 28px;
          color: #111827;
          margin-bottom: 8px;
        }
        
        .header-subtitle {
          color: #6b7280;
          font-size: 14px;
        }
        
        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }
        
        .section-header h2 {
          font-size: 24px;
          color: #111827;
          font-weight: 600;
        }
        
        .search-filter, .recommendation-filters, .request-filters, .course-filters {
          display: flex;
          gap: 12px;
          align-items: center;
        }
        
        .search-input {
          padding: 10px 16px;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          font-size: 14px;
          min-width: 250px;
        }
        
        .filter-select {
          padding: 10px 16px;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          font-size: 14px;
          background: white;
          color: #374151;
        }
        
        /* Trainees Grid */
        .trainees-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
          gap: 24px;
        }
        
        .trainee-profile-card {
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .profile-header {
          display: flex;
          align-items: center;
          margin-bottom: 24px;
          gap: 16px;
        }
        
        .avatar {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 24px;
          font-weight: 600;
        }
        
        .avatar-small {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 18px;
          font-weight: 600;
        }
        
        .avatar-large {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 32px;
          font-weight: 600;
        }
        
        .profile-info {
          flex: 1;
        }
        
        .profile-info h3 {
          font-size: 18px;
          color: #111827;
          margin-bottom: 4px;
          font-weight: 600;
        }
        
        .profile-email {
          color: #6b7280;
          font-size: 14px;
          margin-bottom: 4px;
        }
        
        .profile-meta {
          display: flex;
          gap: 16px;
          font-size: 14px;
        }
        
        .profile-location, .profile-projects {
          color: #374151;
          font-weight: 500;
        }
        
        .status-badge {
          padding: 6px 16px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }
        
        .status-ready {
          background: #d1fae5;
          color: #065f46;
        }
        
        .status-training {
          background: #fef3c7;
          color: #92400e;
        }
        
        .status-needs_review {
          background: #fee2e2;
          color: #991b1b;
        }
        
        .status-pending_manager {
          background: #dbeafe;
          color: #1e40af;
        }
        
        .status-approved {
          background: #d1fae5;
          color: #065f46;
        }
        
        .status-under_review {
          background: #fef3c7;
          color: #92400e;
        }
        
        .profile-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          margin-bottom: 24px;
          padding: 20px;
          background: #f9fafb;
          border-radius: 8px;
        }
        
        .stat {
          text-align: center;
        }
        
        .stat-label {
          font-size: 12px;
          color: #6b7280;
          margin-bottom: 8px;
          font-weight: 500;
        }
        
        .stat-value {
          font-size: 24px;
          font-weight: 700;
          color: #111827;
        }
        
        .skills-section h4 {
          font-size: 16px;
          color: #374151;
          margin-bottom: 16px;
          font-weight: 600;
        }
        
        .skills-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .skill-item {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .skill-name {
          width: 120px;
          font-size: 14px;
          color: #374151;
          font-weight: 500;
        }
        
        .skill-progress {
          flex: 1;
          height: 8px;
          background: #e5e7eb;
          border-radius: 4px;
          overflow: hidden;
        }
        
        .skill-progress .progress-bar {
          height: 100%;
          background: linear-gradient(90deg, #667eea, #764ba2);
          border-radius: 4px;
        }
        
        .skill-score {
          width: 50px;
          text-align: right;
          font-size: 14px;
          font-weight: 600;
          color: #111827;
        }
        
        .more-skills {
          font-size: 12px;
          color: #6b7280;
          text-align: center;
          padding: 8px;
          background: #f9fafb;
          border-radius: 6px;
        }
        
        .profile-actions {
          display: flex;
          gap: 8px;
          margin-top: 24px;
          padding-top: 20px;
          border-top: 1px solid #e5e7eb;
        }
        
        .btn-view-profile, .btn-recommend, .btn-manager {
          padding: 12px;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
        }
        
        .btn-view-profile {
          flex: 2;
          background: #dbeafe;
          color: #1e40af;
        }
        
        .btn-recommend {
          flex: 2;
          background: #a7f3d0;
          color: #065f46;
        }
        
        .btn-manager {
          flex: 1;
          background: #f3f4f6;
          color: #374151;
          font-size: 18px;
        }
        
        /* Recommendations Grid */
        .recommendations-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
          gap: 24px;
          margin-bottom: 30px;
        }
        
        .recommendation-card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .recommendation-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 24px;
          background: #f8fafc;
          border-bottom: 1px solid #e5e7eb;
        }
        
        .rec-type {
          padding: 6px 12px;
          background: #e0e7ff;
          color: #3730a3;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }
        
        .rec-confidence {
          font-size: 14px;
          font-weight: 600;
          color: #10b981;
        }
        
        .recommendation-content {
          padding: 24px;
        }
        
        .recommendation-content h3 {
          font-size: 18px;
          color: #111827;
          margin-bottom: 8px;
          font-weight: 600;
        }
        
        .rec-trainee {
          font-size: 14px;
          color: #6b7280;
          margin-bottom: 12px;
        }
        
        .rec-description {
          color: #6b7280;
          margin-bottom: 20px;
          line-height: 1.6;
        }
        
        .rec-details {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 16px;
          margin-bottom: 20px;
        }
        
        .detail {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        
        .detail-label {
          font-size: 12px;
          color: #6b7280;
          font-weight: 500;
        }
        
        .detail-value {
          font-size: 14px;
          color: #111827;
          font-weight: 500;
        }
        
        .rec-actions {
          display: flex;
          gap: 12px;
        }
        
        .btn-approve, .btn-customize, .btn-view {
          padding: 12px;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
        }
        
        .btn-approve {
          flex: 1;
          background: #10b981;
          color: white;
          border: none;
        }
        
        .btn-customize {
          background: #f3f4f6;
          color: #374151;
          border: 1px solid #d1d5db;
        }
        
        .btn-view {
          background: white;
          color: #374151;
          border: 1px solid #d1d5db;
        }
        
        /* My Recommendations */
        .my-recommendations {
          background: white;
          border-radius: 12px;
          padding: 24px;
          margin-top: 30px;
        }
        
        .my-recommendations h3 {
          font-size: 18px;
          color: #111827;
          margin-bottom: 20px;
          font-weight: 600;
        }
        
        .recommendations-table {
          overflow-x: auto;
        }
        
        .recommendations-table table {
          width: 100%;
          border-collapse: collapse;
        }
        
        .recommendations-table th {
          padding: 16px;
          text-align: left;
          background: #f9fafb;
          color: #374151;
          font-weight: 600;
          border-bottom: 1px solid #e5e7eb;
        }
        
        .recommendations-table td {
          padding: 16px;
          border-bottom: 1px solid #e5e7eb;
        }
        
        .type-badge {
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 600;
        }
        
        .type-course {
          background: #dbeafe;
          color: #1e40af;
        }
        
        .type-certification {
          background: #a7f3d0;
          color: #065f46;
        }
        
        .type-manager {
          background: #fde68a;
          color: #92400e;
        }
        
        .btn-small {
          padding: 6px 12px;
          margin-right: 8px;
          background: white;
          color: #374151;
          border: 1px solid #d1d5db;
          border-radius: 4px;
          font-size: 12px;
          cursor: pointer;
        }
        
        /* Upskilling Requests */
        .requests-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
          margin-bottom: 30px;
        }
        
        .request-card {
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .request-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }
        
        .request-trainee {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .request-trainee h4 {
          font-size: 16px;
          color: #111827;
          margin-bottom: 4px;
        }
        
        .request-date {
          font-size: 12px;
          color: #6b7280;
        }
        
        .urgency-badge {
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }
        
        .urgency-high {
          background: #fee2e2;
          color: #991b1b;
        }
        
        .urgency-medium {
          background: #fef3c7;
          color: #92400e;
        }
        
        .request-content h3 {
          font-size: 18px;
          color: #111827;
          margin-bottom: 12px;
          font-weight: 600;
        }
        
        .request-reason {
          color: #6b7280;
          margin-bottom: 20px;
          line-height: 1.6;
        }
        
        .request-details {
          display: flex;
          gap: 24px;
          margin-bottom: 20px;
        }
        
        .request-actions {
          display: flex;
          gap: 12px;
        }
        
        .request-actions .btn-approve,
        .request-actions .btn-reject,
        .request-actions .btn-view {
          flex: 1;
          padding: 12px;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
        }
        
        .request-actions .btn-approve:disabled,
        .request-actions .btn-reject:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        .request-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
        }
        
        .request-stats .stat-card {
          background: white;
          padding: 20px;
          border-radius: 12px;
          text-align: center;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .request-stats .stat-value {
          font-size: 32px;
          font-weight: 700;
          color: #111827;
          margin-bottom: 8px;
        }
        
        .request-stats .stat-label {
          font-size: 14px;
          color: #6b7280;
        }
        
        /* Courses & Certifications */
        .tabs {
          display: flex;
          gap: 8px;
          margin-bottom: 24px;
          border-bottom: 1px solid #e5e7eb;
          padding-bottom: 8px;
        }
        
        .tab-btn {
          padding: 12px 24px;
          background: none;
          border: none;
          border-bottom: 3px solid transparent;
          font-size: 14px;
          font-weight: 600;
          color: #6b7280;
          cursor: pointer;
        }
        
        .tab-btn.active {
          color: #667eea;
          border-bottom-color: #667eea;
        }
        
        .courses-grid, .certifications-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 24px;
        }
        
        .course-card, .cert-card {
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .course-header, .cert-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 16px;
        }
        
        .course-header h3, .cert-header h3 {
          font-size: 18px;
          color: #111827;
          margin: 0;
          font-weight: 600;
        }
        
        .course-category, .cert-provider {
          padding: 4px 12px;
          background: #f3f4f6;
          color: #374151;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 500;
        }
        
        .course-meta, .cert-meta {
          display: flex;
          gap: 16px;
          margin-bottom: 16px;
          font-size: 14px;
          color: #6b7280;
        }
        
        .course-description {
          color: #6b7280;
          margin-bottom: 20px;
          line-height: 1.6;
        }
        
        .course-skills {
          margin-bottom: 20px;
        }
        
        .skills-label {
          display: block;
          font-size: 12px;
          color: #6b7280;
          margin-bottom: 8px;
          font-weight: 500;
        }
        
        .skills-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        
        .skill-tag {
          padding: 4px 12px;
          background: #dbeafe;
          color: #1e40af;
          border-radius: 16px;
          font-size: 12px;
          font-weight: 500;
        }
        
        .course-footer, .cert-footer {
          display: flex;
          gap: 12px;
        }
        
        .trainee-select {
          flex: 1;
          padding: 10px 16px;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          font-size: 14px;
          background: white;
          color: #374151;
        }
        
        .btn-recommend-course, .btn-view-cert {
          padding: 12px 24px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
        }
        
        /* Modal */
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
          max-width: 800px;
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
          border-bottom: 1px solid #e5e7eb;
        }
        
        .modal-header h2 {
          font-size: 24px;
          color: #111827;
          font-weight: 600;
        }
        
        .modal-close {
          background: none;
          border: none;
          font-size: 28px;
          color: #6b7280;
          cursor: pointer;
          line-height: 1;
        }
        
        .modal-body {
          padding: 24px;
        }
        
        .modal-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          margin-bottom: 30px;
        }
        
        .modal-section h3 {
          font-size: 18px;
          color: #111827;
          margin-bottom: 16px;
          font-weight: 600;
        }
        
        .skill-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
        }
        
        .profile-details {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 24px;
        }
        
        .detail-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 0;
          border-bottom: 1px solid #f3f4f6;
        }
        
        .detail-label {
          font-size: 14px;
          color: #6b7280;
        }
        
        .detail-value {
          font-size: 14px;
          color: #111827;
          font-weight: 500;
        }
        
        .certifications-list, .courses-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 24px;
        }
        
        .cert-tag {
          padding: 6px 12px;
          background: #d1fae5;
          color: #065f46;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 500;
        }
        
        .course-tag {
          padding: 8px 12px;
          background: #f3f4f6;
          color: #374151;
          border-radius: 6px;
          font-size: 14px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .btn-recommend-small {
          padding: 4px 8px;
          background: #a7f3d0;
          color: #065f46;
          border: none;
          border-radius: 4px;
          font-size: 11px;
          cursor: pointer;
        }
        
        .strengths-gaps-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }
        
        .strengths-box, .gaps-box {
          background: #f9fafb;
          padding: 20px;
          border-radius: 8px;
        }
        
        .strengths-box h4, .gaps-box h4 {
          font-size: 16px;
          color: #111827;
          margin-bottom: 16px;
          font-weight: 600;
        }
        
        .strengths-list, .gaps-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        
        .strength-item, .gap-item {
          padding: 8px;
          background: white;
          border-radius: 6px;
          font-size: 14px;
        }
        
        .strength-item {
          border-left: 4px solid #10b981;
        }
        
        .gap-item {
          border-left: 4px solid #f59e0b;
        }
        
        .modal-actions {
          display: flex;
          gap: 12px;
          justify-content: center;
          padding-top: 24px;
          border-top: 1px solid #e5e7eb;
        }
        
        .btn-primary, .btn-secondary {
          padding: 12px 24px;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
        }
        
        .btn-primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
        }
        
        .btn-secondary {
          background: white;
          color: #374151;
          border: 1px solid #d1d5db;
        }
        
        /* Recommendation Modal Form */
        .form-group {
          margin-bottom: 20px;
        }
        
        .form-group label {
          display: block;
          font-size: 14px;
          color: #374151;
          margin-bottom: 8px;
          font-weight: 500;
        }
        
        .form-select, .form-textarea {
          width: 100%;
          padding: 12px;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          font-size: 14px;
        }
        
        .form-textarea {
          resize: vertical;
        }
        
        .priority-buttons {
          display: flex;
          gap: 8px;
        }
        
        .priority-btn {
          flex: 1;
          padding: 12px;
          background: #f3f4f6;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          color: #6b7280;
          cursor: pointer;
        }
        
        .priority-btn.active {
          background: #667eea;
          color: white;
          border-color: #667eea;
        }
        
        .priority-btn.low.active {
          background: #10b981;
          border-color: #10b981;
        }
        
        .priority-btn.high.active {
          background: #ef4444;
          border-color: #ef4444;
        }
        
        .modal-status {
          display: flex;
          gap: 12px;
          margin-top: 8px;
        }
        
        .projects-count {
          padding: 4px 12px;
          background: #f3f4f6;
          color: #374151;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 500;
        }
        
        .trainee-header {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        
        @media (max-width: 1024px) {
          .trainees-grid,
          .recommendations-grid,
          .modal-grid,
          .courses-grid,
          .certifications-grid,
          .strengths-gaps-grid {
            grid-template-columns: 1fr;
          }
          
          .profile-stats {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .request-details {
            flex-direction: column;
            gap: 12px;
          }
        }
        
        @media (max-width: 768px) {
          .main-content {
            padding: 20px;
          }
          
          .section-header {
            flex-direction: column;
            gap: 16px;
            align-items: stretch;
          }
          
          .search-filter,
          .recommendation-filters,
          .request-filters,
          .course-filters {
            flex-direction: column;
          }
          
          .search-input {
            min-width: auto;
          }
          
          .profile-stats {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          
          .profile-actions,
          .rec-actions,
          .request-actions,
          .modal-actions,
          .course-footer,
          .cert-footer {
            flex-direction: column;
          }
          
          .modal-content {
            width: 95%;
          }
          
          .request-stats {
            grid-template-columns: 1fr;
          }
          
          .tabs {
            flex-direction: column;
          }
          
          .tab-btn {
            text-align: center;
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
            <h1>Team Lead Dashboard</h1>
            <div className="header-subtitle">
              Welcome, {userData?.name || 'Team Lead'} | Trainee Management & Recommendations
            </div>
          </div>
          <div className="header-actions">
            <button className="btn-primary">
              + New Recommendation
            </button>
          </div>
        </div>
        
        {activeTab === 'trainees' && renderTrainees()}
        {activeTab === 'recommendations' && renderRecommendations()}
        {activeTab === 'upskilling' && renderUpskillingRequests()}
        {activeTab === 'courses' && renderCourses()}
        {activeTab === 'reports' && (
          <div className="reports-section">
            <h2>Reports</h2>
            <p>Generate detailed reports for your trainees and recommendations.</p>
          </div>
        )}
        
        {selectedTrainee && renderTraineeModal()}
        {showRecommendModal && renderRecommendModal()}
      </div>
    </div>
  );
}

export default DashboardTeamLead;