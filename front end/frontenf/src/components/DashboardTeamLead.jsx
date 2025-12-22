import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';

// Icons - In a real app, you'd install lucide-react and import properly
// For this example, I'm using SVG icons inline
const Icons = {
  Users: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  MessageSquare: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
  BookOpen: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>,
  Award: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>,
  BarChart: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  CheckCircle: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>,
  XCircle: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>,
  Upload: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>,
  Eye: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  Download: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  Filter: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>,
  Search: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  Calendar: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  Clock: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  AlertCircle: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
  ExternalLink: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>,
  Edit: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  Trash2: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
};

function DashboardTeamLead({ userData, onLogout }) {
  const [activeTab, setActiveTab] = useState('trainees');
  const [selectedTrainee, setSelectedTrainee] = useState(null);
  const [showRecommendModal, setShowRecommendModal] = useState(false);
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [selectedCourseForCompletion, setSelectedCourseForCompletion] = useState(null);
  const [recommendationType, setRecommendationType] = useState('course');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  
  // Initial data states
  const [trainees, setTrainees] = useState([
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
      managerStatus: null, // 'pending', 'approved', 'rejected'
      mappedProject: null,
      recommendedCourses: [
        { id: 1, title: 'Node.js Mastery', status: 'pending', date: '2024-01-18' },
        { id: 2, title: 'Testing with Jest', status: 'in_progress', date: '2024-01-20' }
      ],
      completedCourses: [
        { id: 3, title: 'React Advanced Patterns', dateCompleted: '2024-01-10', screenshot: 'react_cert.png' }
      ],
      upskillingRequests: [
        { id: 1, title: 'Advanced Node.js Course', reason: 'Need backend skills for full-stack', status: 'pending', techStack: ['Node.js', 'Express', 'MongoDB'] }
      ]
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
      managerStatus: 'approved',
      mappedProject: 'Cloud Migration Project',
      recommendedCourses: [
        { id: 3, title: 'AWS Fundamentals', status: 'completed', date: '2024-01-05' }
      ],
      completedCourses: [
        { id: 3, title: 'AWS Fundamentals', dateCompleted: '2024-01-12', screenshot: 'aws_cert.png' }
      ],
      upskillingRequests: []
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
      managerStatus: 'pending',
      mappedProject: null,
      recommendedCourses: [
        { id: 4, title: 'Kubernetes Fundamentals', status: 'pending', date: '2024-01-19' }
      ],
      completedCourses: [],
      upskillingRequests: [
        { id: 2, title: 'AWS Certified Solutions Architect', reason: 'Required for cloud projects', status: 'pending', techStack: ['AWS', 'Cloud Architecture'] }
      ]
    }
  ]);

  const [upskillingRequests, setUpskillingRequests] = useState([
    {
      id: 1,
      traineeId: 1,
      traineeName: 'John Smith',
      type: 'course',
      title: 'Advanced Node.js Course',
      reason: 'Need to improve backend skills for full-stack projects',
      techStack: ['Node.js', 'Express', 'MongoDB'],
      status: 'pending',
      date: '2024-01-20',
      urgency: 'high',
      estimatedDuration: '4 weeks',
      cost: '$299'
    },
    {
      id: 2,
      traineeId: 2,
      traineeName: 'Emma Davis',
      type: 'certification',
      title: 'AWS Cloud Practitioner',
      reason: 'Required for upcoming cloud migration project',
      techStack: ['AWS', 'Cloud Computing'],
      status: 'approved',
      date: '2024-01-19',
      urgency: 'medium',
      estimatedDuration: '6 weeks',
      cost: '$150'
    },
    {
      id: 3,
      traineeId: 3,
      traineeName: 'Mike Johnson',
      type: 'course',
      title: 'Kubernetes Fundamentals',
      reason: 'Need container orchestration skills for microservices',
      techStack: ['Kubernetes', 'Docker', 'DevOps'],
      status: 'pending',
      date: '2024-01-21',
      urgency: 'high',
      estimatedDuration: '5 weeks',
      cost: '$399'
    }
  ]);

  const [courses, setCourses] = useState([
    { 
      id: 1, 
      title: 'Advanced React Patterns', 
      category: 'Frontend', 
      duration: '4 weeks', 
      level: 'Advanced', 
      cost: '$299', 
      skills: ['React', 'Hooks', 'Performance'],
      url: 'https://reactpatterns.com',
      description: 'Master advanced React patterns and performance optimization techniques'
    },
    { 
      id: 2, 
      title: 'Full Stack Development', 
      category: 'Full Stack', 
      duration: '8 weeks', 
      level: 'Intermediate', 
      cost: '$499', 
      skills: ['Node.js', 'React', 'MongoDB'],
      url: 'https://fullstackcourse.com',
      description: 'Complete full-stack development course covering frontend and backend'
    },
    { 
      id: 3, 
      title: 'AWS Certified Solutions Architect', 
      category: 'Cloud', 
      duration: '6 weeks', 
      level: 'Advanced', 
      cost: '$399', 
      skills: ['AWS', 'Cloud Architecture', 'DevOps'],
      url: 'https://awscertification.com',
      description: 'Prepare for AWS Solutions Architect certification exam'
    },
    { 
      id: 4, 
      title: 'Machine Learning Fundamentals', 
      category: 'Data Science', 
      duration: '5 weeks', 
      level: 'Beginner', 
      cost: '$349', 
      skills: ['Python', 'ML', 'Statistics'],
      url: 'https://mlfundamentals.com',
      description: 'Introduction to machine learning concepts and algorithms'
    },
  ]);

  const [courseRecommendations, setCourseRecommendations] = useState([
    { 
      id: 1, 
      traineeId: 1, 
      traineeName: 'John Smith', 
      courseId: 1,
      courseTitle: 'Advanced React Patterns',
      recommendedBy: 'You',
      dateRecommended: '2024-01-18',
      status: 'pending',
      notes: 'Focus on performance optimization',
      screenshot: null,
      completionDate: null
    },
    { 
      id: 2, 
      traineeId: 2, 
      traineeName: 'Emma Davis', 
      courseId: 3,
      courseTitle: 'AWS Certified Solutions Architect',
      recommendedBy: 'You',
      dateRecommended: '2024-01-15',
      status: 'completed',
      notes: 'Required for cloud project',
      screenshot: 'aws_cert.png',
      completionDate: '2024-01-25'
    },
    { 
      id: 3, 
      traineeId: 3, 
      traineeName: 'Mike Johnson', 
      courseId: 2,
      courseTitle: 'Full Stack Development',
      recommendedBy: 'You',
      dateRecommended: '2024-01-12',
      status: 'in_progress',
      notes: 'Improve full-stack capabilities',
      screenshot: null,
      completionDate: null
    }
  ]);

  const [newCourseData, setNewCourseData] = useState({
    title: '',
    url: '',
    description: '',
    duration: '',
    skills: '',
    traineeId: ''
  });

  // Filter trainees based on search and status
  const filteredTrainees = trainees.filter(trainee => {
    const matchesSearch = trainee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         trainee.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || trainee.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleRecommendToManager = (traineeId) => {
    const trainee = trainees.find(t => t.id === traineeId);
    if (trainee) {
      const updatedTrainees = trainees.map(t => 
        t.id === traineeId ? { ...t, managerStatus: 'pending' } : t
      );
      setTrainees(updatedTrainees);
      alert(`Recommended ${trainee.name} to Manager for promotion/job role`);
    }
  };

  const handleUpskillingRequest = (requestId, action) => {
    const request = upskillingRequests.find(r => r.id === requestId);
    if (request) {
      if (action === 'approve') {
        // Move to course recommendations
        const newRecommendation = {
          id: courseRecommendations.length + 1,
          traineeId: request.traineeId,
          traineeName: request.traineeName,
          courseId: courses.find(c => c.title.includes(request.title.split(' ')[0]))?.id || 0,
          courseTitle: request.title,
          recommendedBy: 'You',
          dateRecommended: new Date().toISOString().split('T')[0],
          status: 'pending',
          notes: `Approved from upskilling request: ${request.reason}`,
          screenshot: null,
          completionDate: null
        };
        
        setCourseRecommendations(prev => [...prev, newRecommendation]);
        
        // Update trainee's recommended courses
        const updatedTrainees = trainees.map(t => {
          if (t.id === request.traineeId) {
            return {
              ...t,
              recommendedCourses: [
                ...t.recommendedCourses,
                {
                  id: newRecommendation.courseId,
                  title: newRecommendation.courseTitle,
                  status: 'pending',
                  date: newRecommendation.dateRecommended
                }
              ]
            };
          }
          return t;
        });
        setTrainees(updatedTrainees);
        
        // Update request status
        const updatedRequests = upskillingRequests.map(req => 
          req.id === requestId ? { ...req, status: 'approved' } : req
        );
        setUpskillingRequests(updatedRequests);
        
        alert(`Approved request and added "${request.title}" to ${request.traineeName}'s recommendations`);
      } else if (action === 'reject') {
        const updatedRequests = upskillingRequests.map(req => 
          req.id === requestId ? { ...req, status: 'rejected' } : req
        );
        setUpskillingRequests(updatedRequests);
        alert(`Rejected upskilling request from ${request.traineeName}`);
      }
    }
  };

  const handleRecommendCourse = (traineeId, courseData) => {
    const trainee = trainees.find(t => t.id === traineeId);
    const newRecommendation = {
      id: courseRecommendations.length + 1,
      traineeId,
      traineeName: trainee.name,
      courseId: courseData.id || 0,
      courseTitle: courseData.title,
      recommendedBy: 'You',
      dateRecommended: new Date().toISOString().split('T')[0],
      status: 'pending',
      notes: courseData.notes || '',
      screenshot: null,
      completionDate: null
    };

    setCourseRecommendations(prev => [...prev, newRecommendation]);
    
    // Update trainee's recommended courses
    const updatedTrainees = trainees.map(t => {
      if (t.id === traineeId) {
        return {
          ...t,
          recommendedCourses: [
            ...t.recommendedCourses,
            {
              id: newRecommendation.courseId,
              title: newRecommendation.courseTitle,
              status: 'pending',
              date: newRecommendation.dateRecommended
            }
          ]
        };
      }
      return t;
    });
    setTrainees(updatedTrainees);
    
    setShowCourseModal(false);
    alert(`Course "${courseData.title}" recommended to ${trainee.name}`);
  };

  const handleMarkCourseComplete = (recommendationId, screenshot) => {
    const recommendation = courseRecommendations.find(r => r.id === recommendationId);
    if (recommendation) {
      const updatedRecommendations = courseRecommendations.map(r => 
        r.id === recommendationId ? { 
          ...r, 
          status: 'completed',
          screenshot: screenshot || 'screenshot.png',
          completionDate: new Date().toISOString().split('T')[0]
        } : r
      );
      setCourseRecommendations(updatedRecommendations);
      
      // Update trainee's completed courses
      const updatedTrainees = trainees.map(t => {
        if (t.id === recommendation.traineeId) {
          const updatedRecommended = t.recommendedCourses.map(rc => 
            rc.title === recommendation.courseTitle ? { ...rc, status: 'completed' } : rc
          );
          return {
            ...t,
            recommendedCourses: updatedRecommended,
            completedCourses: [
              ...t.completedCourses,
              {
                id: recommendation.courseId,
                title: recommendation.courseTitle,
                dateCompleted: new Date().toISOString().split('T')[0],
                screenshot: screenshot || 'screenshot.png'
              }
            ]
          };
        }
        return t;
      });
      setTrainees(updatedTrainees);
      
      setShowCompletionModal(false);
      alert(`Course marked as completed for ${recommendation.traineeName}`);
    }
  };

  const renderTrainees = () => (
    <div className="trainees-section">
      <div className="section-header">
        <h2>My Trainees ({filteredTrainees.length})</h2>
        <div className="search-filter">
          <div className="search-box">
            <Icons.Search />
            <input 
              type="text" 
              placeholder="Search trainees..." 
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select 
            className="filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="ready">Ready for Job</option>
            <option value="training">In Training</option>
            <option value="needs_review">Needs Review</option>
          </select>
        </div>
      </div>

      <div className="trainees-grid">
        {filteredTrainees.map(trainee => (
          <div key={trainee.id} className="trainee-profile-card">
            <div className="profile-header">
              <div className="avatar">{trainee.name.charAt(0)}</div>
              <div className="profile-info">
                <h3>{trainee.name}</h3>
                <p className="profile-email">{trainee.email}</p>
                <div className="profile-meta">
                  <span className="profile-location">
                    <Icons.Calendar /> {trainee.location}
                  </span>
                  <span className="profile-projects">
                    <Icons.Award /> {trainee.projects} projects
                  </span>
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
                <div className="stat-label">Manager Status</div>
                <div className="stat-value">
                  {trainee.managerStatus === 'approved' ? (
                    <span className="status-approved">
                      <Icons.CheckCircle /> Approved
                    </span>
                  ) : trainee.managerStatus === 'pending' ? (
                    <span className="status-pending">
                      <Icons.Clock /> Pending
                    </span>
                  ) : (
                    <span className="status-none">
                      <Icons.AlertCircle /> Not Sent
                    </span>
                  )}
                </div>
              </div>
              {trainee.mappedProject && (
                <div className="stat">
                  <div className="stat-label">Mapped Project</div>
                  <div className="stat-value project-name">{trainee.mappedProject}</div>
                </div>
              )}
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
              </div>
            </div>

            <div className="profile-actions">
              <button 
                className="btn-view-profile"
                onClick={() => setSelectedTrainee(trainee)}
              >
                <Icons.Eye /> View Profile
              </button>
              <button 
                className="btn-recommend"
                onClick={() => {
                  setSelectedTrainee(trainee);
                  setShowCourseModal(true);
                }}
              >
                <Icons.BookOpen /> Recommend Course
              </button>
              <button 
                className={`btn-manager ${trainee.managerStatus ? 'disabled' : ''}`}
                onClick={() => handleRecommendToManager(trainee.id)}
                disabled={trainee.managerStatus}
                title={trainee.managerStatus ? 'Already recommended' : 'Recommend to Manager'}
              >
                <Icons.ExternalLink /> Manager
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTraineeRequests = () => (
    <div className="trainee-requests">
      <div className="section-header">
        <h2>Trainee Upskilling Requests ({upskillingRequests.filter(r => r.status === 'pending').length} pending)</h2>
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
                  <p className="request-date">
                    <Icons.Calendar /> {request.date}
                  </p>
                </div>
              </div>
              <div className="request-status">
                <span className={`status-badge status-${request.status}`}>
                  {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                </span>
                <span className={`urgency-badge urgency-${request.urgency}`}>
                  {request.urgency} priority
                </span>
              </div>
            </div>

            <div className="request-content">
              <h3>
                {request.type === 'course' ? <Icons.BookOpen /> : <Icons.Award />}
                {request.title}
              </h3>
              <p className="request-reason">{request.reason}</p>
              
              <div className="request-details">
                <div className="detail">
                  <span className="detail-label">Tech Stack:</span>
                  <div className="tech-stack">
                    {request.techStack.map(tech => (
                      <span key={tech} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
                <div className="detail">
                  <span className="detail-label">Duration:</span>
                  <span className="detail-value">{request.estimatedDuration}</span>
                </div>
                <div className="detail">
                  <span className="detail-label">Cost:</span>
                  <span className="detail-value">{request.cost}</span>
                </div>
              </div>
            </div>

            <div className="request-actions">
              {request.status === 'pending' ? (
                <>
                  <button 
                    className="btn-approve"
                    onClick={() => handleUpskillingRequest(request.id, 'approve')}
                  >
                    <Icons.CheckCircle /> Approve & Recommend
                  </button>
                  <button 
                    className="btn-reject"
                    onClick={() => handleUpskillingRequest(request.id, 'reject')}
                  >
                    <Icons.XCircle /> Reject
                  </button>
                </>
              ) : (
                <button 
                  className={`btn-status ${request.status}`}
                  disabled
                >
                  {request.status === 'approved' ? (
                    <><Icons.CheckCircle /> Approved</>
                  ) : (
                    <><Icons.XCircle /> Rejected</>
                  )}
                </button>
              )}
              <button 
                className="btn-view"
                onClick={() => {
                  const trainee = trainees.find(t => t.id === request.traineeId);
                  if (trainee) setSelectedTrainee(trainee);
                }}
              >
                <Icons.Users /> View Trainee
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderCourseRecommendations = () => (
    <div className="course-recommendations">
      <div className="section-header">
        <h2>Course Recommendations ({courseRecommendations.length})</h2>
        <div className="recommendation-filters">
          <select className="filter-select">
            <option>All Status</option>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
          <button 
            className="btn-primary"
            onClick={() => setShowCourseModal(true)}
          >
            <Icons.BookOpen /> New Recommendation
          </button>
        </div>
      </div>

      <div className="recommendations-table">
        <table>
          <thead>
            <tr>
              <th>Trainee</th>
              <th>Course</th>
              <th>Date Recommended</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {courseRecommendations.map(rec => {
              const trainee = trainees.find(t => t.id === rec.traineeId);
              return (
                <tr key={rec.id}>
                  <td>
                    <div className="trainee-cell">
                      <div className="avatar-xs">{rec.traineeName.charAt(0)}</div>
                      <div>
                        <div className="trainee-name">{rec.traineeName}</div>
                        <div className="trainee-email">{trainee?.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="course-cell">
                      <div className="course-title">{rec.courseTitle}</div>
                      {rec.notes && <div className="course-notes">{rec.notes}</div>}
                    </div>
                  </td>
                  <td>{rec.dateRecommended}</td>
                  <td>
                    <span className={`status-badge status-${rec.status}`}>
                      {rec.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      {rec.status === 'completed' ? (
                        <>
                          <button 
                            className="btn-small view-btn"
                            onClick={() => {
                              alert(`Viewing completion screenshot for ${rec.courseTitle}`);
                              // In real app, open modal with screenshot
                            }}
                          >
                            <Icons.Eye /> View Proof
                          </button>
                          <button className="btn-small disabled-btn" disabled>
                            <Icons.CheckCircle /> Completed
                          </button>
                        </>
                      ) : (
                        <>
                          <button 
                            className="btn-small complete-btn"
                            onClick={() => {
                              setSelectedCourseForCompletion(rec);
                              setShowCompletionModal(true);
                            }}
                          >
                            <Icons.CheckCircle /> Mark Complete
                          </button>
                          <button 
                            className="btn-small edit-btn"
                            onClick={() => {
                              // Edit recommendation
                              alert(`Edit recommendation for ${rec.courseTitle}`);
                            }}
                          >
                            <Icons.Edit /> Edit
                          </button>
                        </>
                      )}
                      <button 
                        className="btn-small delete-btn"
                        onClick={() => {
                          if (window.confirm('Delete this recommendation?')) {
                            setCourseRecommendations(prev => 
                              prev.filter(r => r.id !== rec.id)
                            );
                          }
                        }}
                      >
                        <Icons.Trash2 /> Remove
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="completion-stats">
        <div className="stat-card">
          <div className="stat-value">
            {courseRecommendations.filter(r => r.status === 'completed').length}
          </div>
          <div className="stat-label">Courses Completed</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">
            {courseRecommendations.filter(r => r.status === 'in_progress').length}
          </div>
          <div className="stat-label">In Progress</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">
            {courseRecommendations.filter(r => r.status === 'pending').length}
          </div>
          <div className="stat-label">Pending Start</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">
            {trainees.filter(t => t.managerStatus === 'approved').length}
          </div>
          <div className="stat-label">Mapped to Projects</div>
        </div>
      </div>
    </div>
  );

  const renderCourses = () => (
    <div className="courses-section">
      <div className="section-header">
        <h2>Course Library</h2>
        <div className="course-filters">
          <div className="search-box">
            <Icons.Search />
            <input type="text" placeholder="Search courses..." className="search-input" />
          </div>
          <select className="filter-select">
            <option>All Categories</option>
            <option>Frontend</option>
            <option>Backend</option>
            <option>Cloud</option>
            <option>Data Science</option>
          </select>
        </div>
      </div>

      <div className="courses-grid">
        {courses.map(course => (
          <div key={course.id} className="course-card">
            <div className="course-header">
              <h3>{course.title}</h3>
              <span className="course-category">{course.category}</span>
            </div>
            <div className="course-meta">
              <span className="course-duration">
                <Icons.Clock /> {course.duration}
              </span>
              <span className="course-level">
                <Icons.Award /> {course.level}
              </span>
              <span className="course-cost">
                <Icons.BarChart /> {course.cost}
              </span>
            </div>
            <p className="course-description">{course.description}</p>
            <div className="course-skills">
              <span className="skills-label">Skills Covered:</span>
              <div className="skills-tags">
                {course.skills.map((skill, idx) => (
                  <span key={idx} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
            <div className="course-footer">
              <a 
                href={course.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="course-link"
              >
                <Icons.ExternalLink /> Course Link
              </a>
              <button 
                className="btn-recommend-course"
                onClick={() => {
                  setNewCourseData({
                    title: course.title,
                    url: course.url,
                    description: course.description,
                    duration: course.duration,
                    skills: course.skills.join(', '),
                    traineeId: ''
                  });
                  setShowCourseModal(true);
                }}
              >
                <Icons.BookOpen /> Recommend to Trainee
              </button>
            </div>
          </div>
        ))}
      </div>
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
                <h3>Manager Recommendation Status</h3>
                <div className="manager-status">
                  {selectedTrainee.managerStatus === 'approved' ? (
                    <div className="status-box approved">
                      <Icons.CheckCircle />
                      <div>
                        <div className="status-title">Approved by Manager</div>
                        <div className="status-subtitle">Mapped to: {selectedTrainee.mappedProject || 'Project'}</div>
                      </div>
                    </div>
                  ) : selectedTrainee.managerStatus === 'pending' ? (
                    <div className="status-box pending">
                      <Icons.Clock />
                      <div>
                        <div className="status-title">Pending Manager Review</div>
                        <div className="status-subtitle">Sent for approval</div>
                      </div>
                    </div>
                  ) : (
                    <div className="status-box none">
                      <Icons.AlertCircle />
                      <div>
                        <div className="status-title">Not Recommended Yet</div>
                        <div className="status-subtitle">Currently in open pool</div>
                      </div>
                    </div>
                  )}
                </div>

                <h3>Recommended Courses</h3>
                <div className="recommended-courses-list">
                  {selectedTrainee.recommendedCourses.map((course, idx) => (
                    <div key={idx} className="course-item">
                      <div className="course-item-header">
                        <span className="course-item-title">{course.title}</span>
                        <span className={`course-status status-${course.status}`}>
                          {course.status.replace('_', ' ')}
                        </span>
                      </div>
                      <div className="course-item-meta">
                        <span>Recommended: {course.date}</span>
                        {course.status === 'completed' && (
                          <button className="btn-view-proof">
                            <Icons.Eye /> View Proof
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <h3>Completed Courses</h3>
                {selectedTrainee.completedCourses.length > 0 ? (
                  <div className="completed-courses">
                    {selectedTrainee.completedCourses.map((course, idx) => (
                      <div key={idx} className="completed-course">
                        <span>{course.title}</span>
                        <span className="completion-date">
                          Completed: {course.dateCompleted}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="no-data">No completed courses yet</p>
                )}
              </div>

              <div className="modal-section">
                <h3>Upskilling Requests</h3>
                {selectedTrainee.upskillingRequests.length > 0 ? (
                  <div className="upskilling-requests-list">
                    {selectedTrainee.upskillingRequests.map((req, idx) => (
                      <div key={idx} className="upskilling-request">
                        <div className="request-title">{req.title}</div>
                        <div className="request-reason">{req.reason}</div>
                        <div className="tech-stack">
                          {req.techStack.map(tech => (
                            <span key={tech} className="tech-tag">{tech}</span>
                          ))}
                        </div>
                        <span className={`request-status status-${req.status}`}>
                          {req.status}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="no-data">No upskilling requests</p>
                )}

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
            </div>
          </div>
          
          <div className="modal-actions">
            <button 
              className="btn-primary"
              onClick={() => {
                setShowCourseModal(true);
              }}
            >
              <Icons.BookOpen /> Recommend New Course
            </button>
            {!selectedTrainee.managerStatus && (
              <button 
                className="btn-secondary"
                onClick={() => handleRecommendToManager(selectedTrainee.id)}
              >
                <Icons.ExternalLink /> Recommend to Manager
              </button>
            )}
            <button className="btn-secondary">
              <Icons.Download /> Download Report
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderCourseModal = () => (
    <div className="modal-overlay" onClick={() => setShowCourseModal(false)}>
      <div className="modal-content modal-sm" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Recommend Course to Trainee</h2>
          <button className="modal-close" onClick={() => setShowCourseModal(false)}>×</button>
        </div>
        
        <div className="modal-body">
          <div className="form-group">
            <label>Trainee</label>
            <select 
              className="form-select"
              value={newCourseData.traineeId}
              onChange={(e) => setNewCourseData({...newCourseData, traineeId: e.target.value})}
            >
              <option value="">Select trainee...</option>
              {trainees.map(trainee => (
                <option key={trainee.id} value={trainee.id}>
                  {trainee.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Course Title</label>
            <input 
              type="text" 
              className="form-input"
              value={newCourseData.title}
              onChange={(e) => setNewCourseData({...newCourseData, title: e.target.value})}
              placeholder="Enter course title"
            />
          </div>

          <div className="form-group">
            <label>Course URL</label>
            <input 
              type="url" 
              className="form-input"
              value={newCourseData.url}
              onChange={(e) => setNewCourseData({...newCourseData, url: e.target.value})}
              placeholder="https://example.com/course"
            />
          </div>

          <div className="form-group">
            <label>Course Description</label>
            <textarea 
              className="form-textarea" 
              value={newCourseData.description}
              onChange={(e) => setNewCourseData({...newCourseData, description: e.target.value})}
              placeholder="Describe the course content and objectives..."
              rows="3"
            ></textarea>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Duration</label>
              <input 
                type="text" 
                className="form-input"
                value={newCourseData.duration}
                onChange={(e) => setNewCourseData({...newCourseData, duration: e.target.value})}
                placeholder="e.g., 4 weeks"
              />
            </div>
            <div className="form-group">
              <label>Skills Covered</label>
              <input 
                type="text" 
                className="form-input"
                value={newCourseData.skills}
                onChange={(e) => setNewCourseData({...newCourseData, skills: e.target.value})}
                placeholder="e.g., React, JavaScript, CSS"
              />
            </div>
          </div>
        </div>
        
        <div className="modal-actions">
          <button 
            className="btn-primary"
            onClick={() => {
              if (!newCourseData.traineeId) {
                alert('Please select a trainee');
                return;
              }
              handleRecommendCourse(parseInt(newCourseData.traineeId), newCourseData);
            }}
          >
            <Icons.BookOpen /> Recommend Course
          </button>
          <button 
            className="btn-secondary"
            onClick={() => setShowCourseModal(false)}
          >
            Cancel
          </button>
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
            <h2>Mark Course as Completed</h2>
            <button className="modal-close" onClick={() => setShowCompletionModal(false)}>×</button>
          </div>
          
          <div className="modal-body">
            <div className="completion-info">
              <h4>{selectedCourseForCompletion.courseTitle}</h4>
              <p>Trainee: <strong>{selectedCourseForCompletion.traineeName}</strong></p>
            </div>

            <div className="form-group">
              <label>Upload Completion Proof (Screenshot)</label>
              <div className="upload-box">
                <Icons.Upload />
                <div className="upload-text">
                  <p>Drag & drop screenshot or click to upload</p>
                  <p className="upload-hint">PNG, JPG up to 5MB</p>
                </div>
                <input 
                  type="file" 
                  id="screenshot-upload"
                  accept="image/*"
                  className="file-input"
                  onChange={(e) => {
                    // Handle file upload
                    alert('Screenshot uploaded');
                  }}
                />
              </div>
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
              <label>Additional Notes</label>
              <textarea 
                className="form-textarea" 
                placeholder="Any additional notes about completion..."
                rows="3"
              ></textarea>
            </div>
          </div>
          
          <div className="modal-actions">
            <button 
              className="btn-primary"
              onClick={() => handleMarkCourseComplete(selectedCourseForCompletion.id, 'screenshot.png')}
            >
              <Icons.CheckCircle /> Mark as Completed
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
    { id: 'trainees', label: 'My Trainees', icon: <Icons.Users /> },
    { id: 'trainee-requests', label: 'Trainee Requests', icon: <Icons.MessageSquare />, 
      badge: upskillingRequests.filter(r => r.status === 'pending').length },
    { id: 'course-recommendations', label: 'Course Recommendations', icon: <Icons.BookOpen />,
      badge: courseRecommendations.filter(r => r.status === 'pending').length },
    { id: 'courses', label: 'Course Library', icon: <Icons.Award /> },
    { id: 'reports', label: 'Reports', icon: <Icons.BarChart /> },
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
        
        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }
        
        .section-header h2 {
          font-size: 24px;
          color: #1a202c;
          font-weight: 600;
        }
        
        .search-filter, .recommendation-filters, .request-filters, .course-filters {
          display: flex;
          gap: 12px;
          align-items: center;
        }
        
        .search-box {
          position: relative;
          display: flex;
          align-items: center;
        }
        
        .search-box svg {
          position: absolute;
          left: 12px;
          color: #a0aec0;
        }
        
        .search-input {
          padding: 10px 16px 10px 40px;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          font-size: 14px;
          width: 250px;
          background: white;
          color: #4a5568;
        }
        
        .search-input:focus {
          outline: none;
          border-color: #4299e1;
          box-shadow: 0 0 0 3px rgba(66, 153, 225, 0.1);
        }
        
        .filter-select {
          padding: 10px 16px;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          font-size: 14px;
          background: white;
          color: #4a5568;
          min-width: 150px;
        }
        
        /* Trainees Grid */
        .trainees-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
          gap: 24px;
        }
        
        .trainee-profile-card {
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          transition: transform 0.2s, box-shadow 0.2s;
          border: 1px solid #e2e8f0;
        }
        
        .trainee-profile-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        
        .profile-header {
          display: flex;
          align-items: center;
          margin-bottom: 20px;
          gap: 16px;
        }
        
        .avatar {
          width: 56px;
          height: 56px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 20px;
          font-weight: 600;
          flex-shrink: 0;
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
          font-size: 16px;
          font-weight: 600;
        }
        
        .avatar-large {
          width: 72px;
          height: 72px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 28px;
          font-weight: 600;
        }
        
        .avatar-xs {
          width: 32px;
          height: 32px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 14px;
          font-weight: 600;
        }
        
        .profile-info {
          flex: 1;
          min-width: 0;
        }
        
        .profile-info h3 {
          font-size: 16px;
          color: #2d3748;
          margin-bottom: 4px;
          font-weight: 600;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        
        .profile-email {
          color: #718096;
          font-size: 13px;
          margin-bottom: 6px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        
        .profile-meta {
          display: flex;
          gap: 16px;
          font-size: 13px;
        }
        
        .profile-location, .profile-projects {
          color: #4a5568;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 4px;
        }
        
        .profile-location svg, .profile-projects svg {
          width: 14px;
          height: 14px;
        }
        
        .status-badge {
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          white-space: nowrap;
        }
        
        .status-ready {
          background: #c6f6d5;
          color: #22543d;
          border: 1px solid #9ae6b4;
        }
        
        .status-training {
          background: #feebc8;
          color: #744210;
          border: 1px solid #fbd38d;
        }
        
        .status-needs_review {
          background: #fed7d7;
          color: #742a2a;
          border: 1px solid #fc8181;
        }
        
        .status-pending {
          background: #bee3f8;
          color: #2c5282;
          border: 1px solid #90cdf4;
        }
        
        .status-approved {
          background: #c6f6d5;
          color: #22543d;
          border: 1px solid #9ae6b4;
        }
        
        .status-in_progress {
          background: #e9d8fd;
          color: #44337a;
          border: 1px solid #d6bcfa;
        }
        
        .status-completed {
          background: #c6f6d5;
          color: #22543d;
          border: 1px solid #9ae6b4;
        }
        
        .status-none {
          background: #e2e8f0;
          color: #4a5568;
          border: 1px solid #cbd5e0;
        }
        
        .profile-stats {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          margin-bottom: 20px;
          padding: 16px;
          background: #f7fafc;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
        }
        
        .stat {
          text-align: center;
        }
        
        .stat-label {
          font-size: 12px;
          color: #718096;
          margin-bottom: 4px;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .stat-value {
          font-size: 20px;
          font-weight: 700;
          color: #2d3748;
        }
        
        .stat-value .status-approved,
        .stat-value .status-pending,
        .stat-value .status-none {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          font-size: 12px;
          padding: 4px 8px;
          border-radius: 12px;
          margin-top: 4px;
        }
        
        .project-name {
          font-size: 12px;
          color: #4299e1;
          font-weight: 600;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        
        .skills-section h4 {
          font-size: 14px;
          color: #4a5568;
          margin-bottom: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .skills-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        
        .skill-item {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .skill-name {
          width: 100px;
          font-size: 13px;
          color: #4a5568;
          font-weight: 500;
          white-space: nowrap;
        }
        
        .skill-progress {
          flex: 1;
          height: 6px;
          background: #e2e8f0;
          border-radius: 3px;
          overflow: hidden;
        }
        
        .skill-progress .progress-bar {
          height: 100%;
          background: linear-gradient(90deg, #4299e1, #667eea);
          border-radius: 3px;
        }
        
        .skill-score {
          width: 40px;
          text-align: right;
          font-size: 12px;
          font-weight: 600;
          color: #2d3748;
        }
        
        .profile-actions {
          display: flex;
          gap: 8px;
          margin-top: 20px;
          padding-top: 20px;
          border-top: 1px solid #e2e8f0;
        }
        
        .btn-view-profile, .btn-recommend, .btn-manager {
          padding: 10px 12px;
          border: none;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          transition: all 0.2s;
          flex: 1;
        }
        
        .btn-view-profile {
          background: #ebf8ff;
          color: #3182ce;
          border: 1px solid #bee3f8;
        }
        
        .btn-view-profile:hover {
          background: #bee3f8;
        }
        
        .btn-recommend {
          background: #f0fff4;
          color: #38a169;
          border: 1px solid #c6f6d5;
        }
        
        .btn-recommend:hover {
          background: #c6f6d5;
        }
        
        .btn-manager {
          background: #f7fafc;
          color: #4a5568;
          border: 1px solid #e2e8f0;
        }
        
        .btn-manager:hover:not(.disabled) {
          background: #e2e8f0;
        }
        
        .btn-manager.disabled {
          opacity: 0.5;
          cursor: not-allowed;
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
          transition: opacity 0.2s;
        }
        
        .btn-primary:hover {
          opacity: 0.9;
        }
        
        /* Trainee Requests */
        .requests-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        
        .request-card {
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          border: 1px solid #e2e8f0;
        }
        
        .request-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }
        
        .request-trainee {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .request-trainee h4 {
          font-size: 16px;
          color: #2d3748;
          margin-bottom: 4px;
          font-weight: 600;
        }
        
        .request-date {
          font-size: 12px;
          color: #718096;
          display: flex;
          align-items: center;
          gap: 4px;
        }
        
        .request-status {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 8px;
        }
        
        .urgency-badge {
          padding: 4px 8px;
          border-radius: 12px;
          font-size: 11px;
          font-weight: 600;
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
        
        .request-content h3 {
          font-size: 18px;
          color: #1a202c;
          margin-bottom: 12px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .request-reason {
          color: #718096;
          margin-bottom: 16px;
          line-height: 1.5;
        }
        
        .request-details {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 20px;
        }
        
        .detail {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        
        .detail-label {
          font-size: 12px;
          color: #718096;
          font-weight: 500;
        }
        
        .tech-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 4px;
        }
        
        .tech-tag {
          padding: 4px 8px;
          background: #ebf8ff;
          color: #3182ce;
          border-radius: 12px;
          font-size: 11px;
          font-weight: 500;
          border: 1px solid #bee3f8;
        }
        
        .request-actions {
          display: flex;
          gap: 12px;
        }
        
        .request-actions .btn-approve,
        .request-actions .btn-reject,
        .request-actions .btn-view,
        .request-actions .btn-status {
          flex: 1;
          padding: 10px 16px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.2s;
        }
        
        .request-actions .btn-approve {
          background: #c6f6d5;
          color: #22543d;
          border: 1px solid #9ae6b4;
        }
        
        .request-actions .btn-approve:hover {
          background: #9ae6b4;
        }
        
        .request-actions .btn-reject {
          background: #fed7d7;
          color: #742a2a;
          border: 1px solid #fc8181;
        }
        
        .request-actions .btn-reject:hover {
          background: #fc8181;
        }
        
        .request-actions .btn-view {
          background: #ebf8ff;
          color: #3182ce;
          border: 1px solid #bee3f8;
        }
        
        .request-actions .btn-view:hover {
          background: #bee3f8;
        }
        
        .request-actions .btn-status {
          opacity: 0.7;
          cursor: default;
        }
        
        /* Course Recommendations */
        .recommendations-table {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          border: 1px solid #e2e8f0;
          margin-bottom: 24px;
        }
        
        .recommendations-table table {
          width: 100%;
          border-collapse: collapse;
        }
        
        .recommendations-table th {
          padding: 16px 24px;
          text-align: left;
          background: #f7fafc;
          color: #4a5568;
          font-size: 13px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          border-bottom: 1px solid #e2e8f0;
        }
        
        .recommendations-table td {
          padding: 16px 24px;
          border-bottom: 1px solid #e2e8f0;
          vertical-align: top;
        }
        
        .recommendations-table tr:last-child td {
          border-bottom: none;
        }
        
        .trainee-cell {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .trainee-name {
          font-weight: 600;
          color: #2d3748;
          font-size: 14px;
        }
        
        .trainee-email {
          color: #718096;
          font-size: 12px;
          margin-top: 2px;
        }
        
        .course-cell {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        
        .course-title {
          font-weight: 600;
          color: #2d3748;
          font-size: 14px;
        }
        
        .course-notes {
          color: #718096;
          font-size: 12px;
          font-style: italic;
        }
        
        .action-buttons {
          display: flex;
          gap: 8px;
        }
        
        .btn-small {
          padding: 6px 12px;
          border: none;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 4px;
          transition: all 0.2s;
        }
        
        .complete-btn {
          background: #f0fff4;
          color: #38a169;
          border: 1px solid #c6f6d5;
        }
        
        .complete-btn:hover {
          background: #c6f6d5;
        }
        
        .edit-btn {
          background: #ebf8ff;
          color: #3182ce;
          border: 1px solid #bee3f8;
        }
        
        .edit-btn:hover {
          background: #bee3f8;
        }
        
        .view-btn {
          background: #f7fafc;
          color: #4a5568;
          border: 1px solid #e2e8f0;
        }
        
        .view-btn:hover {
          background: #e2e8f0;
        }
        
        .delete-btn {
          background: #fff5f5;
          color: #c53030;
          border: 1px solid #fed7d7;
        }
        
        .delete-btn:hover {
          background: #fed7d7;
        }
        
        .disabled-btn {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        .completion-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
        }
        
        .stat-card {
          background: white;
          padding: 20px;
          border-radius: 12px;
          text-align: center;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          border: 1px solid #e2e8f0;
        }
        
        .stat-card .stat-value {
          font-size: 32px;
          font-weight: 700;
          color: #2d3748;
          margin-bottom: 8px;
        }
        
        .stat-card .stat-label {
          font-size: 14px;
          color: #718096;
        }
        
        /* Courses Grid */
        .courses-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 24px;
        }
        
        .course-card {
          background: white;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          border: 1px solid #e2e8f0;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        
        .course-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        
        .course-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 16px;
        }
        
        .course-header h3 {
          font-size: 18px;
          color: #1a202c;
          margin: 0;
          font-weight: 600;
          flex: 1;
        }
        
        .course-category {
          padding: 4px 8px;
          background: #ebf8ff;
          color: #3182ce;
          border-radius: 12px;
          font-size: 11px;
          font-weight: 600;
          border: 1px solid #bee3f8;
          white-space: nowrap;
        }
        
        .course-meta {
          display: flex;
          gap: 16px;
          margin-bottom: 16px;
          font-size: 13px;
          color: #718096;
        }
        
        .course-meta span {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        
        .course-description {
          color: #4a5568;
          margin-bottom: 20px;
          line-height: 1.6;
          font-size: 14px;
        }
        
        .course-skills {
          margin-bottom: 20px;
        }
        
        .skills-label {
          display: block;
          font-size: 12px;
          color: #718096;
          margin-bottom: 8px;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .skills-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        
        .skill-tag {
          padding: 4px 8px;
          background: #f7fafc;
          color: #4a5568;
          border-radius: 12px;
          font-size: 11px;
          font-weight: 500;
          border: 1px solid #e2e8f0;
        }
        
        .course-footer {
          display: flex;
          gap: 12px;
          align-items: center;
        }
        
        .course-link {
          flex: 1;
          padding: 10px 16px;
          background: #f7fafc;
          color: #4a5568;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          text-decoration: none;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: all 0.2s;
        }
        
        .course-link:hover {
          background: #e2e8f0;
        }
        
        .btn-recommend-course {
          flex: 2;
          padding: 10px 16px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: opacity 0.2s;
        }
        
        .btn-recommend-course:hover {
          opacity: 0.9;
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
          max-width: 900px;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          animation: modalFadeIn 0.3s ease-out;
        }
        
        @keyframes modalFadeIn {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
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
          position: sticky;
          top: 0;
          background: white;
          z-index: 1;
          border-radius: 12px 12px 0 0;
        }
        
        .modal-header h2 {
          font-size: 24px;
          color: #1a202c;
          font-weight: 600;
        }
        
        .modal-close {
          background: none;
          border: none;
          font-size: 28px;
          color: #a0aec0;
          cursor: pointer;
          line-height: 1;
          padding: 0;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 6px;
        }
        
        .modal-close:hover {
          background: #f7fafc;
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
        
        @media (max-width: 768px) {
          .modal-grid {
            grid-template-columns: 1fr;
          }
        }
        
        .modal-section h3 {
          font-size: 16px;
          color: #2d3748;
          margin-bottom: 16px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .manager-status {
          margin-bottom: 24px;
        }
        
        .status-box {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px;
          border-radius: 8px;
          border: 1px solid;
        }
        
        .status-box.approved {
          background: #f0fff4;
          border-color: #9ae6b4;
        }
        
        .status-box.pending {
          background: #ebf8ff;
          border-color: #90cdf4;
        }
        
        .status-box.none {
          background: #f7fafc;
          border-color: #e2e8f0;
        }
        
        .status-box svg {
          width: 24px;
          height: 24px;
        }
        
        .status-title {
          font-weight: 600;
          color: #2d3748;
          font-size: 14px;
        }
        
        .status-subtitle {
          color: #718096;
          font-size: 13px;
          margin-top: 2px;
        }
        
        .recommended-courses-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 24px;
        }
        
        .course-item {
          padding: 12px;
          background: #f7fafc;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
        }
        
        .course-item-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }
        
        .course-item-title {
          font-weight: 600;
          color: #2d3748;
          font-size: 14px;
        }
        
        .course-item-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 12px;
          color: #718096;
        }
        
        .btn-view-proof {
          padding: 4px 8px;
          background: #ebf8ff;
          color: #3182ce;
          border: 1px solid #bee3f8;
          border-radius: 6px;
          font-size: 11px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 4px;
        }
        
        .completed-courses {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        
        .completed-course {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 12px;
          background: #f0fff4;
          border-radius: 6px;
          border: 1px solid #c6f6d5;
          font-size: 13px;
        }
        
        .completion-date {
          color: #38a169;
          font-size: 11px;
          font-weight: 500;
        }
        
        .upskilling-requests-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 24px;
        }
        
        .upskilling-request {
          padding: 12px;
          background: #f7fafc;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
        }
        
        .request-title {
          font-weight: 600;
          color: #2d3748;
          font-size: 14px;
          margin-bottom: 4px;
        }
        
        .request-reason {
          color: #718096;
          font-size: 13px;
          margin-bottom: 8px;
        }
        
        .no-data {
          color: #a0aec0;
          font-style: italic;
          font-size: 14px;
          padding: 20px;
          text-align: center;
          background: #f7fafc;
          border-radius: 8px;
          border: 1px dashed #e2e8f0;
        }
        
        .skill-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 10px;
        }
        
        .modal-actions {
          display: flex;
          gap: 12px;
          justify-content: flex-end;
          padding: 24px;
          border-top: 1px solid #e2e8f0;
          background: #f7fafc;
          border-radius: 0 0 12px 12px;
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
          gap: 8px;
          transition: all 0.2s;
        }
        
        .btn-secondary:hover {
          background: #f7fafc;
        }
        
        /* Form Styles */
        .form-group {
          margin-bottom: 20px;
        }
        
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
        
        .form-group label {
          display: block;
          font-size: 14px;
          color: #4a5568;
          margin-bottom: 8px;
          font-weight: 500;
        }
        
        .form-select, .form-input, .form-textarea {
          width: 100%;
          padding: 10px 12px;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          font-size: 14px;
          color: #4a5568;
          background: white;
        }
        
        .form-select:focus, .form-input:focus, .form-textarea:focus {
          outline: none;
          border-color: #4299e1;
          box-shadow: 0 0 0 3px rgba(66, 153, 225, 0.1);
        }
        
        .form-textarea {
          resize: vertical;
          min-height: 80px;
        }
        
        .upload-box {
          border: 2px dashed #e2e8f0;
          border-radius: 8px;
          padding: 40px 20px;
          text-align: center;
          cursor: pointer;
          transition: all 0.2s;
          position: relative;
        }
        
        .upload-box:hover {
          border-color: #4299e1;
          background: #f7fafc;
        }
        
        .upload-box svg {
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
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0;
          cursor: pointer;
        }
        
        .completion-info {
          background: #f7fafc;
          padding: 16px;
          border-radius: 8px;
          margin-bottom: 24px;
          border: 1px solid #e2e8f0;
        }
        
        .completion-info h4 {
          font-size: 18px;
          color: #1a202c;
          margin-bottom: 8px;
          font-weight: 600;
        }
        
        .completion-info p {
          color: #718096;
          font-size: 14px;
        }
        
        /* Responsive */
        @media (max-width: 1024px) {
          .trainees-grid,
          .recommendations-grid,
          .courses-grid {
            grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          }
          
          .modal-grid {
            gap: 20px;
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
            width: 100%;
          }
          
          .trainees-grid,
          .courses-grid {
            grid-template-columns: 1fr;
          }
          
          .profile-stats {
            grid-template-columns: 1fr;
            gap: 12px;
          }
          
          .profile-actions,
          .request-actions,
          .modal-actions {
            flex-direction: column;
          }
          
          .modal-content {
            width: 95%;
          }
          
          .form-row {
            grid-template-columns: 1fr;
            gap: 0;
          }
          
          .completion-stats {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        @media (max-width: 480px) {
          .dashboard-header {
            flex-direction: column;
            gap: 16px;
            align-items: flex-start;
          }
          
          .completion-stats {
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
            <h1>Team Lead Dashboard</h1>
            <div className="header-subtitle">
              Welcome, {userData?.name || 'Team Lead'} | Manage trainees and course recommendations
            </div>
          </div>
          <div className="header-actions">
            <button className="btn-primary" onClick={() => setShowCourseModal(true)}>
              <Icons.BookOpen /> New Course Recommendation
            </button>
          </div>
        </div>
        
        {activeTab === 'trainees' && renderTrainees()}
        {activeTab === 'trainee-requests' && renderTraineeRequests()}
        {activeTab === 'course-recommendations' && renderCourseRecommendations()}
        {activeTab === 'courses' && renderCourses()}
        {activeTab === 'reports' && (
          <div className="reports-section">
            <h2>Reports</h2>
            <div className="report-cards">
              <div className="stat-card">
                <div className="stat-value">{trainees.filter(t => t.managerStatus === 'approved').length}</div>
                <div className="stat-label">Trainees Mapped to Projects</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{courseRecommendations.filter(r => r.status === 'completed').length}</div>
                <div className="stat-label">Courses Completed</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{trainees.filter(t => t.status === 'ready').length}</div>
                <div className="stat-label">Job Ready Trainees</div>
              </div>
            </div>
          </div>
        )}
        
        {selectedTrainee && renderTraineeModal()}
        {showCourseModal && renderCourseModal()}
        {showCompletionModal && renderCompletionModal()}
      </div>
    </div>
  );
}

export default DashboardTeamLead;