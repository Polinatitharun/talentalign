import React, { useState } from 'react';
import Sidebar from './Sidebar';

function DashboardTrainee({ userData, onLogout }) {
  const [activeTab, setActiveTab] = useState('progress');
  const [newRequest, setNewRequest] = useState({
    type: 'course',
    title: '',
    description: '',
    justification: '',
    urgency: 'medium'
  });
  const [requests, setRequests] = useState([]);

  // Comprehensive trainee data
  const traineeData = {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    location: 'New York, NY',
    department: 'Technology',
    currentRole: 'Software Engineering Trainee',
    overallScore: 85,
    readiness: 'Job Ready',
    
    // Personal Information
    personalInfo: {
      dateOfBirth: '1995-08-15',
      gender: 'Male',
      nationality: 'American',
      maritalStatus: 'Single'
    },
    
    // Education
    education: [
      {
        degree: 'Bachelor of Science in Computer Science',
        university: 'New York University',
        graduationYear: 2020,
        gpa: 3.8,
        honors: 'Cum Laude'
      },
      {
        degree: 'High School Diploma',
        school: 'Brooklyn Technical High School',
        graduationYear: 2016
      }
    ],
    
    // Work Experience
    experience: [
      {
        company: 'Tech Solutions Inc.',
        role: 'Junior Developer',
        duration: '2021-2023',
        responsibilities: [
          'Developed and maintained web applications using React.js',
          'Collaborated with design team to implement UI/UX designs',
          'Participated in code reviews and team meetings'
        ]
      },
      {
        company: 'Digital Innovations',
        role: 'Web Development Intern',
        duration: '2020-2021',
        responsibilities: [
          'Assisted in building responsive websites',
          'Learned modern web development practices',
          'Contributed to team projects'
        ]
      }
    ],
    
    // Skills Analysis
    skills: [
      { name: 'React', score: 88, category: 'Frontend', isStrength: true },
      { name: 'JavaScript', score: 92, category: 'Frontend', isStrength: true },
      { name: 'HTML/CSS', score: 85, category: 'Frontend', isStrength: true },
      { name: 'TypeScript', score: 75, category: 'Frontend', isStrength: false },
      { name: 'Node.js', score: 70, category: 'Backend', isStrength: false },
      { name: 'Python', score: 65, category: 'Backend', isStrength: false },
      { name: 'SQL', score: 78, category: 'Database', isStrength: true },
      { name: 'Git', score: 82, category: 'Tools', isStrength: true },
      { name: 'Docker', score: 60, category: 'DevOps', isStrength: false },
      { name: 'AWS', score: 55, category: 'Cloud', isStrength: false }
    ],
    
    // Strengths & Weaknesses
    strengths: [
      'Strong problem-solving abilities',
      'Excellent team collaboration',
      'Fast learner and adaptable',
      'Good communication skills',
      'Attention to detail'
    ],
    
    weaknesses: [
      'Limited backend development experience',
      'Need more practice with cloud services',
      'Could improve system design knowledge'
    ],
    
    // Certifications
    certifications: [
      { 
        id: 1,
        name: 'Frontend Development Specialization', 
        issuer: 'Coursera', 
        date: '2023-11-15', 
        status: 'completed',
        certificateId: 'CERT-001',
        credentialUrl: 'https://coursera.org/certificate/frontend',
        skillsCovered: ['React', 'JavaScript', 'CSS', 'HTML5']
      },
      { 
        id: 2,
        name: 'React Advanced Concepts', 
        issuer: 'React Academy', 
        date: '2024-01-20', 
        status: 'in-progress',
        progress: 60,
        expectedCompletion: '2024-03-20',
        skillsCovered: ['React Hooks', 'Context API', 'Performance Optimization']
      },
      { 
        id: 3,
        name: 'AWS Cloud Practitioner', 
        issuer: 'Amazon', 
        date: '2024-02-01', 
        status: 'pending',
        startDate: '2024-03-01',
        duration: '2 months',
        skillsCovered: ['AWS Fundamentals', 'Cloud Computing']
      },
      { 
        id: 4,
        name: 'JavaScript Algorithms and Data Structures', 
        issuer: 'freeCodeCamp', 
        date: '2023-09-10', 
        status: 'completed',
        certificateId: 'CERT-002',
        credentialUrl: 'https://freecodecamp.org/certificate/js-algorithms',
        skillsCovered: ['JavaScript', 'Algorithms', 'Data Structures']
      }
    ],
    
    // Current Courses
    currentCourses: [
      {
        id: 1,
        title: 'Advanced TypeScript Mastery',
        provider: 'Udemy',
        progress: 45,
        startDate: '2024-01-15',
        endDate: '2024-03-15',
        instructor: 'John Smith',
        weeklyHours: 10,
        lastAccessed: '2 days ago'
      },
      {
        id: 2,
        title: 'System Design for Developers',
        provider: 'Educative',
        progress: 30,
        startDate: '2024-02-01',
        endDate: '2024-04-01',
        instructor: 'Sarah Johnson',
        weeklyHours: 8,
        lastAccessed: '1 day ago'
      }
    ],
    
    // Completed Courses
    completedCourses: [
      {
        id: 3,
        title: 'Modern React with Redux',
        provider: 'Udemy',
        completionDate: '2023-12-20',
        finalScore: 95,
        certificateUrl: 'https://udemy.com/certificate/react-redux',
        skillsLearned: ['React', 'Redux', 'State Management']
      },
      {
        id: 4,
        title: 'Web Development Bootcamp',
        provider: 'Coursera',
        completionDate: '2023-10-15',
        finalScore: 92,
        certificateUrl: 'https://coursera.org/certificate/web-dev',
        skillsLearned: ['HTML', 'CSS', 'JavaScript', 'Node.js']
      }
    ],
    
    // Recommended Courses (AI-generated)
    recommendedCourses: [
      {
        id: 5,
        title: 'AWS Certification Prep - Solutions Architect',
        provider: 'AWS Training',
        duration: '6 weeks',
        priority: 'High',
        matchScore: 92,
        description: 'Comprehensive course to prepare for AWS Solutions Architect certification. Covers all major AWS services, architecture patterns, and best practices.',
        skillsCovered: ['AWS', 'Cloud Architecture', 'Infrastructure', 'Security'],
        estimatedImpact: '+25% job match for cloud roles',
        cost: '$299',
        externalUrl: 'https://aws.training/certification',
        recommendedBy: 'AI Matching Engine',
        reason: 'To address your cloud computing skill gap and increase employability for DevOps roles'
      },
      {
        id: 6,
        title: 'Advanced Docker and Kubernetes',
        provider: 'Pluralsight',
        duration: '4 weeks',
        priority: 'Medium',
        matchScore: 85,
        description: 'Master containerization and orchestration with Docker and Kubernetes. Learn to deploy, scale, and manage containerized applications.',
        skillsCovered: ['Docker', 'Kubernetes', 'Containerization', 'CI/CD'],
        estimatedImpact: '+20% match for DevOps positions',
        cost: '$199',
        externalUrl: 'https://pluralsight.com/docker-kubernetes',
        recommendedBy: 'AI Matching Engine',
        reason: 'Improve your DevOps skills which are in high demand'
      },
      {
        id: 7,
        title: 'Full Stack Development with Node.js',
        provider: 'Codecademy',
        duration: '8 weeks',
        priority: 'Medium',
        matchScore: 78,
        description: 'Complete full stack development course covering Node.js, Express, MongoDB, and React.',
        skillsCovered: ['Node.js', 'Express', 'MongoDB', 'API Development'],
        estimatedImpact: '+15% overall job readiness',
        cost: '$149',
        externalUrl: 'https://codecademy.com/full-stack',
        recommendedBy: 'Team Lead Recommendation',
        reason: 'To strengthen your backend development capabilities'
      }
    ],
    
    // Job Recommendations
    recommendedJobs: [
      { 
        id: 1,
        title: 'Frontend Developer', 
        company: 'Tech Corp', 
        location: 'New York', 
        match: 92, 
        salary: '$85k - $100k',
        jobType: 'Full-time',
        postedDate: '2024-02-15',
        description: 'Looking for a React developer with strong JavaScript skills to join our frontend team.',
        requiredSkills: ['React', 'JavaScript', 'TypeScript', 'CSS'],
        companyRating: 4.5,
        applicationStatus: 'Not Applied'
      },
      { 
        id: 2,
        title: 'React Developer', 
        company: 'Startup Inc', 
        location: 'Remote', 
        match: 88, 
        salary: '$90k - $110k',
        jobType: 'Remote',
        postedDate: '2024-02-10',
        description: 'Remote position for React developer with experience in modern frontend frameworks.',
        requiredSkills: ['React', 'Redux', 'JavaScript', 'HTML/CSS'],
        companyRating: 4.2,
        applicationStatus: 'Not Applied'
      },
      { 
        id: 3,
        title: 'UI Engineer', 
        company: 'Design Studio', 
        location: 'Boston', 
        match: 85, 
        salary: '$80k - $95k',
        jobType: 'Hybrid',
        postedDate: '2024-02-12',
        description: 'Join our design-focused engineering team to build beautiful user interfaces.',
        requiredSkills: ['React', 'CSS', 'UI/UX', 'Figma'],
        companyRating: 4.7,
        applicationStatus: 'Not Applied'
      }
    ],
    
    // Resume Information
    resume: {
      fileName: 'John_Doe_Resume.pdf',
      uploadDate: '2024-01-10',
      fileSize: '2.4 MB',
      downloadUrl: '#',
      lastUpdated: '2024-01-10'
    },
    
    // Team Lead Information
    teamLead: {
      name: 'Sarah Johnson',
      email: 'sarah.j@example.com',
      phone: '+1 (555) 987-6543',
      department: 'Technology',
      nextMeeting: '2024-02-20'
    },
    
    // Performance Metrics
    performance: {
      attendance: 98,
      assignmentCompletion: 95,
      participation: 90,
      peerReview: 4.2
    },
    
    // Goals
    goals: [
      {
        id: 1,
        title: 'Complete AWS Certification',
        description: 'Obtain AWS Cloud Practitioner certification',
        deadline: '2024-04-30',
        progress: 40,
        status: 'in-progress'
      },
      {
        id: 2,
        title: 'Improve Backend Skills',
        description: 'Reach 80% proficiency in Node.js and Python',
        deadline: '2024-06-30',
        progress: 60,
        status: 'in-progress'
      },
      {
        id: 3,
        title: 'Get Job Offer',
        description: 'Secure full-time position as Frontend Developer',
        deadline: '2024-08-31',
        progress: 30,
        status: 'pending'
      }
    ]
  };

  // Handle new course request
  const handleRequestSubmit = (e) => {
    e.preventDefault();
    const newRequestObj = {
      id: requests.length + 1,
      ...newRequest,
      date: new Date().toISOString().split('T')[0],
      status: 'pending',
      traineeName: traineeData.name
    };
    setRequests([newRequestObj, ...requests]);
    setNewRequest({
      type: 'course',
      title: '',
      description: '',
      justification: '',
      urgency: 'medium'
    });
    alert('Request submitted successfully! Your Team Lead will review it.');
  };

  // Handle job application
  const handleApplyJob = (jobId) => {
    alert(`Application submitted for Job ID: ${jobId}`);
    // In real app, this would update the job application status
  };

  // Handle course enrollment
  const handleEnrollCourse = (courseId) => {
    alert(`Enrolled in Course ID: ${courseId}`);
    // In real app, this would add the course to current courses
  };

  const renderProgressDashboard = () => {
    // Calculate statistics
    const totalSkills = traineeData.skills.length;
    const strongSkills = traineeData.skills.filter(s => s.isStrength).length;
    const avgSkillScore = Math.round(traineeData.skills.reduce((sum, skill) => sum + skill.score, 0) / totalSkills);
    
    return (
      <div className="progress-section">
        <div className="overview-card">
          <div className="overview-header">
            <div className="welcome-message">
              <h2>Welcome back, {traineeData.name}!</h2>
              <p>{traineeData.currentRole} | {traineeData.department} Department</p>
            </div>
            <div className="readiness-badge">
              <span className="badge-text">{traineeData.readiness}</span>
              <div className="badge-score">{traineeData.overallScore}/100</div>
            </div>
          </div>

          <div className="progress-stats">
            <div className="progress-stat">
              <div className="stat-icon">📚</div>
              <div className="stat-content">
                <h3>Active Courses</h3>
                <div className="stat-value">{traineeData.currentCourses.length}</div>
                <div className="stat-desc">In Progress</div>
              </div>
            </div>
            <div className="progress-stat">
              <div className="stat-icon">✅</div>
              <div className="stat-content">
                <h3>Certifications</h3>
                <div className="stat-value">{traineeData.certifications.filter(c => c.status === 'completed').length}</div>
                <div className="stat-desc">Completed</div>
              </div>
            </div>
            <div className="progress-stat">
              <div className="stat-icon">🎯</div>
              <div className="stat-content">
                <h3>Job Matches</h3>
                <div className="stat-value">{traineeData.recommendedJobs.length}</div>
                <div className="stat-desc">Available</div>
              </div>
            </div>
            <div className="progress-stat">
              <div className="stat-icon">📈</div>
              <div className="stat-content">
                <h3>Skill Growth</h3>
                <div className="stat-value">+{Math.floor(Math.random() * 20) + 10}%</div>
                <div className="stat-desc">Last 30 days</div>
              </div>
            </div>
          </div>
        </div>

        <div className="content-grid">
          <div className="content-card">
            <h3>Skill Analysis</h3>
            <div className="skills-summary">
              <div className="skill-metrics">
                <div className="metric">
                  <span className="metric-label">Total Skills:</span>
                  <span className="metric-value">{totalSkills}</span>
                </div>
                <div className="metric">
                  <span className="metric-label">Strong Areas:</span>
                  <span className="metric-value">{strongSkills}</span>
                </div>
                <div className="metric">
                  <span className="metric-label">Avg Score:</span>
                  <span className="metric-value">{avgSkillScore}%</span>
                </div>
              </div>
              
              <div className="skill-categories">
                {['Frontend', 'Backend', 'Database', 'Tools', 'DevOps', 'Cloud'].map(category => {
                  const categorySkills = traineeData.skills.filter(s => s.category === category);
                  const avgScore = categorySkills.length > 0 
                    ? Math.round(categorySkills.reduce((sum, s) => sum + s.score, 0) / categorySkills.length)
                    : 0;
                  
                  return (
                    <div key={category} className="category-item">
                      <span className="category-name">{category}</span>
                      <div className="category-bar">
                        <div className="bar-fill" style={{ width: `${avgScore}%` }}></div>
                      </div>
                      <span className="category-score">{avgScore}%</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="content-card">
            <h3>Upcoming Deadlines</h3>
            <div className="deadlines-list">
              {traineeData.currentCourses.map(course => (
                <div key={course.id} className="deadline-item">
                  <div className="deadline-title">{course.title}</div>
                  <div className="deadline-details">
                    <span className="deadline-date">Due: {course.endDate}</span>
                    <span className="deadline-progress">{course.progress}% complete</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${course.progress}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="goals-section">
          <h3>My Goals</h3>
          <div className="goals-grid">
            {traineeData.goals.map(goal => (
              <div key={goal.id} className="goal-card">
                <div className="goal-header">
                  <h4>{goal.title}</h4>
                  <span className={`goal-status status-${goal.status}`}>
                    {goal.status}
                  </span>
                </div>
                <p className="goal-description">{goal.description}</p>
                <div className="goal-progress">
                  <div className="progress-info">
                    <span className="progress-label">Progress:</span>
                    <span className="progress-value">{goal.progress}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${goal.progress}%` }}></div>
                  </div>
                  <div className="goal-deadline">
                    Deadline: {goal.deadline}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderRecommendedCourses = () => (
    <div className="courses-section">
      <div className="section-header">
        <h2>Recommended Learning Path</h2>
        <p className="section-subtitle">AI-powered course recommendations based on your skill gaps and career goals</p>
      </div>

      <div className="courses-grid">
        {traineeData.recommendedCourses.map(course => (
          <div key={course.id} className="course-card">
            <div className="course-header">
              <div className="course-title-section">
                <h3>{course.title}</h3>
                <span className={`priority-badge priority-${course.priority.toLowerCase()}`}>
                  {course.priority} Priority
                </span>
              </div>
              <div className="course-match-score">
                <span className="match-value">{course.matchScore}%</span>
                <span className="match-label">Match</span>
              </div>
            </div>
            
            <div className="course-provider">
              <span className="provider-label">Provider:</span>
              <span className="provider-name">{course.provider}</span>
            </div>
            
            <p className="course-description">{course.description}</p>
            
            <div className="course-details">
              <div className="detail-row">
                <span className="detail-label">Duration:</span>
                <span className="detail-value">{course.duration}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Estimated Impact:</span>
                <span className="detail-value">{course.estimatedImpact}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Cost:</span>
                <span className="detail-value">{course.cost}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Recommended By:</span>
                <span className="detail-value">{course.recommendedBy}</span>
              </div>
            </div>
            
            <div className="course-skills">
              <h4>Skills Covered:</h4>
              <div className="skills-tags">
                {course.skillsCovered.map(skill => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
            
            <div className="course-reason">
              <h4>Why this course?</h4>
              <p>{course.reason}</p>
            </div>
            
            <div className="course-actions">
              <button 
                className="btn-enroll"
                onClick={() => handleEnrollCourse(course.id)}
              >
                Enroll Now
              </button>
              <button 
                className="btn-preview"
                onClick={() => window.open(course.externalUrl, '_blank')}
              >
                View Details
              </button>
              <button className="btn-save">
                Save for Later
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderCertifications = () => (
    <div className="certifications-section">
      <div className="section-header">
        <h2>My Certifications</h2>
        <div className="certification-filters">
          <button className="filter-btn active">All</button>
          <button className="filter-btn">Completed</button>
          <button className="filter-btn">In Progress</button>
          <button className="filter-btn">Pending</button>
        </div>
      </div>

      <div className="certifications-grid">
        {traineeData.certifications.map(cert => (
          <div key={cert.id} className="certification-card">
            <div className="cert-header">
              <div className="cert-title-section">
                <h3>{cert.name}</h3>
                <span className={`status-badge status-${cert.status}`}>
                  {cert.status === 'completed' ? 'Completed' : 
                   cert.status === 'in-progress' ? 'In Progress' : 'Pending'}
                </span>
              </div>
              <div className="cert-issuer">{cert.issuer}</div>
            </div>
            
            <div className="cert-details">
              <div className="detail-row">
                <span className="detail-label">Date:</span>
                <span className="detail-value">{cert.date}</span>
              </div>
              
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
            </div>
            
            <div className="cert-skills">
              <h4>Skills Validated:</h4>
              <div className="skills-tags">
                {cert.skillsCovered.map(skill => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
            
            <div className="cert-actions">
              {cert.status === 'completed' && cert.credentialUrl && (
                <button 
                  className="btn-view-cert"
                  onClick={() => window.open(cert.credentialUrl, '_blank')}
                >
                  View Certificate
                </button>
              )}
              
              {cert.status === 'in-progress' && (
                <button className="btn-continue">
                  Continue Learning
                </button>
              )}
              
              {cert.status === 'pending' && (
                <button className="btn-start">
                  Start Preparation
                </button>
              )}
              
              <button className="btn-share">
                Share
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderRequests = () => (
    <div className="requests-section">
      <div className="section-header">
        <h2>Upskilling Requests</h2>
        <p className="section-subtitle">Request new courses, certifications, or skill development opportunities</p>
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
                <option value="course">New Course</option>
                <option value="certification">Certification</option>
                <option value="workshop">Workshop/Training</option>
                <option value="tool">Software/Tool Access</option>
                <option value="other">Other</option>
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
                <option value="critical">Critical</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Title/Name of Request *</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g., Advanced Docker Course, AWS Certification, etc."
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
              placeholder="Describe what you want to learn or achieve..."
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
              placeholder="Explain why this is important for your role/career development..."
              value={newRequest.justification}
              onChange={(e) => setNewRequest({...newRequest, justification: e.target.value})}
              required
            ></textarea>
          </div>

          <div className="form-actions">
            <button type="reset" className="btn-secondary" onClick={() => setNewRequest({
              type: 'course',
              title: '',
              description: '',
              justification: '',
              urgency: 'medium'
            })}>
              Clear Form
            </button>
            <button type="submit" className="btn-primary">
              Submit Request
            </button>
          </div>
        </form>
      </div>

      {requests.length > 0 && (
        <div className="request-history">
          <h3>Request History</h3>
          <div className="requests-list">
            {requests.map(request => (
              <div key={request.id} className="request-item">
                <div className="request-header">
                  <div className="request-title-section">
                    <h4>{request.title}</h4>
                    <span className={`urgency-badge urgency-${request.urgency}`}>
                      {request.urgency}
                    </span>
                  </div>
                  <div className="request-meta">
                    <span className="request-type">{request.type}</span>
                    <span className="request-date">{request.date}</span>
                  </div>
                </div>
                
                <div className="request-content">
                  <p><strong>Description:</strong> {request.description}</p>
                  <p><strong>Justification:</strong> {request.justification}</p>
                </div>
                
                <div className="request-footer">
                  <span className={`status-badge status-${request.status}`}>
                    {request.status}
                  </span>
                  <div className="request-actions">
                    <button className="btn-view">View Details</button>
                    <button className="btn-edit">Edit</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderProfile = () => (
    <div className="profile-section">
      <div className="section-header">
        <h2>My Profile</h2>
        <button className="btn-primary">
          Edit Profile
        </button>
      </div>

      <div className="profile-grid">
        {/* Personal Information */}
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
              <span className="info-label">Phone:</span>
              <span className="info-value">{traineeData.phone}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Location:</span>
              <span className="info-value">{traineeData.location}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Department:</span>
              <span className="info-value">{traineeData.department}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Current Role:</span>
              <span className="info-value">{traineeData.currentRole}</span>
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="profile-card">
          <h3>Education</h3>
          {traineeData.education.map((edu, index) => (
            <div key={index} className="education-item">
              <h4>{edu.degree}</h4>
              <div className="education-details">
                <span className="institution">{edu.university || edu.school}</span>
                <span className="graduation-year">{edu.graduationYear}</span>
                {edu.gpa && <span className="gpa">GPA: {edu.gpa}</span>}
                {edu.honors && <span className="honors">{edu.honors}</span>}
              </div>
            </div>
          ))}
        </div>

        {/* Experience */}
        <div className="profile-card">
          <h3>Work Experience</h3>
          {traineeData.experience.map((exp, index) => (
            <div key={index} className="experience-item">
              <div className="experience-header">
                <h4>{exp.role}</h4>
                <span className="company">{exp.company}</span>
                <span className="duration">{exp.duration}</span>
              </div>
              <ul className="responsibilities">
                {exp.responsibilities.map((resp, i) => (
                  <li key={i}>{resp}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Resume */}
        <div className="profile-card">
          <h3>Resume</h3>
          <div className="resume-info">
            <div className="resume-details">
              <div className="detail-row">
                <span className="detail-label">File Name:</span>
                <span className="detail-value">{traineeData.resume.fileName}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Uploaded:</span>
                <span className="detail-value">{traineeData.resume.uploadDate}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">File Size:</span>
                <span className="detail-value">{traineeData.resume.fileSize}</span>
              </div>
            </div>
            <div className="resume-actions">
              <button className="btn-download">Download Resume</button>
              <button className="btn-upload">Upload New</button>
              <button className="btn-preview">Preview</button>
            </div>
          </div>
        </div>

        {/* Team Lead Info */}
        <div className="profile-card">
          <h3>Team Lead Information</h3>
          <div className="team-lead-info">
            <div className="team-lead-details">
              <div className="detail-row">
                <span className="detail-label">Name:</span>
                <span className="detail-value">{traineeData.teamLead.name}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Email:</span>
                <span className="detail-value">{traineeData.teamLead.email}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Phone:</span>
                <span className="detail-value">{traineeData.teamLead.phone}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Department:</span>
                <span className="detail-value">{traineeData.teamLead.department}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Next Meeting:</span>
                <span className="detail-value">{traineeData.teamLead.nextMeeting}</span>
              </div>
            </div>
            <div className="team-lead-actions">
              <button className="btn-contact">Send Message</button>
              <button className="btn-schedule">Schedule Meeting</button>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="profile-card">
          <h3>Performance Metrics</h3>
          <div className="performance-metrics">
            {Object.entries(traineeData.performance).map(([key, value]) => (
              <div key={key} className="metric-item">
                <span className="metric-label">
                  {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}:
                </span>
                <div className="metric-value">
                  {typeof value === 'number' ? `${value}%` : value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderSkillsAnalysis = () => (
    <div className="skills-section">
      <div className="section-header">
        <h2>Skills Analysis</h2>
        <div className="skill-filters">
          <button className="filter-btn active">All Skills</button>
          <button className="filter-btn">Strengths</button>
          <button className="filter-btn">Areas to Improve</button>
          <button className="filter-btn">By Category</button>
        </div>
      </div>

      <div className="skills-summary-card">
        <div className="summary-header">
          <h3>Skill Overview</h3>
          <div className="summary-stats">
            <div className="stat">
              <span className="stat-label">Total Skills:</span>
              <span className="stat-value">{traineeData.skills.length}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Strengths:</span>
              <span className="stat-value">{traineeData.skills.filter(s => s.isStrength).length}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Avg Score:</span>
              <span className="stat-value">
                {Math.round(traineeData.skills.reduce((sum, s) => sum + s.score, 0) / traineeData.skills.length)}%
              </span>
            </div>
          </div>
        </div>

        <div className="skills-grid">
          {traineeData.skills.map(skill => (
            <div key={skill.name} className="skill-card">
              <div className="skill-header">
                <h4>{skill.name}</h4>
                <span className={`strength-indicator ${skill.isStrength ? 'strength' : 'weakness'}`}>
                  {skill.isStrength ? 'Strength' : 'Needs Improvement'}
                </span>
              </div>
              <div className="skill-category">{skill.category}</div>
              <div className="skill-score">
                <span className="score-value">{skill.score}%</span>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${skill.score}%` }}></div>
                </div>
              </div>
              <div className="skill-actions">
                <button className="btn-improve">Improve</button>
                <button className="btn-certify">Get Certified</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="strengths-weaknesses">
        <div className="strengths-card">
          <h3>Strengths</h3>
          <ul className="strengths-list">
            {traineeData.strengths.map((strength, index) => (
              <li key={index}>{strength}</li>
            ))}
          </ul>
        </div>
        
        <div className="weaknesses-card">
          <h3>Areas for Improvement</h3>
          <ul className="weaknesses-list">
            {traineeData.weaknesses.map((weakness, index) => (
              <li key={index}>{weakness}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );

  const sidebarItems = [
    { id: 'progress', label: 'Progress Dashboard', icon: '📊' },
    { id: 'skills', label: 'Skills Analysis', icon: '🎯' },
    { id: 'courses', label: 'Recommended Courses', icon: '📚' },
    { id: 'certifications', label: 'Certifications', icon: '✅' },
    { id: 'requests', label: 'Request Upskilling', icon: '➕' },
    { id: 'profile', label: 'My Profile', icon: '👤' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'progress':
        return renderProgressDashboard();
      case 'skills':
        return renderSkillsAnalysis();
      case 'courses':
        return renderRecommendedCourses();
      case 'certifications':
        return renderCertifications();
      case 'requests':
        return renderRequests();
      case 'profile':
        return renderProfile();
      default:
        return renderProgressDashboard();
    }
  };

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
        
        .btn-primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 12px 24px;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
        }
        
        .btn-secondary {
          background: white;
          color: #374151;
          padding: 12px 24px;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
        }
        
        /* Progress Dashboard Styles */
        .overview-card {
          background: white;
          border-radius: 12px;
          padding: 30px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          margin-bottom: 30px;
        }
        
        .overview-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }
        
        .welcome-message h2 {
          font-size: 24px;
          color: #111827;
          margin-bottom: 4px;
          font-weight: 600;
        }
        
        .welcome-message p {
          color: #6b7280;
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
          background: #f9fafb;
          border-radius: 8px;
        }
        
        .stat-icon {
          font-size: 24px;
          width: 50px;
          height: 50px;
          background: white;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
        }
        
        .stat-content h3 {
          font-size: 14px;
          color: #6b7280;
          margin-bottom: 4px;
          font-weight: 500;
        }
        
        .stat-value {
          font-size: 20px;
          font-weight: 700;
          color: #111827;
          margin-bottom: 2px;
        }
        
        .stat-desc {
          font-size: 12px;
          color: #9ca3af;
        }
        
        .content-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          margin-bottom: 30px;
        }
        
        .content-card {
          background: white;
          padding: 24px;
          border-radius: 12px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .content-card h3 {
          font-size: 18px;
          color: #111827;
          margin-bottom: 20px;
          font-weight: 600;
        }
        
        .skills-summary {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .skill-metrics {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }
        
        .metric {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 16px;
          background: #f9fafb;
          border-radius: 8px;
        }
        
        .metric-label {
          font-size: 12px;
          color: #6b7280;
          margin-bottom: 4px;
        }
        
        .metric-value {
          font-size: 20px;
          font-weight: 700;
          color: #111827;
        }
        
        .skill-categories {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .category-item {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .category-name {
          width: 100px;
          font-size: 14px;
          color: #374151;
          font-weight: 500;
        }
        
        .category-bar {
          flex: 1;
          height: 8px;
          background: #e5e7eb;
          border-radius: 4px;
          overflow: hidden;
        }
        
        .bar-fill {
          height: 100%;
          background: linear-gradient(90deg, #667eea, #764ba2);
          border-radius: 4px;
        }
        
        .category-score {
          width: 50px;
          text-align: right;
          font-size: 14px;
          font-weight: 600;
          color: #111827;
        }
        
        .deadlines-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        
        .deadline-item {
          padding: 16px;
          background: #f9fafb;
          border-radius: 8px;
        }
        
        .deadline-title {
          font-weight: 600;
          color: #111827;
          margin-bottom: 8px;
        }
        
        .deadline-details {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          color: #6b7280;
          margin-bottom: 12px;
        }
        
        .progress-bar {
          height: 6px;
          background: #e5e7eb;
          border-radius: 3px;
          overflow: hidden;
        }
        
        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #10b981, #34d399);
          border-radius: 3px;
        }
        
        .goals-section {
          background: white;
          border-radius: 12px;
          padding: 30px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .goals-section h3 {
          font-size: 20px;
          color: #111827;
          margin-bottom: 24px;
          font-weight: 600;
        }
        
        .goals-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 24px;
        }
        
        .goal-card {
          padding: 20px;
          background: #f9fafb;
          border-radius: 8px;
          border-left: 4px solid #667eea;
        }
        
        .goal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }
        
        .goal-header h4 {
          font-size: 16px;
          color: #111827;
          font-weight: 600;
        }
        
        .goal-status {
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }
        
        .status-in-progress {
          background: #fef3c7;
          color: #92400e;
        }
        
        .status-pending {
          background: #e5e7eb;
          color: #6b7280;
        }
        
        .goal-description {
          color: #6b7280;
          margin-bottom: 16px;
          font-size: 14px;
        }
        
        .goal-progress {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        
        .progress-info {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          color: #6b7280;
        }
        
        .progress-value {
          font-weight: 600;
          color: #111827;
        }
        
        .goal-deadline {
          font-size: 12px;
          color: #6b7280;
        }
        
        /* Recommended Courses Styles */
        .courses-section {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }
        
        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }
        
        .section-header h2 {
          font-size: 24px;
          color: #111827;
          font-weight: 600;
        }
        
        .section-subtitle {
          color: #6b7280;
          margin-top: 8px;
          font-size: 14px;
        }
        
        .courses-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
          gap: 24px;
        }
        
        .course-card {
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          border-top: 4px solid #667eea;
        }
        
        .course-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 16px;
        }
        
        .course-title-section {
          flex: 1;
        }
        
        .course-title-section h3 {
          font-size: 18px;
          color: #111827;
          margin-bottom: 8px;
          font-weight: 600;
        }
        
        .priority-badge {
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }
        
        .priority-high {
          background: #fee2e2;
          color: #991b1b;
        }
        
        .priority-medium {
          background: #fef3c7;
          color: #92400e;
        }
        
        .priority-low {
          background: #d1fae5;
          color: #065f46;
        }
        
        .course-match-score {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 8px 12px;
          background: #d1fae5;
          border-radius: 8px;
          color: #065f46;
        }
        
        .match-value {
          font-size: 18px;
          font-weight: 700;
        }
        
        .match-label {
          font-size: 12px;
        }
        
        .course-provider {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 16px;
        }
        
        .provider-label {
          font-size: 12px;
          color: #6b7280;
        }
        
        .provider-name {
          font-size: 14px;
          font-weight: 600;
          color: #111827;
        }
        
        .course-description {
          color: #6b7280;
          margin-bottom: 20px;
          line-height: 1.6;
        }
        
        .course-details {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 20px;
        }
        
        .detail-row {
          display: flex;
          justify-content: space-between;
        }
        
        .detail-label {
          font-size: 12px;
          color: #6b7280;
        }
        
        .detail-value {
          font-size: 14px;
          color: #111827;
          font-weight: 500;
        }
        
        .course-skills h4 {
          font-size: 14px;
          color: #374151;
          margin-bottom: 8px;
          font-weight: 600;
        }
        
        .skills-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 20px;
        }
        
        .skill-tag {
          padding: 4px 12px;
          background: #e0e7ff;
          color: #3730a3;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 500;
        }
        
        .course-reason h4 {
          font-size: 14px;
          color: #374151;
          margin-bottom: 8px;
          font-weight: 600;
        }
        
        .course-actions {
          display: flex;
          gap: 12px;
          margin-top: 24px;
        }
        
        .btn-enroll {
          flex: 1;
          padding: 12px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
        }
        
        .btn-preview, .btn-save {
          padding: 12px 16px;
          background: white;
          color: #374151;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
        }
        
        /* Certifications Styles */
        .certifications-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 24px;
        }
        
        .certification-card {
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .cert-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
        }
        
        .cert-title-section h3 {
          font-size: 18px;
          color: #111827;
          margin-bottom: 8px;
          font-weight: 600;
        }
        
        .cert-issuer {
          font-size: 14px;
          color: #6b7280;
        }
        
        .cert-details {
          display: flex;
          flex-direction: column;
          gap: 12px;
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
          color: #111827;
        }
        
        .cert-actions {
          display: flex;
          gap: 12px;
        }
        
        .btn-view-cert, .btn-continue, .btn-start, .btn-share {
          padding: 10px 16px;
          border: none;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
        }
        
        .btn-view-cert {
          background: #dbeafe;
          color: #1e40af;
        }
        
        .btn-continue {
          background: #fef3c7;
          color: #92400e;
        }
        
        .btn-start {
          background: #e0e7ff;
          color: #3730a3;
        }
        
        .btn-share {
          background: #f3f4f6;
          color: #374151;
        }
        
        /* Requests Styles */
        .request-form-card {
          background: white;
          border-radius: 12px;
          padding: 30px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          margin-bottom: 30px;
        }
        
        .request-form-card h3 {
          font-size: 20px;
          color: #111827;
          margin-bottom: 24px;
          font-weight: 600;
        }
        
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 20px;
        }
        
        .form-group {
          margin-bottom: 20px;
        }
        
        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 500;
          color: #374151;
          font-size: 14px;
        }
        
        .form-control {
          width: 100%;
          padding: 12px;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          font-size: 14px;
        }
        
        .form-control:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }
        
        .form-actions {
          display: flex;
          gap: 12px;
          justify-content: flex-end;
          margin-top: 30px;
        }
        
        .request-history {
          background: white;
          border-radius: 12px;
          padding: 30px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .requests-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
          margin-top: 24px;
        }
        
        .request-item {
          padding: 20px;
          background: #f9fafb;
          border-radius: 8px;
          border-left: 4px solid #667eea;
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
          color: #111827;
          margin-bottom: 8px;
          font-weight: 600;
        }
        
        .urgency-badge {
          padding: 4px 12px;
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
        
        .urgency-low {
          background: #d1fae5;
          color: #065f46;
        }
        
        .request-meta {
          display: flex;
          flex-direction: column;
          gap: 4px;
          text-align: right;
        }
        
        .request-type {
          font-size: 12px;
          color: #6b7280;
        }
        
        .request-date {
          font-size: 12px;
          color: #9ca3af;
        }
        
        .request-content p {
          color: #6b7280;
          margin-bottom: 12px;
          line-height: 1.6;
        }
        
        .request-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 20px;
        }
        
        .request-actions {
          display: flex;
          gap: 8px;
        }
        
        .btn-view, .btn-edit {
          padding: 6px 12px;
          font-size: 12px;
          border: none;
          border-radius: 4px;
          cursor: pointer;
        }
        
        .btn-view {
          background: #dbeafe;
          color: #1e40af;
        }
        
        .btn-edit {
          background: #f3f4f6;
          color: #374151;
        }
        
        /* Profile Styles */
        .profile-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
          gap: 24px;
        }
        
        .profile-card {
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .profile-card h3 {
          font-size: 18px;
          color: #111827;
          margin-bottom: 20px;
          font-weight: 600;
          padding-bottom: 12px;
          border-bottom: 1px solid #e5e7eb;
        }
        
        .info-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }
        
        .info-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        
        .info-label {
          font-size: 12px;
          color: #6b7280;
          font-weight: 500;
        }
        
        .info-value {
          font-size: 14px;
          color: #111827;
          font-weight: 500;
        }
        
        .education-item, .experience-item {
          margin-bottom: 20px;
          padding-bottom: 20px;
          border-bottom: 1px solid #f3f4f6;
        }
        
        .education-item:last-child, .experience-item:last-child {
          margin-bottom: 0;
          padding-bottom: 0;
          border-bottom: none;
        }
        
        .education-item h4 {
          font-size: 16px;
          color: #111827;
          margin-bottom: 8px;
          font-weight: 600;
        }
        
        .education-details {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          font-size: 14px;
          color: #6b7280;
        }
        
        .experience-header {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 12px;
          align-items: center;
        }
        
        .experience-header h4 {
          font-size: 16px;
          color: #111827;
          font-weight: 600;
        }
        
        .company {
          color: #374151;
          font-weight: 500;
        }
        
        .duration {
          font-size: 12px;
          color: #9ca3af;
        }
        
        .responsibilities {
          padding-left: 20px;
          color: #6b7280;
          font-size: 14px;
        }
        
        .responsibilities li {
          margin-bottom: 8px;
        }
        
        .resume-info, .team-lead-info {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .resume-details, .team-lead-details {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .resume-actions, .team-lead-actions {
          display: flex;
          gap: 12px;
        }
        
        .btn-download, .btn-upload, .btn-preview, .btn-contact, .btn-schedule {
          padding: 10px 16px;
          border: none;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
        }
        
        .btn-download {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }
        
        .btn-upload {
          background: #f3f4f6;
          color: #374151;
        }
        
        .btn-preview {
          background: #dbeafe;
          color: #1e40af;
        }
        
        .btn-contact {
          background: #e0e7ff;
          color: #3730a3;
        }
        
        .btn-schedule {
          background: #f3f4f6;
          color: #374151;
        }
        
        .performance-metrics {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }
        
        .metric-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px;
          background: #f9fafb;
          border-radius: 8px;
        }
        
        .metric-label {
          font-size: 14px;
          color: #6b7280;
        }
        
        /* Skills Analysis Styles */
        .skills-summary-card {
          background: white;
          border-radius: 12px;
          padding: 30px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          margin-bottom: 30px;
        }
        
        .summary-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }
        
        .summary-header h3 {
          font-size: 20px;
          color: #111827;
          font-weight: 600;
        }
        
        .summary-stats {
          display: flex;
          gap: 24px;
        }
        
        .stat {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        
        .stat-label {
          font-size: 12px;
          color: #6b7280;
          margin-bottom: 4px;
        }
        
        .stat-value {
          font-size: 20px;
          font-weight: 700;
          color: #111827;
        }
        
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
          gap: 20px;
        }
        
        .skill-card {
          padding: 20px;
          background: #f9fafb;
          border-radius: 8px;
        }
        
        .skill-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }
        
        .skill-header h4 {
          font-size: 16px;
          color: #111827;
          font-weight: 600;
        }
        
        .strength-indicator {
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }
        
        .strength-indicator.strength {
          background: #d1fae5;
          color: #065f46;
        }
        
        .strength-indicator.weakness {
          background: #fee2e2;
          color: #991b1b;
        }
        
        .skill-category {
          font-size: 12px;
          color: #9ca3af;
          margin-bottom: 16px;
        }
        
        .skill-score {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 20px;
        }
        
        .score-value {
          font-size: 14px;
          font-weight: 600;
          color: #111827;
        }
        
        .skill-actions {
          display: flex;
          gap: 8px;
        }
        
        .btn-improve, .btn-certify {
          flex: 1;
          padding: 8px;
          font-size: 12px;
          border: none;
          border-radius: 4px;
          cursor: pointer;
        }
        
        .btn-improve {
          background: #dbeafe;
          color: #1e40af;
        }
        
        .btn-certify {
          background: #e0e7ff;
          color: #3730a3;
        }
        
        .strengths-weaknesses {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
        }
        
        .strengths-card, .weaknesses-card {
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .strengths-card h3, .weaknesses-card h3 {
          font-size: 18px;
          color: #111827;
          margin-bottom: 20px;
          font-weight: 600;
        }
        
        .strengths-list, .weaknesses-list {
          padding-left: 20px;
        }
        
        .strengths-list li {
          color: #065f46;
          margin-bottom: 12px;
        }
        
        .weaknesses-list li {
          color: #991b1b;
          margin-bottom: 12px;
        }
        
        /* Filter Styles */
        .certification-filters, .skill-filters {
          display: flex;
          gap: 8px;
        }
        
        .filter-btn {
          padding: 8px 16px;
          background: white;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          font-size: 14px;
          color: #374151;
          cursor: pointer;
        }
        
        .filter-btn.active {
          background: #667eea;
          color: white;
          border-color: #667eea;
        }
        
        @media (max-width: 1024px) {
          .content-grid,
          .form-row,
          .profile-grid,
          .strengths-weaknesses {
            grid-template-columns: 1fr;
          }
          
          .courses-grid,
          .certifications-grid,
          .skills-grid {
            grid-template-columns: 1fr;
          }
          
          .progress-stats {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        @media (max-width: 768px) {
          .main-content {
            padding: 20px;
          }
          
          .overview-header {
            flex-direction: column;
            gap: 20px;
            align-items: stretch;
          }
          
          .progress-stats {
            grid-template-columns: 1fr;
          }
          
          .section-header {
            flex-direction: column;
            gap: 16px;
            align-items: stretch;
          }
          
          .course-actions,
          .cert-actions,
          .resume-actions,
          .team-lead-actions,
          .skill-actions {
            flex-direction: column;
          }
          
          .info-grid,
          .performance-metrics {
            grid-template-columns: 1fr;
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
              Welcome, {traineeData.name} | {traineeData.currentRole} | {traineeData.department} Department
            </div>
          </div>
          <div className="header-actions">
            <button className="btn-primary">
              Download Progress Report
            </button>
          </div>
        </div>
        
        {renderContent()}
      </div>
    </div>
  );
}

export default DashboardTrainee;