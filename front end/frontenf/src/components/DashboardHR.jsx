import React, { useState } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

function DashboardHR({ userData, onLogout }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedJob, setSelectedJob] = useState(null);
  const [selectedTrainee, setSelectedTrainee] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  
  const [jobs, setJobs] = useState([
    { 
      id: 1, 
      title: 'Frontend Developer', 
      department: 'Technology', 
      location: 'New York', 
      openings: 5, 
      filled: 2, 
      matches: 15, 
      status: 'active',
      description: 'Develop and maintain responsive web applications using React.js, TypeScript, and modern frontend technologies.',
      requirements: '3+ years of React experience, strong JavaScript fundamentals, experience with state management (Redux/MobX)',
      skills: ['React', 'JavaScript', 'TypeScript', 'CSS', 'HTML5', 'Redux'],
      salary: '$85,000 - $110,000',
      postedDate: '2024-01-15',
      expiryDate: '2024-03-15'
    },
    { 
      id: 2, 
      title: 'Data Scientist', 
      department: 'Analytics', 
      location: 'Remote', 
      openings: 3, 
      filled: 1, 
      matches: 8, 
      status: 'active',
      description: 'Build machine learning models and perform data analysis to drive business decisions.',
      requirements: 'Master\'s in Data Science, experience with Python, ML libraries, and SQL',
      skills: ['Python', 'Machine Learning', 'SQL', 'Pandas', 'TensorFlow'],
      salary: '$95,000 - $130,000',
      postedDate: '2024-01-20',
      expiryDate: '2024-03-20'
    },
    { 
      id: 3, 
      title: 'DevOps Engineer', 
      department: 'Operations', 
      location: 'San Francisco', 
      openings: 4, 
      filled: 3, 
      matches: 12, 
      status: 'active',
      description: 'Design and implement CI/CD pipelines and manage cloud infrastructure.',
      requirements: 'Experience with AWS, Docker, Kubernetes, and Terraform',
      skills: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD'],
      salary: '$100,000 - $140,000',
      postedDate: '2024-01-10',
      expiryDate: '2024-03-10'
    },
    { 
      id: 4, 
      title: 'UX Designer', 
      department: 'Design', 
      location: 'Chicago', 
      openings: 2, 
      filled: 0, 
      matches: 6, 
      status: 'inactive',
      description: 'Create user-centered designs for web and mobile applications.',
      requirements: 'Portfolio required, experience with Figma, Sketch, and user research',
      skills: ['Figma', 'UI/UX', 'Prototyping', 'User Research'],
      salary: '$75,000 - $100,000',
      postedDate: '2024-01-05',
      expiryDate: '2024-03-05'
    },
  ]);

  const [trainees, setTrainees] = useState([
    { 
      id: 1, 
      name: 'John Smith', 
      email: 'john.smith@example.com',
      skills: ['React', 'JavaScript', 'CSS', 'TypeScript'],
      score: 85, 
      status: 'ready', 
      location: 'New York', 
      matchedJobs: [
        { id: 1, title: 'Frontend Developer', matchScore: 92 },
        { id: 3, title: 'DevOps Engineer', matchScore: 65 }
      ],
      evaluations: [
        { date: '2024-01-15', type: 'Technical', score: 88 },
        { date: '2023-12-10', type: 'Behavioral', score: 82 }
      ],
      certifications: ['React Advanced', 'JavaScript Expert'],
      preferredLocation: 'New York',
      experience: '2 years',
      education: 'B.Tech Computer Science'
    },
    { 
      id: 2, 
      name: 'Sarah Johnson', 
      email: 'sarah.j@example.com',
      skills: ['Python', 'Machine Learning', 'SQL', 'Pandas'],
      score: 92, 
      status: 'ready', 
      location: 'Remote', 
      matchedJobs: [
        { id: 2, title: 'Data Scientist', matchScore: 95 },
        { id: 1, title: 'Frontend Developer', matchScore: 78 }
      ],
      evaluations: [
        { date: '2024-01-20', type: 'Technical', score: 94 },
        { date: '2023-12-15', type: 'Behavioral', score: 90 }
      ],
      certifications: ['Data Science', 'AWS Certified'],
      preferredLocation: 'Remote',
      experience: '3 years',
      education: 'M.Sc Data Science'
    },
    { 
      id: 3, 
      name: 'Mike Wilson', 
      email: 'mike.w@example.com',
      skills: ['AWS', 'Docker', 'Kubernetes', 'Linux'],
      score: 78, 
      status: 'training', 
      location: 'San Francisco', 
      matchedJobs: [
        { id: 3, title: 'DevOps Engineer', matchScore: 88 }
      ],
      evaluations: [
        { date: '2024-01-25', type: 'Technical', score: 75 },
        { date: '2023-12-20', type: 'Behavioral', score: 81 }
      ],
      certifications: ['AWS Solutions Architect', 'Docker Certified'],
      preferredLocation: 'San Francisco',
      experience: '1.5 years',
      education: 'B.E Computer Engineering'
    },
    { 
      id: 4, 
      name: 'Emma Davis', 
      email: 'emma.d@example.com',
      skills: ['Figma', 'UI/UX', 'Prototyping', 'Adobe XD'],
      score: 88, 
      status: 'ready', 
      location: 'Chicago', 
      matchedJobs: [
        { id: 4, title: 'UX Designer', matchScore: 95 },
        { id: 1, title: 'Frontend Developer', matchScore: 70 }
      ],
      evaluations: [
        { date: '2024-01-18', type: 'Technical', score: 86 },
        { date: '2023-12-12', type: 'Behavioral', score: 90 }
      ],
      certifications: ['UI/UX Design', 'Figma Advanced'],
      preferredLocation: 'Chicago',
      experience: '2.5 years',
      education: 'B.Des Graphic Design'
    },
    { 
      id: 5, 
      name: 'Alex Brown', 
      email: 'alex.b@example.com',
      skills: ['Java', 'Spring Boot', 'Microservices', 'SQL'],
      score: 72, 
      status: 'training', 
      location: 'Remote', 
      matchedJobs: [],
      evaluations: [
        { date: '2024-01-30', type: 'Technical', score: 70 },
        { date: '2023-12-25', type: 'Behavioral', score: 74 }
      ],
      certifications: ['Java Programming', 'Spring Framework'],
      preferredLocation: 'Remote',
      experience: '1 year',
      education: 'B.Sc Computer Science'
    },
  ]);

  const [newJob, setNewJob] = useState({
    title: '',
    department: '',
    location: '',
    openings: 1,
    requirements: '',
    skills: [],
    description: '',
    salary: '',
    expiryDate: ''
  });

  // Statistics Calculations
  const calculateStatistics = () => {
    const totalTrainees = trainees.length;
    const totalJobs = jobs.length;
    const mappedTrainees = trainees.filter(t => t.matchedJobs.length > 0).length;
    const unmappedTrainees = totalTrainees - mappedTrainees;
    const readyTrainees = trainees.filter(t => t.status === 'ready').length;
    const trainingTrainees = trainees.filter(t => t.status === 'training').length;
    const activeJobs = jobs.filter(j => j.status === 'active').length;
    const filledPositions = jobs.reduce((sum, job) => sum + job.filled, 0);
    const totalOpenings = jobs.reduce((sum, job) => sum + job.openings, 0);
    const fillRate = totalOpenings > 0 ? Math.round((filledPositions / totalOpenings) * 100) : 0;

    return {
      totalTrainees,
      totalJobs,
      mappedTrainees,
      unmappedTrainees,
      readyTrainees,
      trainingTrainees,
      activeJobs,
      filledPositions,
      totalOpenings,
      fillRate
    };
  };

  const stats = calculateStatistics();

  const renderDashboard = () => {
    return (
      <div className="dashboard-content">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <h3>Total Trainees</h3>
              <div className="stat-value">{stats.totalTrainees}</div>
              <div className="stat-change">+3 this month</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">💼</div>
            <div className="stat-content">
              <h3>Total Projects/Jobs</h3>
              <div className="stat-value">{stats.totalJobs}</div>
              <div className="stat-change">{stats.activeJobs} active</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <h3>Mapped Trainees</h3>
              <div className="stat-value">{stats.mappedTrainees}</div>
              <div className="stat-change">{Math.round((stats.mappedTrainees / stats.totalTrainees) * 100)}% mapped</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">⏳</div>
            <div className="stat-content">
              <h3>Unmapped Trainees</h3>
              <div className="stat-value">{stats.unmappedTrainees}</div>
              <div className="stat-change">Need attention</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">🎯</div>
            <div className="stat-content">
              <h3>Job Ready</h3>
              <div className="stat-value">{stats.readyTrainees}</div>
              <div className="stat-change">{stats.trainingTrainees} in training</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">📈</div>
            <div className="stat-content">
              <h3>Fill Rate</h3>
              <div className="stat-value">{stats.fillRate}%</div>
              <div className="stat-change">{stats.filledPositions}/{stats.totalOpenings} filled</div>
            </div>
          </div>
        </div>

        <div className="content-grid">
          <div className="content-card">
            <h3>Recent Job Matches</h3>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Trainee</th>
                  <th>Job Role</th>
                  <th>Match Score</th>
                  <th>Location</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {trainees.flatMap(trainee => 
                  trainee.matchedJobs.map(job => ({
                    trainee,
                    job,
                    jobDetails: jobs.find(j => j.id === job.id)
                  }))
                ).slice(0, 5).map((match, index) => (
                  <tr key={index}>
                    <td>{match.trainee.name}</td>
                    <td>{match.jobDetails?.title || match.job.title}</td>
                    <td><span className={`score-badge ${match.job.matchScore >= 90 ? 'score-high' : match.job.matchScore >= 75 ? 'score-medium' : 'score-low'}`}>
                      {match.job.matchScore}%
                    </span></td>
                    <td>{match.trainee.location}</td>
                    <td><span className={`status-badge ${match.job.matchScore >= 80 ? 'status-approved' : 'status-pending'}`}>
                      {match.job.matchScore >= 80 ? 'High Match' : 'Review'}
                    </span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="content-card">
            <h3>Top Skills in Demand</h3>
            <div className="skills-list">
              {[
                { name: 'React', demand: 95, jobs: 8 },
                { name: 'Python', demand: 92, jobs: 6 },
                { name: 'AWS', demand: 88, jobs: 5 },
                { name: 'Machine Learning', demand: 85, jobs: 4 },
                { name: 'UI/UX', demand: 82, jobs: 3 },
                { name: 'DevOps', demand: 78, jobs: 4 },
              ].map(skill => (
                <div key={skill.name} className="skill-item">
                  <span className="skill-name">{skill.name}</span>
                  <div className="skill-meta">
                    <span className="skill-jobs">{skill.jobs} jobs</span>
                    <span className="skill-demand">{skill.demand}% demand</span>
                  </div>
                  <div className="skill-bar">
                    <div className="skill-fill" style={{ width: `${skill.demand}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="content-card">
          <h3>Trainee Status Distribution</h3>
          <div className="distribution-grid">
            <div className="distribution-item">
              <div className="distribution-label">Job Ready</div>
              <div className="distribution-bar">
                <div className="distribution-fill" style={{ width: `${(stats.readyTrainees / stats.totalTrainees) * 100}%` }}></div>
              </div>
              <div className="distribution-value">{stats.readyTrainees} trainees</div>
            </div>
            <div className="distribution-item">
              <div className="distribution-label">In Training</div>
              <div className="distribution-bar">
                <div className="distribution-fill" style={{ width: `${(stats.trainingTrainees / stats.totalTrainees) * 100}%` }}></div>
              </div>
              <div className="distribution-value">{stats.trainingTrainees} trainees</div>
            </div>
            <div className="distribution-item">
              <div className="distribution-label">Mapped</div>
              <div className="distribution-bar">
                <div className="distribution-fill" style={{ width: `${(stats.mappedTrainees / stats.totalTrainees) * 100}%` }}></div>
              </div>
              <div className="distribution-value">{stats.mappedTrainees} trainees</div>
            </div>
            <div className="distribution-item">
              <div className="distribution-label">Unmapped</div>
              <div className="distribution-bar">
                <div className="distribution-fill" style={{ width: `${(stats.unmappedTrainees / stats.totalTrainees) * 100}%` }}></div>
              </div>
              <div className="distribution-value">{stats.unmappedTrainees} trainees</div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderJobManagement = () => (
    <div className="job-management">
      <div className="section-header">
        <h2>Job Profiles Management</h2>
        <button className="btn-primary" onClick={() => {
          setSelectedJob(null);
          setIsEditMode(false);
          setActiveTab('createJob');
        }}>
          + Create New Job
        </button>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>Job Title</th>
            <th>Department</th>
            <th>Location</th>
            <th>Openings</th>
            <th>Filled</th>
            <th>Matches</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map(job => (
            <tr key={job.id}>
              <td>{job.title}</td>
              <td>{job.department}</td>
              <td>{job.location}</td>
              <td>{job.openings}</td>
              <td>{job.filled}</td>
              <td>{job.matches}</td>
              <td>
                <span className={`status-badge status-${job.status}`}>
                  {job.status === 'active' ? 'Active' : 'Inactive'}
                </span>
              </td>
              <td>
                <button className="btn-action btn-view" onClick={() => {
                  setSelectedJob(job);
                  setIsEditMode(false);
                }}>
                  View
                </button>
                <button className="btn-action btn-edit" onClick={() => {
                  setSelectedJob(job);
                  setIsEditMode(true);
                  setActiveTab('createJob');
                }}>
                  Edit
                </button>
                <button className="btn-action btn-delete" onClick={() => handleDeleteJob(job.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderCreateJob = () => {
    const jobToEdit = selectedJob || newJob;
    const isEditing = !!selectedJob && isEditMode;

    return (
      <div className="create-job">
        <div className="section-header">
          <h2>{isEditing ? 'Edit Job Profile' : 'Create New Job Profile'}</h2>
          <button className="btn-secondary" onClick={() => {
            setSelectedJob(null);
            setIsEditMode(false);
            setActiveTab('jobs');
            setNewJob({
              title: '',
              department: '',
              location: '',
              openings: 1,
              requirements: '',
              skills: [],
              description: '',
              salary: '',
              expiryDate: ''
            });
          }}>
            ← Back to Jobs
          </button>
        </div>

        <div className="form-card">
          <form onSubmit={(e) => {
            e.preventDefault();
            if (isEditing) {
              handleUpdateJob(jobToEdit);
            } else {
              handleCreateJob();
            }
          }}>
            <div className="form-row">
              <div className="form-group">
                <label>Job Title *</label>
                <input
                  type="text"
                  className="form-control"
                  value={jobToEdit.title}
                  onChange={(e) => isEditing ? 
                    setSelectedJob({...jobToEdit, title: e.target.value}) :
                    setNewJob({...newJob, title: e.target.value})
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label>Department *</label>
                <select
                  className="form-control"
                  value={jobToEdit.department}
                  onChange={(e) => isEditing ? 
                    setSelectedJob({...jobToEdit, department: e.target.value}) :
                    setNewJob({...newJob, department: e.target.value})
                  }
                  required
                >
                  <option value="">Select Department</option>
                  <option value="Technology">Technology</option>
                  <option value="Analytics">Analytics</option>
                  <option value="Design">Design</option>
                  <option value="Operations">Operations</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Sales">Sales</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Location *</label>
                <input
                  type="text"
                  className="form-control"
                  value={jobToEdit.location}
                  onChange={(e) => isEditing ? 
                    setSelectedJob({...jobToEdit, location: e.target.value}) :
                    setNewJob({...newJob, location: e.target.value})
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label>Number of Openings *</label>
                <input
                  type="number"
                  className="form-control"
                  value={jobToEdit.openings}
                  onChange={(e) => isEditing ? 
                    setSelectedJob({...jobToEdit, openings: parseInt(e.target.value) || 1}) :
                    setNewJob({...newJob, openings: parseInt(e.target.value) || 1})
                  }
                  min="1"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Salary Range</label>
                <input
                  type="text"
                  className="form-control"
                  value={jobToEdit.salary}
                  onChange={(e) => isEditing ? 
                    setSelectedJob({...jobToEdit, salary: e.target.value}) :
                    setNewJob({...newJob, salary: e.target.value})
                  }
                  placeholder="e.g., $85,000 - $110,000"
                />
              </div>
              <div className="form-group">
                <label>Expiry Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={jobToEdit.expiryDate}
                  onChange={(e) => isEditing ? 
                    setSelectedJob({...jobToEdit, expiryDate: e.target.value}) :
                    setNewJob({...newJob, expiryDate: e.target.value})
                  }
                />
              </div>
            </div>

            <div className="form-group">
              <label>Required Skills (comma separated) *</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g., React, JavaScript, CSS, TypeScript"
                value={Array.isArray(jobToEdit.skills) ? jobToEdit.skills.join(', ') : jobToEdit.skills}
                onChange={(e) => {
                  const skillsArray = e.target.value.split(',').map(s => s.trim()).filter(s => s);
                  if (isEditing) {
                    setSelectedJob({...jobToEdit, skills: skillsArray});
                  } else {
                    setNewJob({...newJob, skills: skillsArray});
                  }
                }}
                required
              />
            </div>

            <div className="form-group">
              <label>Job Description *</label>
              <textarea
                className="form-control"
                rows="3"
                value={jobToEdit.description}
                onChange={(e) => isEditing ? 
                  setSelectedJob({...jobToEdit, description: e.target.value}) :
                  setNewJob({...newJob, description: e.target.value})
                }
                placeholder="Describe the job role, responsibilities, and expectations..."
                required
              ></textarea>
            </div>

            <div className="form-group">
              <label>Requirements & Qualifications *</label>
              <textarea
                className="form-control"
                rows="3"
                value={jobToEdit.requirements}
                onChange={(e) => isEditing ? 
                  setSelectedJob({...jobToEdit, requirements: e.target.value}) :
                  setNewJob({...newJob, requirements: e.target.value})
                }
                placeholder="List the required experience, education, certifications, etc."
                required
              ></textarea>
            </div>

            <div className="form-actions">
              <button type="button" className="btn-secondary" onClick={() => {
                setSelectedJob(null);
                setIsEditMode(false);
                setActiveTab('jobs');
                setNewJob({
                  title: '',
                  department: '',
                  location: '',
                  openings: 1,
                  requirements: '',
                  skills: [],
                  description: '',
                  salary: '',
                  expiryDate: ''
                });
              }}>
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                {isEditing ? 'Update Job Profile' : 'Create Job Profile'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const renderTraineesList = () => (
    <div className="trainees-list">
      <div className="section-header">
        <h2>Trainees Management</h2>
        <div className="view-options">
          <button className={`btn-view-option ${activeTab === 'trainees' ? 'active' : ''}`} 
                  onClick={() => setActiveTab('trainees')}>
            All Trainees
          </button>
          <button className={`btn-view-option ${activeTab === 'mapped' ? 'active' : ''}`} 
                  onClick={() => setActiveTab('mapped')}>
            Mapped ({stats.mappedTrainees})
          </button>
          <button className={`btn-view-option ${activeTab === 'unmapped' ? 'active' : ''}`} 
                  onClick={() => setActiveTab('unmapped')}>
            Unmapped ({stats.unmappedTrainees})
          </button>
        </div>
      </div>

      <div className="search-filter">
        <input 
          type="text" 
          className="search-input" 
          placeholder="Search trainees by name, skills, or location..."
        />
        <select className="filter-select">
          <option value="">All Status</option>
          <option value="ready">Job Ready</option>
          <option value="training">In Training</option>
        </select>
      </div>

      <div className="trainees-grid">
        {trainees
          .filter(trainee => {
            if (activeTab === 'mapped') return trainee.matchedJobs.length > 0;
            if (activeTab === 'unmapped') return trainee.matchedJobs.length === 0;
            return true;
          })
          .map(trainee => (
            <div key={trainee.id} className="trainee-card">
              <div className="trainee-header">
                <div className="trainee-avatar">
                  {trainee.name.charAt(0)}
                </div>
                <div className="trainee-info">
                  <h4>{trainee.name}</h4>
                  <p className="trainee-email">{trainee.email}</p>
                  <div className="trainee-location">{trainee.location}</div>
                </div>
                <div className={`mapping-indicator ${trainee.matchedJobs.length > 0 ? 'mapped' : 'unmapped'}`}>
                  {trainee.matchedJobs.length > 0 ? 'Mapped' : 'Unmapped'}
                </div>
              </div>
              
              <div className="trainee-skills">
                {trainee.skills.map(skill => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
              
              <div className="trainee-stats">
                <div className="trainee-stat">
                  <span className="stat-label">Readiness Score</span>
                  <div className="score-progress">
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${trainee.score}%` }}></div>
                    </div>
                    <span className="score-value">{trainee.score}%</span>
                  </div>
                </div>
                <div className="trainee-stat">
                  <span className="stat-label">Matched Jobs</span>
                  <div className="matched-jobs-count">
                    <span className="match-count">{trainee.matchedJobs.length}</span>
                    {trainee.matchedJobs.length > 0 && (
                      <span className="best-match">
                        Best: {Math.max(...trainee.matchedJobs.map(j => j.matchScore))}%
                      </span>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="trainee-actions">
                <button 
                  className="btn-action btn-profile"
                  onClick={() => setSelectedTrainee(trainee)}
                >
                  View Profile
                </button>
                {trainee.matchedJobs.length > 0 ? (
                  <button className="btn-action btn-view-matches">
                    View Matches ({trainee.matchedJobs.length})
                  </button>
                ) : (
                  <button className="btn-action btn-find-matches">
                    Find Matches
                  </button>
                )}
              </div>
            </div>
          ))}
      </div>
    </div>
  );

  const handleCreateJob = () => {
    const newJobObj = {
      ...newJob,
      id: jobs.length + 1,
      matches: 0,
      filled: 0,
      status: 'active',
      postedDate: new Date().toISOString().split('T')[0]
    };
    setJobs([...jobs, newJobObj]);
    setActiveTab('jobs');
    setNewJob({
      title: '',
      department: '',
      location: '',
      openings: 1,
      requirements: '',
      skills: [],
      description: '',
      salary: '',
      expiryDate: ''
    });
  };

  const handleUpdateJob = (updatedJob) => {
    setJobs(jobs.map(job => job.id === updatedJob.id ? updatedJob : job));
    setSelectedJob(null);
    setIsEditMode(false);
    setActiveTab('jobs');
  };

  const handleDeleteJob = (jobId) => {
    if (window.confirm('Are you sure you want to delete this job? This action cannot be undone.')) {
      setJobs(jobs.filter(job => job.id !== jobId));
    }
  };

  const renderJobModal = () => {
    if (!selectedJob || isEditMode) return null;

    return (
      <div className="modal-overlay" onClick={() => setSelectedJob(null)}>
        <div className="modal-content" onClick={e => e.stopPropagation()}>
          <div className="modal-header">
            <h2>{selectedJob.title}</h2>
            <button className="modal-close" onClick={() => setSelectedJob(null)}>×</button>
          </div>
          
          <div className="modal-body">
            <div className="job-details-grid">
              <div className="job-detail">
                <span className="detail-label">Department:</span>
                <span className="detail-value">{selectedJob.department}</span>
              </div>
              <div className="job-detail">
                <span className="detail-label">Location:</span>
                <span className="detail-value">{selectedJob.location}</span>
              </div>
              <div className="job-detail">
                <span className="detail-label">Openings:</span>
                <span className="detail-value">{selectedJob.openings} ({selectedJob.filled} filled)</span>
              </div>
              <div className="job-detail">
                <span className="detail-label">Salary:</span>
                <span className="detail-value">{selectedJob.salary}</span>
              </div>
              <div className="job-detail">
                <span className="detail-label">Status:</span>
                <span className={`detail-value status-${selectedJob.status}`}>
                  {selectedJob.status === 'active' ? 'Active' : 'Inactive'}
                </span>
              </div>
              <div className="job-detail">
                <span className="detail-label">Posted:</span>
                <span className="detail-value">{selectedJob.postedDate}</span>
              </div>
              <div className="job-detail">
                <span className="detail-label">Expires:</span>
                <span className="detail-value">{selectedJob.expiryDate}</span>
              </div>
            </div>

            <div className="job-section">
              <h3>Job Description</h3>
              <p>{selectedJob.description}</p>
            </div>

            <div className="job-section">
              <h3>Requirements</h3>
              <p>{selectedJob.requirements}</p>
            </div>

            <div className="job-section">
              <h3>Required Skills</h3>
              <div className="skills-list">
                {selectedJob.skills.map(skill => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>

            <div className="job-section">
              <h3>Statistics</h3>
              <div className="job-stats">
                <div className="job-stat">
                  <span className="stat-label">Total Matches:</span>
                  <span className="stat-value">{selectedJob.matches}</span>
                </div>
                <div className="job-stat">
                  <span className="stat-label">Fill Rate:</span>
                  <span className="stat-value">
                    {Math.round((selectedJob.filled / selectedJob.openings) * 100)}%
                  </span>
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setSelectedJob(null)}>
                Close
              </button>
              <button className="btn-primary" onClick={() => {
                setIsEditMode(true);
                setActiveTab('createJob');
              }}>
                Edit Job
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderTraineeModal = () => {
    if (!selectedTrainee) return null;

    return (
      <div className="modal-overlay" onClick={() => setSelectedTrainee(null)}>
        <div className="modal-content" onClick={e => e.stopPropagation()}>
          <div className="modal-header">
            <h2>{selectedTrainee.name}'s Profile</h2>
            <button className="modal-close" onClick={() => setSelectedTrainee(null)}>×</button>
          </div>
          
          <div className="modal-body">
            <div className="trainee-profile-grid">
              <div className="profile-section">
                <div className="profile-header">
                  <div className="profile-avatar-large">
                    {selectedTrainee.name.charAt(0)}
                  </div>
                  <div className="profile-info">
                    <h3>{selectedTrainee.name}</h3>
                    <p className="profile-email">{selectedTrainee.email}</p>
                    <div className="profile-location">{selectedTrainee.location}</div>
                    <div className={`status-badge status-${selectedTrainee.status}`}>
                      {selectedTrainee.status === 'ready' ? 'Job Ready' : 'In Training'}
                    </div>
                  </div>
                </div>

                <div className="profile-details">
                  <div className="detail-row">
                    <span className="detail-label">Experience:</span>
                    <span className="detail-value">{selectedTrainee.experience}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Education:</span>
                    <span className="detail-value">{selectedTrainee.education}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Preferred Location:</span>
                    <span className="detail-value">{selectedTrainee.preferredLocation}</span>
                  </div>
                </div>
              </div>

              <div className="profile-section">
                <h3>Skills & Proficiencies</h3>
                <div className="skills-grid">
                  {selectedTrainee.skills.map(skill => (
                    <div key={skill} className="skill-progress-item">
                      <span className="skill-name">{skill}</span>
                      <div className="skill-progress">
                        <div className="progress-bar">
                          <div className="progress-fill" style={{ width: `${selectedTrainee.score - 10 + Math.random() * 20}%` }}></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="profile-section">
                <h3>Certifications</h3>
                <div className="certifications-list">
                  {selectedTrainee.certifications.map(cert => (
                    <div key={cert} className="certification-item">
                      {cert}
                    </div>
                  ))}
                </div>
              </div>

              <div className="profile-section">
                <h3>Evaluation Scores</h3>
                <div className="evaluations-list">
                  {selectedTrainee.evaluations.map(evalItem => (
                    <div key={`${evalItem.date}-${evalItem.type}`} className="evaluation-item">
                      <div className="evaluation-header">
                        <span className="evaluation-type">{evalItem.type}</span>
                        <span className="evaluation-date">{evalItem.date}</span>
                      </div>
                      <div className="evaluation-score">
                        <span className="score-value">{evalItem.score}%</span>
                        <div className="score-bar">
                          <div className="score-fill" style={{ width: `${evalItem.score}%` }}></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="profile-section">
                <h3>Matched Jobs ({selectedTrainee.matchedJobs.length})</h3>
                {selectedTrainee.matchedJobs.length > 0 ? (
                  <div className="matched-jobs-list">
                    {selectedTrainee.matchedJobs.map(match => {
                      const job = jobs.find(j => j.id === match.id);
                      return (
                        <div key={match.id} className="matched-job-item">
                          <div className="job-title">{job?.title || match.title}</div>
                          <div className="job-match-details">
                            <span className="match-score">{match.matchScore}% Match</span>
                            <span className="job-department">{job?.department}</span>
                            <span className="job-location">{job?.location}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="no-matches">No job matches yet</p>
                )}
              </div>
            </div>

            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setSelectedTrainee(null)}>
                Close
              </button>
              <button className="btn-primary">
                Generate AI Recommendations
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboard();
      case 'jobs':
        return renderJobManagement();
      case 'createJob':
        return renderCreateJob();
      case 'trainees':
      case 'mapped':
      case 'unmapped':
        return renderTraineesList();
      default:
        return renderDashboard();
    }
  };

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'jobs', label: 'Job Management', icon: '💼' },
    { id: 'trainees', label: 'Trainees List', icon: '👥' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'reports', label: 'Reports', icon: '📋' },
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
        
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
          margin-bottom: 30px;
        }
        
        .stat-card {
          background: white;
          padding: 24px;
          border-radius: 12px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          display: flex;
          align-items: center;
          gap: 20px;
          border-left: 4px solid #667eea;
        }
        
        .stat-icon {
          font-size: 32px;
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }
        
        .stat-content h3 {
          font-size: 14px;
          color: #6b7280;
          margin-bottom: 8px;
          font-weight: 500;
        }
        
        .stat-value {
          font-size: 32px;
          font-weight: 700;
          color: #111827;
          margin-bottom: 4px;
        }
        
        .stat-change {
          font-size: 12px;
          color: #10b981;
          font-weight: 500;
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
        
        .data-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 10px;
        }
        
        .data-table th {
          text-align: left;
          padding: 12px 16px;
          background: #f9fafb;
          color: #6b7280;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          border-bottom: 1px solid #e5e7eb;
        }
        
        .data-table td {
          padding: 16px;
          border-bottom: 1px solid #f3f4f6;
          color: #374151;
          font-size: 14px;
        }
        
        .data-table tr:hover {
          background: #f9fafb;
        }
        
        .score-badge {
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }
        
        .score-high {
          background: #d1fae5;
          color: #065f46;
        }
        
        .score-medium {
          background: #fef3c7;
          color: #92400e;
        }
        
        .score-low {
          background: #fee2e2;
          color: #991b1b;
        }
        
        .status-badge {
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }
        
        .status-pending {
          background: #fef3c7;
          color: #92400e;
        }
        
        .status-approved {
          background: #d1fae5;
          color: #065f46;
        }
        
        .status-rejected {
          background: #fee2e2;
          color: #991b1b;
        }
        
        .status-active {
          background: #dbeafe;
          color: #1e40af;
        }
        
        .status-inactive {
          background: #e5e7eb;
          color: #6b7280;
        }
        
        .status-ready {
          background: #d1fae5;
          color: #065f46;
        }
        
        .status-training {
          background: #fef3c7;
          color: #92400e;
        }
        
        .skills-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .skill-item {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        
        .skill-name {
          font-size: 14px;
          color: #374151;
          font-weight: 500;
        }
        
        .skill-meta {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          color: #6b7280;
        }
        
        .skill-bar {
          height: 8px;
          background: #e5e7eb;
          border-radius: 4px;
          overflow: hidden;
        }
        
        .skill-fill {
          height: 100%;
          background: linear-gradient(90deg, #667eea, #764ba2);
          border-radius: 4px;
        }
        
        .skill-demand {
          width: 60px;
          text-align: right;
          font-size: 12px;
          font-weight: 600;
          color: #6b7280;
        }
        
        .distribution-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
          margin-top: 20px;
        }
        
        .distribution-item {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        
        .distribution-label {
          font-size: 14px;
          color: #374151;
          font-weight: 500;
        }
        
        .distribution-bar {
          height: 8px;
          background: #e5e7eb;
          border-radius: 4px;
          overflow: hidden;
        }
        
        .distribution-fill {
          height: 100%;
          background: linear-gradient(90deg, #10b981, #34d399);
          border-radius: 4px;
        }
        
        .distribution-value {
          font-size: 14px;
          color: #6b7280;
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
        
        .btn-action {
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          border: none;
          margin-right: 8px;
        }
        
        .btn-view {
          background: #dbeafe;
          color: #1e40af;
        }
        
        .btn-edit {
          background: #fef3c7;
          color: #92400e;
        }
        
        .btn-delete {
          background: #fee2e2;
          color: #991b1b;
        }
        
        .btn-match {
          background: #a7f3d0;
          color: #065f46;
        }
        
        .btn-profile {
          background: #e0e7ff;
          color: #3730a3;
        }
        
        .btn-find-matches {
          background: #dbeafe;
          color: #1e40af;
        }
        
        .btn-view-matches {
          background: #a7f3d0;
          color: #065f46;
        }
        
        .form-card {
          background: white;
          padding: 32px;
          border-radius: 12px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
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
          padding-top: 20px;
          border-top: 1px solid #e5e7eb;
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
        
        .trainees-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 24px;
        }
        
        .trainee-card {
          background: white;
          padding: 24px;
          border-radius: 12px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .trainee-header {
          display: flex;
          align-items: center;
          margin-bottom: 20px;
          gap: 16px;
        }
        
        .trainee-avatar {
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
          font-size: 18px;
        }
        
        .trainee-info {
          flex: 1;
        }
        
        .trainee-info h4 {
          font-size: 16px;
          color: #111827;
          margin-bottom: 4px;
          font-weight: 600;
        }
        
        .trainee-email {
          color: #6b7280;
          font-size: 14px;
          margin-bottom: 4px;
        }
        
        .trainee-location {
          font-size: 14px;
          color: #374151;
          font-weight: 500;
        }
        
        .mapping-indicator {
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }
        
        .mapping-indicator.mapped {
          background: #d1fae5;
          color: #065f46;
        }
        
        .mapping-indicator.unmapped {
          background: #fee2e2;
          color: #991b1b;
        }
        
        .trainee-skills {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 20px;
        }
        
        .skill-tag {
          padding: 4px 12px;
          background: #f3f4f6;
          border-radius: 20px;
          font-size: 12px;
          color: #374151;
        }
        
        .trainee-stats {
          margin-bottom: 20px;
        }
        
        .trainee-stat {
          margin-bottom: 16px;
        }
        
        .stat-label {
          display: block;
          font-size: 12px;
          color: #6b7280;
          margin-bottom: 8px;
        }
        
        .score-progress {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .progress-bar {
          flex: 1;
          height: 8px;
          background: #e5e7eb;
          border-radius: 4px;
          overflow: hidden;
        }
        
        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #667eea, #764ba2);
          border-radius: 4px;
        }
        
        .score-value {
          font-size: 14px;
          font-weight: 600;
          color: #111827;
          min-width: 40px;
        }
        
        .matched-jobs-count {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .match-count {
          font-size: 24px;
          font-weight: 700;
          color: #111827;
        }
        
        .best-match {
          font-size: 12px;
          color: #10b981;
          font-weight: 600;
        }
        
        .trainee-actions {
          display: flex;
          gap: 12px;
        }
        
        .search-filter {
          display: flex;
          gap: 12px;
          margin-bottom: 24px;
        }
        
        .search-input {
          flex: 1;
          padding: 12px 16px;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          font-size: 14px;
        }
        
        .filter-select {
          padding: 12px 16px;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          font-size: 14px;
          background: white;
          color: #374151;
        }
        
        .view-options {
          display: flex;
          gap: 8px;
        }
        
        .btn-view-option {
          padding: 8px 16px;
          background: white;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          font-size: 14px;
          color: #374151;
          cursor: pointer;
        }
        
        .btn-view-option.active {
          background: #667eea;
          color: white;
          border-color: #667eea;
        }
        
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
        }
        
        .modal-content {
          background: white;
          border-radius: 12px;
          width: 90%;
          max-width: 900px;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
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
        
        .job-details-grid, .trainee-profile-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
          margin-bottom: 30px;
        }
        
        .job-detail, .detail-row {
          display: flex;
          justify-content: space-between;
          padding: 12px 0;
          border-bottom: 1px solid #f3f4f6;
        }
        
        .detail-label {
          font-size: 14px;
          color: #6b7280;
          font-weight: 500;
        }
        
        .detail-value {
          font-size: 14px;
          color: #111827;
          font-weight: 500;
        }
        
        .job-section, .profile-section {
          margin-bottom: 24px;
        }
        
        .job-section h3, .profile-section h3 {
          font-size: 18px;
          color: #111827;
          margin-bottom: 16px;
          font-weight: 600;
        }
        
        .job-section p {
          color: #6b7280;
          line-height: 1.6;
          margin-bottom: 12px;
        }
        
        .job-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 20px;
        }
        
        .job-stat {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        
        .job-stat .stat-label {
          font-size: 12px;
          color: #6b7280;
        }
        
        .job-stat .stat-value {
          font-size: 24px;
          font-weight: 700;
          color: #111827;
        }
        
        .modal-actions {
          display: flex;
          gap: 12px;
          justify-content: flex-end;
          padding-top: 24px;
          border-top: 1px solid #e5e7eb;
        }
        
        .profile-header {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 24px;
        }
        
        .profile-avatar-large {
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
        
        .profile-info h3 {
          font-size: 24px;
          color: #111827;
          margin-bottom: 8px;
          font-weight: 600;
        }
        
        .profile-email {
          color: #6b7280;
          margin-bottom: 8px;
        }
        
        .profile-location {
          color: #374151;
          font-weight: 500;
          margin-bottom: 12px;
        }
        
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 16px;
        }
        
        .skill-progress-item {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        
        .skill-progress {
          height: 8px;
          background: #e5e7eb;
          border-radius: 4px;
          overflow: hidden;
        }
        
        .certifications-list, .evaluations-list, .matched-jobs-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .certification-item {
          padding: 12px;
          background: #f9fafb;
          border-radius: 8px;
          color: #374151;
        }
        
        .evaluation-item {
          padding: 16px;
          background: #f9fafb;
          border-radius: 8px;
        }
        
        .evaluation-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 12px;
        }
        
        .evaluation-type {
          font-weight: 600;
          color: #111827;
        }
        
        .evaluation-date {
          color: #6b7280;
          font-size: 12px;
        }
        
        .evaluation-score {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .score-bar {
          flex: 1;
          height: 8px;
          background: #e5e7eb;
          border-radius: 4px;
          overflow: hidden;
        }
        
        .score-fill {
          height: 100%;
          background: linear-gradient(90deg, #10b981, #34d399);
          border-radius: 4px;
        }
        
        .matched-job-item {
          padding: 16px;
          background: #f9fafb;
          border-radius: 8px;
          border-left: 4px solid #667eea;
        }
        
        .job-title {
          font-weight: 600;
          color: #111827;
          margin-bottom: 8px;
        }
        
        .job-match-details {
          display: flex;
          gap: 16px;
          font-size: 12px;
          color: #6b7280;
        }
        
        .match-score {
          color: #10b981;
          font-weight: 600;
        }
        
        .no-matches {
          color: #6b7280;
          text-align: center;
          padding: 24px;
          background: #f9fafb;
          border-radius: 8px;
        }
        
        @media (max-width: 1024px) {
          .content-grid,
          .form-row,
          .job-details-grid,
          .trainee-profile-grid {
            grid-template-columns: 1fr;
          }
          
          .trainees-grid {
            grid-template-columns: 1fr;
          }
        }
        
        @media (max-width: 768px) {
          .main-content {
            padding: 20px;
          }
          
          .stats-grid {
            grid-template-columns: 1fr;
          }
          
          .section-header {
            flex-direction: column;
            gap: 16px;
            align-items: stretch;
          }
          
          .search-filter {
            flex-direction: column;
          }
          
          .trainee-actions {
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
            <h1>HR Dashboard</h1>
            <div className="header-subtitle">
              Welcome back, {userData?.name || 'HR Manager'} | Talent Management & Job Allocation
            </div>
          </div>
          <div className="header-actions">
            <button className="btn-primary" onClick={() => {
              // Generate report functionality
              alert('Report generation started. Check reports section.');
            }}>
              Generate Report
            </button>
          </div>
        </div>
        
        {renderContent()}
      </div>
      
      {renderJobModal()}
      {renderTraineeModal()}
    </div>
  );
}

export default DashboardHR;