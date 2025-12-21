import React, { useState } from 'react';
import Sidebar from './Sidebar';

function DashboardManager({ userData, onLogout }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedJobProfile, setSelectedJobProfile] = useState(null);
  const [selectedTrainee, setSelectedTrainee] = useState(null);
  const [showTopN, setShowTopN] = useState(5);

  // Mock data
  const jobProfiles = [
    {
      id: 1,
      title: "Frontend Developer",
      location: "New York",
      projects: 8,
      requiredSkills: ["React", "JavaScript", "CSS", "TypeScript"],
      totalTrainees: 45,
      matchingTrainees: 32,
      locationMatches: 28,
      skillMatches: 35,
      completeMatches: 25,
      matchPercentage: 71.1,
      topMatches: [
        { id: 101, name: "John Smith", matchScore: 94, location: "New York", skills: ["React", "JavaScript", "CSS"] },
        { id: 102, name: "Emma Wilson", matchScore: 92, location: "Boston", skills: ["React", "TypeScript"] },
        { id: 103, name: "Mike Chen", matchScore: 89, location: "New York", skills: ["JavaScript", "CSS"] },
        { id: 104, name: "Sarah Johnson", matchScore: 87, location: "New York", skills: ["React", "JavaScript"] },
        { id: 105, name: "David Lee", matchScore: 85, location: "Chicago", skills: ["React", "CSS"] },
        { id: 106, name: "Lisa Wang", matchScore: 84, location: "New York", skills: ["JavaScript", "TypeScript"] },
        { id: 107, name: "Tom Brown", matchScore: 82, location: "New York", skills: ["React"] },
        { id: 108, name: "Anna Davis", matchScore: 81, location: "Boston", skills: ["React", "CSS"] },
        { id: 109, name: "James Miller", matchScore: 79, location: "New York", skills: ["JavaScript"] },
        { id: 110, name: "Maria Garcia", matchScore: 77, location: "New York", skills: ["CSS"] }
      ]
    },
    {
      id: 2,
      title: "Data Scientist",
      location: "San Francisco",
      projects: 5,
      requiredSkills: ["Python", "Machine Learning", "SQL", "Statistics"],
      totalTrainees: 32,
      matchingTrainees: 24,
      locationMatches: 18,
      skillMatches: 26,
      completeMatches: 16,
      matchPercentage: 66.7
    }
  ];

  const trainees = [
    {
      id: 101,
      name: "John Smith",
      email: "john.smith@example.com",
      location: "New York",
      skills: ["React", "JavaScript", "CSS", "Node.js"],
      projectsMatched: 8,
      totalProjects: 12,
      matchRate: 66.7,
      status: "Job Ready",
      joinedDate: "2024-01-15"
    },
    {
      id: 102,
      name: "Emma Wilson",
      email: "emma.wilson@example.com",
      location: "Boston",
      skills: ["React", "TypeScript", "UI/UX"],
      projectsMatched: 6,
      totalProjects: 10,
      matchRate: 60.0,
      status: "Needs Training",
      joinedDate: "2024-02-10"
    }
  ];

  const projects = [
    { id: 1, name: "E-commerce Platform", skills: ["React", "Node.js", "MongoDB"], trainees: 15 },
    { id: 2, name: "Data Analytics Dashboard", skills: ["Python", "React", "D3.js"], trainees: 12 },
    { id: 3, name: "Mobile Banking App", skills: ["React Native", "Java", "Spring Boot"], trainees: 18 }
  ];

  const renderOverview = () => (
    <div className="overview">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>Total Trainees</h3>
            <div className="stat-value">156</div>
            <div className="stat-trend">↑ 12% from last month</div>
            <div className="stat-detail">
              <span>Mapped: 124</span>
              <span>Unmapped: 32</span>
            </div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Active Projects</h3>
            <div className="stat-value">24</div>
            <div className="stat-trend">↑ 3 new this month</div>
            <div className="stat-detail">
              <span>Completed: 8</span>
              <span>In Progress: 16</span>
            </div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">🎯</div>
          <div className="stat-content">
            <h3>Overall Match Rate</h3>
            <div className="stat-value">78.5%</div>
            <div className="stat-trend">↑ 5.2% from last quarter</div>
            <div className="stat-detail">
              <span>High Match: 68</span>
              <span>Medium: 56</span>
            </div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">📍</div>
          <div className="stat-content">
            <h3>Locations</h3>
            <div className="stat-value">8</div>
            <div className="stat-trend">Active locations</div>
            <div className="stat-detail">
              <span>NY: 45</span>
              <span>SF: 32</span>
              <span>Boston: 28</span>
            </div>
          </div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Projects by Skills Demand</h3>
          <div className="skills-chart">
            {projects.map((project, index) => (
              <div key={project.id} className="project-skill-row">
                <div className="project-name">{project.name}</div>
                <div className="skill-tags">
                  {project.skills.map((skill, idx) => (
                    <span key={idx} className="skill-tag">{skill}</span>
                  ))}
                </div>
                <div className="trainee-count">{project.trainees} trainees</div>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <h3>Matching Distribution</h3>
          <div className="matching-stats">
            <div className="match-category">
              <div className="category-header">
                <span>Location Match Only</span>
                <span className="count">45</span>
              </div>
              <div className="category-bar">
                <div className="bar-fill" style={{ width: '65%' }}></div>
              </div>
            </div>
            <div className="match-category">
              <div className="category-header">
                <span>Skills Match Only</span>
                <span className="count">38</span>
              </div>
              <div className="category-bar">
                <div className="bar-fill" style={{ width: '55%' }}></div>
              </div>
            </div>
            <div className="match-category">
              <div className="category-header">
                <span>Complete Match</span>
                <span className="count">68</span>
              </div>
              <div className="category-bar">
                <div className="bar-fill" style={{ width: '75%' }}></div>
              </div>
            </div>
            <div className="match-category">
              <div className="category-header">
                <span>No Match</span>
                <span className="count">5</span>
              </div>
              <div className="category-bar">
                <div className="bar-fill" style={{ width: '10%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <h3>Quick Actions</h3>
        <div className="action-buttons">
          <button className="action-btn" onClick={() => setActiveTab('job-profiles')}>
            <span>📋</span>
            View Job Profiles
          </button>
          <button className="action-btn" onClick={() => setActiveTab('reports')}>
            <span>📊</span>
            Generate Report
          </button>
          <button className="action-btn" onClick={() => setActiveTab('trainees')}>
            <span>👥</span>
            Manage Trainees
          </button>
        </div>
      </div>
    </div>
  );

  const renderJobProfiles = () => (
    <div className="job-profiles">
      <div className="section-header">
        <h2>Job Profiles ({jobProfiles.length})</h2>
        <div className="filter-options">
          <input type="text" placeholder="Search job profiles..." className="search-input" />
          <select className="filter-select">
            <option>All Locations</option>
            <option>New York</option>
            <option>San Francisco</option>
            <option>Boston</option>
          </select>
        </div>
      </div>

      <div className="job-profiles-grid">
        {jobProfiles.map((profile) => (
          <div key={profile.id} className="job-profile-card" onClick={() => setSelectedJobProfile(profile)}>
            <div className="profile-header">
              <h3>{profile.title}</h3>
              <span className="location-tag">{profile.location}</span>
            </div>
            <div className="profile-stats">
              <div className="stat-row">
                <span className="stat-label">Projects:</span>
                <span className="stat-value">{profile.projects}</span>
              </div>
              <div className="stat-row">
                <span className="stat-label">Trainees Matched:</span>
                <span className="stat-value">{profile.matchingTrainees}/{profile.totalTrainees}</span>
              </div>
              <div className="stat-row">
                <span className="stat-label">Match Rate:</span>
                <span className="stat-value highlight">{profile.matchPercentage}%</span>
              </div>
            </div>
            <div className="skills-container">
              <h4>Required Skills:</h4>
              <div className="skills-list">
                {profile.requiredSkills.map((skill, index) => (
                  <span key={index} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
            <div className="matching-breakdown">
              <div className="breakdown-item">
                <div className="breakdown-label">📍 Location Match</div>
                <div className="breakdown-value">{profile.locationMatches}</div>
              </div>
              <div className="breakdown-item">
                <div className="breakdown-label">💼 Skills Match</div>
                <div className="breakdown-value">{profile.skillMatches}</div>
              </div>
              <div className="breakdown-item">
                <div className="breakdown-label">✅ Complete Match</div>
                <div className="breakdown-value">{profile.completeMatches}</div>
              </div>
            </div>
            <button className="view-details-btn">View Details</button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTrainees = () => (
    <div className="trainees">
      <div className="section-header">
        <h2>All Trainees ({trainees.length})</h2>
        <div className="filter-options">
          <input type="text" placeholder="Search trainees..." className="search-input" />
          <select className="filter-select">
            <option>All Status</option>
            <option>Job Ready</option>
            <option>Needs Training</option>
            <option>Not Ready</option>
          </select>
          <select className="filter-select">
            <option>All Locations</option>
            <option>New York</option>
            <option>San Francisco</option>
            <option>Boston</option>
          </select>
        </div>
      </div>

      <div className="trainees-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Location</th>
              <th>Skills</th>
              <th>Projects Matched</th>
              <th>Match Rate</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {trainees.map((trainee) => (
              <tr key={trainee.id} onClick={() => setSelectedTrainee(trainee)}>
                <td>
                  <div className="trainee-info">
                    <div className="avatar">{trainee.name.charAt(0)}</div>
                    <div>
                      <div className="name">{trainee.name}</div>
                      <div className="email">{trainee.email}</div>
                    </div>
                  </div>
                </td>
                <td>{trainee.location}</td>
                <td>
                  <div className="skills-preview">
                    {trainee.skills.slice(0, 2).map((skill, idx) => (
                      <span key={idx} className="skill-tag small">{skill}</span>
                    ))}
                    {trainee.skills.length > 2 && (
                      <span className="more-skills">+{trainee.skills.length - 2}</span>
                    )}
                  </div>
                </td>
                <td>{trainee.projectsMatched}/{trainee.totalProjects}</td>
                <td>
                  <div className="match-rate-cell">
                    <div className="match-rate-bar">
                      <div className="match-rate-fill" style={{ width: `${trainee.matchRate}%` }}></div>
                    </div>
                    <span>{trainee.matchRate}%</span>
                  </div>
                </td>
                <td>
                  <span className={`status-badge status-${trainee.status.toLowerCase().replace(' ', '-')}`}>
                    {trainee.status}
                  </span>
                </td>
                <td>
                  <button className="btn-view" onClick={(e) => {
                    e.stopPropagation();
                    setSelectedTrainee(trainee);
                  }}>View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderReports = () => (
    <div className="reports">
      <div className="section-header">
        <h2>Reports Generation</h2>
        <div className="report-controls">
          <select className="filter-select">
            <option>All Departments</option>
            <option>Technology</option>
            <option>Analytics</option>
            <option>Design</option>
          </select>
          <input type="date" className="date-input" />
          <input type="date" className="date-input" />
        </div>
      </div>

      <div className="report-types">
        <div className="report-card">
          <div className="report-icon">📋</div>
          <h3>Trainee Match Report</h3>
          <p>Detailed report of all trainees and their project matches</p>
          <button className="generate-btn">Generate Report</button>
        </div>
        
        <div className="report-card">
          <div className="report-icon">📊</div>
          <h3>Skill Gap Analysis</h3>
          <p>Analysis of skill gaps across departments</p>
          <button className="generate-btn">Generate Report</button>
        </div>
        
        <div className="report-card">
          <div className="report-icon">📍</div>
          <h3>Location Distribution</h3>
          <p>Trainee distribution across locations</p>
          <button className="generate-btn">Generate Report</button>
        </div>
        
        <div className="report-card">
          <div className="report-icon">💼</div>
          <h3>Project Allocation</h3>
          <p>Current project-trainee allocation status</p>
          <button className="generate-btn">Generate Report</button>
        </div>
      </div>

      <div className="recent-reports">
        <h3>Recent Reports</h3>
        <div className="reports-list">
          <div className="report-item">
            <div className="report-info">
              <h4>Q4 2024 Match Analysis</h4>
              <p>Generated on Dec 15, 2024</p>
            </div>
            <div className="report-actions">
              <button className="btn-view">View</button>
              <button className="btn-download">Download</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const JobProfileModal = ({ profile, onClose }) => (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{profile.title}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        
        <div className="modal-body">
          <div className="modal-section">
            <h3>Project Details</h3>
            <div className="project-details-grid">
              <div className="detail-card">
                <div className="detail-label">Location</div>
                <div className="detail-value">{profile.location}</div>
              </div>
              <div className="detail-card">
                <div className="detail-label">Active Projects</div>
                <div className="detail-value">{profile.projects}</div>
              </div>
              <div className="detail-card">
                <div className="detail-label">Required Skills</div>
                <div className="detail-value skills-list">
                  {profile.requiredSkills.map((skill, idx) => (
                    <span key={idx} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="modal-section">
            <h3>Matching Statistics</h3>
            <div className="match-stats-grid">
              <div className="match-stat">
                <div className="stat-number">{profile.totalTrainees}</div>
                <div className="stat-label">Total Trainees</div>
              </div>
              <div className="match-stat">
                <div className="stat-number">{profile.matchingTrainees}</div>
                <div className="stat-label">Matching Trainees</div>
              </div>
              <div className="match-stat">
                <div className="stat-number">{profile.locationMatches}</div>
                <div className="stat-label">Location Matches</div>
              </div>
              <div className="match-stat">
                <div className="stat-number">{profile.skillMatches}</div>
                <div className="stat-label">Skill Matches</div>
              </div>
              <div className="match-stat">
                <div className="stat-number">{profile.completeMatches}</div>
                <div className="stat-label">Complete Matches</div>
              </div>
              <div className="match-stat highlight">
                <div className="stat-number">{profile.matchPercentage}%</div>
                <div className="stat-label">Overall Match Rate</div>
              </div>
            </div>
          </div>

          <div className="modal-section">
            <div className="section-header">
              <h3>Top Matching Trainees</h3>
              <div className="toggle-buttons">
                <button 
                  className={`toggle-btn ${showTopN === 5 ? 'active' : ''}`}
                  onClick={() => setShowTopN(5)}
                >
                  Top 5
                </button>
                <button 
                  className={`toggle-btn ${showTopN === 10 ? 'active' : ''}`}
                  onClick={() => setShowTopN(10)}
                >
                  Top 10
                </button>
              </div>
            </div>
            
            <div className="top-matches-table">
              <table>
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Name</th>
                    <th>Location</th>
                    <th>Skills</th>
                    <th>Match Score</th>
                  </tr>
                </thead>
                <tbody>
                  {profile.topMatches.slice(0, showTopN).map((match, index) => (
                    <tr key={match.id}>
                      <td>
                        <span className={`rank-badge rank-${index + 1}`}>
                          {index + 1}
                        </span>
                      </td>
                      <td>{match.name}</td>
                      <td>{match.location}</td>
                      <td>
                        <div className="match-skills">
                          {match.skills.map((skill, idx) => (
                            <span key={idx} className="skill-tag small">{skill}</span>
                          ))}
                        </div>
                      </td>
                      <td>
                        <div className="score-cell">
                          <div className="score-bar">
                            <div className="score-fill" style={{ width: `${match.matchScore}%` }}></div>
                          </div>
                          <span className="score-value">{match.matchScore}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
        <div className="modal-actions">
          <button className="btn-primary">Generate Detailed Report</button>
          <button className="btn-secondary" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );

  const TraineeModal = ({ trainee, onClose }) => (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div className="trainee-header">
            <div className="avatar-large">{trainee.name.charAt(0)}</div>
            <div>
              <h2>{trainee.name}</h2>
              <p>{trainee.email} • {trainee.location}</p>
            </div>
          </div>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        
        <div className="modal-body">
          <div className="trainee-stats">
            <div className="stat-card">
              <div className="stat-value">{trainee.projectsMatched}</div>
              <div className="stat-label">Projects Matched</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{trainee.totalProjects}</div>
              <div className="stat-label">Total Projects</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{trainee.matchRate}%</div>
              <div className="stat-label">Match Rate</div>
            </div>
          </div>

          <div className="modal-section">
            <h3>Skills</h3>
            <div className="skills-list">
              {trainee.skills.map((skill, idx) => (
                <span key={idx} className="skill-tag large">{skill}</span>
              ))}
            </div>
          </div>

          <div className="modal-section">
            <h3>Matching Projects</h3>
            <div className="matching-projects">
              {projects.map(project => (
                <div key={project.id} className="project-match-card">
                  <div className="project-info">
                    <h4>{project.name}</h4>
                    <div className="project-skills">
                      {project.skills.map((skill, idx) => (
                        <span key={idx} className="skill-tag small">{skill}</span>
                      ))}
                    </div>
                  </div>
                  <div className="match-info">
                    <div className="match-score">
                      <div className="score-label">Match Score</div>
                      <div className="score-value">78%</div>
                    </div>
                    <button className="btn-view-match">View Details</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="modal-actions">
          <button className="btn-primary">Download Profile Report</button>
          <button className="btn-secondary" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );

  const sidebarItems = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'job-profiles', label: 'Job Profiles', icon: '💼' },
    { id: 'trainees', label: 'Trainees', icon: '👥' },
    { id: 'approvals', label: 'Approvals', icon: '✅' },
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
        
        /* Stats Grid */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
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
          font-size: 28px;
          font-weight: 700;
          color: #111827;
          margin-bottom: 4px;
        }
        
        .stat-trend {
          font-size: 12px;
          color: #10b981;
          font-weight: 500;
          margin-bottom: 8px;
        }
        
        .stat-detail {
          display: flex;
          gap: 12px;
          font-size: 12px;
          color: #6b7280;
        }
        
        /* Charts Grid */
        .charts-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          margin-bottom: 30px;
        }
        
        .chart-card {
          background: white;
          padding: 24px;
          border-radius: 12px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .chart-card h3 {
          font-size: 18px;
          color: #111827;
          margin-bottom: 20px;
          font-weight: 600;
        }
        
        /* Skills Chart */
        .skills-chart {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        
        .project-skill-row {
          display: flex;
          align-items: center;
          padding: 12px 0;
          border-bottom: 1px solid #e5e7eb;
        }
        
        .project-name {
          width: 180px;
          font-weight: 500;
          color: #111827;
        }
        
        .skill-tags {
          flex: 1;
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        
        .skill-tag {
          background: #dbeafe;
          color: #1e40af;
          padding: 4px 12px;
          border-radius: 16px;
          font-size: 12px;
          font-weight: 500;
        }
        
        .skill-tag.small {
          padding: 2px 8px;
          font-size: 11px;
        }
        
        .skill-tag.large {
          padding: 8px 16px;
          font-size: 14px;
        }
        
        .trainee-count {
          width: 100px;
          text-align: right;
          color: #6b7280;
          font-weight: 500;
        }
        
        /* Matching Stats */
        .matching-stats {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        
        .match-category {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        
        .category-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .category-header span {
          font-size: 14px;
          color: #374151;
          font-weight: 500;
        }
        
        .count {
          color: #111827;
          font-weight: 600;
        }
        
        .category-bar {
          height: 8px;
          background: #e5e7eb;
          border-radius: 4px;
          overflow: hidden;
        }
        
        .bar-fill {
          height: 100%;
          border-radius: 4px;
          background: linear-gradient(90deg, #667eea, #764ba2);
        }
        
        /* Job Profiles */
        .job-profiles-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 20px;
          margin-top: 20px;
        }
        
        .job-profile-card {
          background: white;
          padding: 24px;
          border-radius: 12px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        
        .job-profile-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }
        
        .profile-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 16px;
        }
        
        .profile-header h3 {
          font-size: 18px;
          color: #111827;
          margin: 0;
        }
        
        .location-tag {
          background: #d1fae5;
          color: #065f46;
          padding: 4px 12px;
          border-radius: 16px;
          font-size: 12px;
          font-weight: 500;
        }
        
        .profile-stats {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-bottom: 16px;
        }
        
        .stat-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .stat-label {
          font-size: 12px;
          color: #6b7280;
        }
        
        .stat-value {
          font-size: 14px;
          color: #111827;
          font-weight: 600;
        }
        
        .stat-value.highlight {
          color: #10b981;
        }
        
        .skills-container {
          margin-bottom: 16px;
        }
        
        .skills-container h4 {
          font-size: 14px;
          color: #374151;
          margin-bottom: 8px;
          font-weight: 500;
        }
        
        .skills-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        
        .matching-breakdown {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-bottom: 16px;
        }
        
        .breakdown-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px;
          background: #f9fafb;
          border-radius: 6px;
        }
        
        .breakdown-label {
          font-size: 12px;
          color: #6b7280;
        }
        
        .breakdown-value {
          font-size: 14px;
          font-weight: 600;
          color: #111827;
        }
        
        .view-details-btn {
          width: 100%;
          padding: 12px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
        }
        
        /* Trainees Table */
        .trainees-table {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          margin-top: 20px;
        }
        
        .trainees-table table {
          width: 100%;
          border-collapse: collapse;
        }
        
        .trainees-table th {
          padding: 16px;
          text-align: left;
          background: #f9fafb;
          color: #374151;
          font-weight: 600;
          border-bottom: 1px solid #e5e7eb;
        }
        
        .trainees-table td {
          padding: 16px;
          border-bottom: 1px solid #e5e7eb;
        }
        
        .trainees-table tbody tr {
          cursor: pointer;
          transition: background-color 0.2s;
        }
        
        .trainees-table tbody tr:hover {
          background-color: #f9fafb;
        }
        
        .trainee-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .avatar {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
        }
        
        .trainee-info .name {
          font-weight: 600;
          color: #111827;
        }
        
        .trainee-info .email {
          font-size: 12px;
          color: #6b7280;
        }
        
        .skills-preview {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        
        .more-skills {
          font-size: 11px;
          color: #6b7280;
        }
        
        .match-rate-cell {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .match-rate-bar {
          flex: 1;
          height: 6px;
          background: #e5e7eb;
          border-radius: 3px;
          overflow: hidden;
        }
        
        .match-rate-fill {
          height: 100%;
          background: linear-gradient(90deg, #10b981, #34d399);
          border-radius: 3px;
        }
        
        .status-badge {
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }
        
        .status-job-ready {
          background: #d1fae5;
          color: #065f46;
        }
        
        .status-needs-training {
          background: #fef3c7;
          color: #92400e;
        }
        
        .status-not-ready {
          background: #fee2e2;
          color: #991b1b;
        }
        
        /* Reports */
        .report-types {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
          margin-top: 20px;
        }
        
        .report-card {
          background: white;
          padding: 24px;
          border-radius: 12px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          text-align: center;
        }
        
        .report-icon {
          font-size: 48px;
          margin-bottom: 16px;
        }
        
        .report-card h3 {
          font-size: 18px;
          color: #111827;
          margin-bottom: 8px;
        }
        
        .report-card p {
          color: #6b7280;
          margin-bottom: 20px;
          font-size: 14px;
        }
        
        .generate-btn {
          width: 100%;
          padding: 12px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          border-radius: 6px;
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
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 20px;
        }
        
        .modal-content {
          background: white;
          border-radius: 16px;
          width: 90%;
          max-width: 1000px;
          max-height: 90vh;
          overflow-y: auto;
        }
        
        .modal-header {
          padding: 24px;
          border-bottom: 1px solid #e5e7eb;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .modal-header h2 {
          margin: 0;
          color: #111827;
        }
        
        .modal-close {
          background: none;
          border: none;
          font-size: 24px;
          cursor: pointer;
          color: #6b7280;
        }
        
        .modal-body {
          padding: 24px;
        }
        
        .modal-section {
          margin-bottom: 32px;
        }
        
        .modal-section h3 {
          font-size: 18px;
          color: #111827;
          margin-bottom: 16px;
        }
        
        .project-details-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
        }
        
        .detail-card {
          background: #f9fafb;
          padding: 16px;
          border-radius: 8px;
        }
        
        .detail-label {
          font-size: 12px;
          color: #6b7280;
          margin-bottom: 4px;
        }
        
        .detail-value {
          font-size: 16px;
          color: #111827;
          font-weight: 600;
        }
        
        .match-stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 16px;
        }
        
        .match-stat {
          text-align: center;
          padding: 16px;
          background: #f9fafb;
          border-radius: 8px;
        }
        
        .match-stat.highlight {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }
        
        .match-stat.highlight .stat-number {
          color: white;
        }
        
        .match-stat.highlight .stat-label {
          color: rgba(255, 255, 255, 0.9);
        }
        
        .stat-number {
          font-size: 24px;
          font-weight: 700;
          color: #111827;
          margin-bottom: 4px;
        }
        
        .stat-label {
          font-size: 12px;
          color: #6b7280;
        }
        
        .top-matches-table {
          overflow-x: auto;
        }
        
        .top-matches-table table {
          width: 100%;
          border-collapse: collapse;
        }
        
        .top-matches-table th {
          padding: 12px;
          background: #f9fafb;
          color: #374151;
          font-weight: 600;
          text-align: left;
        }
        
        .top-matches-table td {
          padding: 12px;
          border-bottom: 1px solid #e5e7eb;
        }
        
        .rank-badge {
          display: inline-block;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          text-align: center;
          line-height: 24px;
          font-weight: 600;
          font-size: 12px;
        }
        
        .rank-1 { background: #fef3c7; color: #92400e; }
        .rank-2 { background: #e5e7eb; color: #374151; }
        .rank-3 { background: #fde68a; color: #92400e; }
        
        .score-cell {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .score-bar {
          flex: 1;
          height: 6px;
          background: #e5e7eb;
          border-radius: 3px;
          overflow: hidden;
        }
        
        .score-fill {
          height: 100%;
          background: linear-gradient(90deg, #10b981, #34d399);
          border-radius: 3px;
        }
        
        .score-value {
          width: 40px;
          text-align: right;
          font-weight: 600;
        }
        
        .modal-actions {
          padding: 24px;
          border-top: 1px solid #e5e7eb;
          display: flex;
          gap: 12px;
          justify-content: flex-end;
        }
        
        .btn-primary {
          padding: 12px 24px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
        }
        
        .btn-secondary {
          padding: 12px 24px;
          background: white;
          color: #374151;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
        }
        
        /* Trainee Modal Specific */
        .trainee-header {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        
        .avatar-large {
          width: 64px;
          height: 64px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 24px;
          font-weight: 600;
        }
        
        .trainee-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin-bottom: 32px;
        }
        
        .matching-projects {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .project-match-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px;
          background: #f9fafb;
          border-radius: 8px;
        }
        
        .project-info h4 {
          margin: 0 0 8px 0;
          color: #111827;
        }
        
        .match-info {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 8px;
        }
        
        .match-score {
          text-align: right;
        }
        
        .score-label {
          font-size: 12px;
          color: #6b7280;
        }
        
        .score-value {
          font-size: 18px;
          font-weight: 700;
          color: #10b981;
        }
        
        .btn-view-match {
          padding: 8px 16px;
          background: white;
          color: #374151;
          border: 1px solid #d1d5db;
          border-radius: 4px;
          cursor: pointer;
        }
        
        /* Quick Actions */
        .quick-actions {
          background: white;
          padding: 24px;
          border-radius: 12px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .quick-actions h3 {
          margin-bottom: 16px;
          color: #111827;
        }
        
        .action-buttons {
          display: flex;
          gap: 16px;
        }
        
        .action-btn {
          flex: 1;
          padding: 20px;
          background: #f9fafb;
          border: 2px dashed #d1d5db;
          border-radius: 8px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          transition: all 0.2s;
        }
        
        .action-btn:hover {
          background: #f3f4f6;
          border-color: #9ca3af;
        }
        
        .action-btn span {
          font-size: 24px;
        }
        
        /* Common Components */
        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }
        
        .filter-options {
          display: flex;
          gap: 12px;
          align-items: center;
        }
        
        .search-input {
          padding: 10px 16px;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          font-size: 14px;
          min-width: 200px;
        }
        
        .filter-select {
          padding: 10px 16px;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          background: white;
          color: #374151;
          font-size: 14px;
        }
        
        .date-input {
          padding: 10px 16px;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          font-size: 14px;
        }
        
        .toggle-buttons {
          display: flex;
          gap: 8px;
        }
        
        .toggle-btn {
          padding: 8px 16px;
          background: #f3f4f6;
          border: 1px solid #d1d5db;
          border-radius: 4px;
          cursor: pointer;
        }
        
        .toggle-btn.active {
          background: #667eea;
          color: white;
          border-color: #667eea;
        }
        
        /* Responsive Design */
        @media (max-width: 1024px) {
          .charts-grid {
            grid-template-columns: 1fr;
          }
          
          .job-profiles-grid {
            grid-template-columns: 1fr;
          }
          
          .modal-content {
            width: 95%;
          }
        }
        
        @media (max-width: 768px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
          
          .section-header {
            flex-direction: column;
            align-items: stretch;
            gap: 16px;
          }
          
          .filter-options {
            flex-direction: column;
          }
          
          .action-buttons {
            flex-direction: column;
          }
          
          .main-content {
            padding: 20px;
          }
          
          .trainee-stats {
            grid-template-columns: 1fr;
          }
          
          .match-stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        
        @media (max-width: 480px) {
          .match-stats-grid {
            grid-template-columns: 1fr;
          }
          
          .modal-actions {
            flex-direction: column;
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
            <h1>Manager Dashboard</h1>
            <div className="header-subtitle">
              Welcome, {userData?.name || 'Manager'} | Comprehensive Talent Management Overview
            </div>
          </div>
          <div className="header-actions">
            <button className="btn-primary">
              Export Reports
            </button>
          </div>
        </div>
        
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'job-profiles' && renderJobProfiles()}
        {activeTab === 'trainees' && renderTrainees()}
        {activeTab === 'reports' && renderReports()}
      </div>

      {selectedJobProfile && (
        <JobProfileModal 
          profile={selectedJobProfile} 
          onClose={() => setSelectedJobProfile(null)} 
        />
      )}

      {selectedTrainee && (
        <TraineeModal 
          trainee={selectedTrainee} 
          onClose={() => setSelectedTrainee(null)} 
        />
      )}
    </div>
  );
}

export default DashboardManager;