

// import React, { useState } from 'react';
// import {
//   LayoutDashboard,
//   Briefcase,
//   Users,
//   BarChart2,
//   FileText,
//   ExternalLink,
//   Lightbulb,
//   BarChart3,
//   LogOut,
//   TrendingUp,
//   CheckCircle,
//   Clock,
//   MapPin,
//   DollarSign,
//   Calendar,
//   Edit,
//   Trash2,
//   Eye,
//   Search,
//   Filter,
//   X,
//   ChevronRight,
//   User,
//   Mail,
//   Star,
//   Award,
//   Target,
//   PieChart,
//   Download,
//   Bell,
//   Settings,
//   Plus,
//   ArrowLeft,
//   Check,
//   AlertCircle,
//   Link,
//   GraduationCap,
//   BriefcaseBusiness,
//   Building,
//   Map,
//   DollarSign as Dollar,
//   CalendarDays,
//   BookOpen,
//   Brain,
//   Sparkles,
//   Zap,
//   ThumbsUp,
//   TrendingDown,
//   FileSpreadsheet,
//   File,
//   Upload
// } from 'lucide-react';
// import Navbar from './Navbar';
// import Sidebar from './Sidebar';

// function DashboardHR({ userData, onLogout }) {
//   const [activeTab, setActiveTab] = useState('dashboard');
//   const [selectedJob, setSelectedJob] = useState(null);
//   const [selectedTrainee, setSelectedTrainee] = useState(null);
//   const [isEditMode, setIsEditMode] = useState(false);
//   const [showExcelTemplate, setShowExcelTemplate] = useState(false);
//   const [showWordTemplate, setShowWordTemplate] = useState(false);
//   const [techSkills, setTechSkills] = useState([]);
//   const [softSkills, setSoftSkills] = useState([]);
  
//   const [jobs, setJobs] = useState([
//     { 
//       id: 1, 
//       title: 'Frontend Developer', 
//       department: 'Technology', 
//       location: ['Hyderabad', 'Bangalore'], 
//       openings: 5, 
//       filled: 2, 
//       matches: 15, 
//       status: 'active',
//       description: 'Develop and maintain responsive web applications using React.js, TypeScript, and modern frontend technologies.',
//       requirements: '3+ years of React experience, strong JavaScript fundamentals, experience with state management (Redux/MobX)',
//       techSkills: ['React', 'JavaScript', 'TypeScript', 'CSS', 'HTML5', 'Redux'],
//       softSkills: ['Communication', 'Teamwork', 'Problem Solving'],
//       salary: '$85,000 - $110,000',
//       postedDate: '2024-01-15',
//       expiryDate: '2024-03-15'
//     },
//     { 
//       id: 2, 
//       title: 'Data Scientist', 
//       department: 'Analytics', 
//       location: ['Remote'], 
//       openings: 3, 
//       filled: 1, 
//       matches: 8, 
//       status: 'active',
//       description: 'Build machine learning models and perform data analysis to drive business decisions.',
//       requirements: 'Master\'s in Data Science, experience with Python, ML libraries, and SQL',
//       techSkills: ['Python', 'Machine Learning', 'SQL', 'Pandas', 'TensorFlow'],
//       softSkills: ['Analytical Thinking', 'Communication', 'Research'],
//       salary: '$95,000 - $130,000',
//       postedDate: '2024-01-20',
//       expiryDate: '2024-03-20'
//     },
//     { 
//       id: 3, 
//       title: 'DevOps Engineer', 
//       department: 'Operations', 
//       location: ['Chennai'], 
//       openings: 4, 
//       filled: 3, 
//       matches: 12, 
//       status: 'active',
//       description: 'Design and implement CI/CD pipelines and manage cloud infrastructure.',
//       requirements: 'Experience with AWS, Docker, Kubernetes, and Terraform',
//       techSkills: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD'],
//       softSkills: ['Collaboration', 'Attention to Detail', 'Process Improvement'],
//       salary: '$100,000 - $140,000',
//       postedDate: '2024-01-10',
//       expiryDate: '2024-03-10'
//     },
//   ]);

//   // Update the trainee data structure to include the JSON format
//   const [trainees, setTrainees] = useState([
//     { 
//       id: 1, 
//       name: 'John Smith', 
//       email: 'john.smith@example.com',
//       skills: ['React', 'JavaScript', 'CSS', 'TypeScript'],
//       score: 85, 
//       status: 'ready', 
//       location: 'hyderabad', 
//       matchedJobs: [
//         { id: 1, title: 'Frontend Developer', matchScore: 92 },
//         { id: 3, title: 'DevOps Engineer', matchScore: 65 }
//       ],
//       evaluations: [
//         { date: '2024-01-15', type: 'Technical', score: 88 },
//         { date: '2023-12-10', type: 'Behavioral', score: 82 }
//       ],
//       certifications: ['React Advanced', 'JavaScript Expert'],
//       preferredLocation: 'hyderabad',
//       experience: '2 years',
//       education: 'B.Tech Computer Science',
      
//       // New JSON format data
//       traineeData: {
//         id: 1,
//         strengths: ["BizSkills", "Behavior Skill", "Projects"],
//         weakness: ["Python", "Java", "WebTech"],
//         upskillCourses: [
//           {
//             id: 2,
//             courseId: 5386,
//             courseName: "Python E1 competency",
//             url: "https://ievolveng.ultimatix.net/ievolve/competencydetails/5386",
//             platform: "Ievolve"
//           },
//           {
//             id: 11,
//             courseId: 5835,
//             courseName: "Python- Web Frameworks E1 competency",
//             url: "https://ievolveng.ultimatix.net/ievolve/competencydetails/5835",
//             platform: "Ievolve"
//           },
//           {
//             id: 1,
//             courseId: 3224,
//             courseName: "Java E1 competency",
//             url: "https://ievolveng.ultimatix.net/ievolve/competencydetails/3224",
//             platform: "Ievolve"
//           }
//         ],
//         certificates: [
//           {
//             certificateId: 5,
//             certificateName: "JAVA",
//             provider: "UDEMY",
//             acquiredDate: "2025-12-08",
//             userId: 1
//           },
//           {
//             certificateId: 6,
//             certificateName: "AWS Certified Solutions Architect – Associate",
//             provider: "Amazon Web Services",
//             acquiredDate: "2024-03-15",
//             userId: 1
//           }
//         ],
//         userId: 2962,
//         username: "John Smith",
//         dpi: 1.95,
//         location: "hyderabad",
//         isu: "NGM PS EBU & Delivery Governance ,Risk & Security.",
//         batchRank: "258/321",
//         groupRank: "20/23",
//         average: 36,
//         role: "IGNITE TRAINEE",
//         isActive: true,
//         projectMatches: []
//       }
//     },
//   ]);

//   // State for new job creation
//   const [newJob, setNewJob] = useState({
//     title: '',
//     department: '',
//     location: [''],
//     openings: 1,
//     requirements: '',
//     techSkills: [],
//     softSkills: [],
//     description: '',
//     salary: '',
//     expiryDate: ''
//   });

//   // Toggle job status
//   const toggleJobStatus = (jobId) => {
//     setJobs(jobs.map(job => 
//       job.id === jobId 
//         ? { ...job, status: job.status === 'active' ? 'inactive' : 'active' }
//         : job
//     ));
//   };

//   // Handle Excel upload
//   const handleExcelUpload = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       alert(`Excel file "${file.name}" uploaded successfully! Processing data...`);
//       event.target.value = null;
//     }
//   };

//   // Handle Word upload
//   const handleWordUpload = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       alert(`Word document "${file.name}" uploaded successfully! Processing data...`);
//       event.target.value = null;
//     }
//   };

//   // Add new location field
//   const addLocationField = () => {
//     setNewJob({
//       ...newJob,
//       location: [...newJob.location, '']
//     });
//   };

//   // Remove location field
//   const removeLocationField = (index) => {
//     const newLocations = newJob.location.filter((_, i) => i !== index);
//     setNewJob({
//       ...newJob,
//       location: newLocations
//     });
//   };

//   // Update location field
//   const updateLocationField = (index, value) => {
//     const newLocations = [...newJob.location];
//     newLocations[index] = value;
//     setNewJob({
//       ...newJob,
//       location: newLocations
//     });
//   };

//   // Handle tech skills input
//   const handleTechSkillAdd = (e) => {
//     if (e.key === 'Enter' || e.key === ',') {
//       e.preventDefault();
//       const skill = e.target.value.trim();
//       if (skill && !techSkills.includes(skill)) {
//         const updatedSkills = [...techSkills, skill];
//         setTechSkills(updatedSkills);
//         setNewJob({
//           ...newJob,
//           techSkills: updatedSkills
//         });
//         e.target.value = '';
//       }
//     }
//   };

//   // Handle soft skills input
//   const handleSoftSkillAdd = (e) => {
//     if (e.key === 'Enter' || e.key === ',') {
//       e.preventDefault();
//       const skill = e.target.value.trim();
//       if (skill && !softSkills.includes(skill)) {
//         const updatedSkills = [...softSkills, skill];
//         setSoftSkills(updatedSkills);
//         setNewJob({
//           ...newJob,
//           softSkills: updatedSkills
//         });
//         e.target.value = '';
//       }
//     }
//   };

//   // Remove tech skill
//   const removeTechSkill = (index) => {
//     const updatedSkills = techSkills.filter((_, i) => i !== index);
//     setTechSkills(updatedSkills);
//     setNewJob({
//       ...newJob,
//       techSkills: updatedSkills
//     });
//   };

//   // Remove soft skill
//   const removeSoftSkill = (index) => {
//     const updatedSkills = softSkills.filter((_, i) => i !== index);
//     setSoftSkills(updatedSkills);
//     setNewJob({
//       ...newJob,
//       softSkills: updatedSkills
//     });
//   };

//   // Excel Template Modal
//   const renderExcelTemplateModal = () => {
//     if (!showExcelTemplate) return null;

//     return (
//       <div className="modal-overlay" onClick={() => setShowExcelTemplate(false)}>
//         <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '600px' }}>
//           <div className="modal-header">
//             <div className="modal-title">
//               <FileSpreadsheet size={24} />
//               <h2>Excel Upload Template</h2>
//             </div>
//             <button className="modal-close" onClick={() => setShowExcelTemplate(false)}>
//               <X size={24} />
//             </button>
//           </div>
          
//           <div className="modal-body">
//             <div className="template-instructions">
//               <h3>How to format your Excel file:</h3>
//               <ol style={{ marginLeft: '20px', marginTop: '16px' }}>
//                 <li>Use the following columns in order:</li>
//                 <ul style={{ marginLeft: '20px', marginTop: '8px' }}>
//                   <li>Title (Job Title)</li>
//                   <li>Department</li>
//                   <li>Location (comma-separated for multiple locations)</li>
//                   <li>Openings (Number)</li>
//                   <li>Requirements</li>
//                   <li>Tech Skills (comma-separated)</li>
//                   <li>Soft Skills (comma-separated)</li>
//                   <li>Description</li>
//                   {/* <li>Salary Range</li> */}
//                   <li>Expiry Date (YYYY-MM-DD)</li>
//                 </ul>
//                 <li style={{ marginTop: '16px' }}>Save as .xlsx or .csv format</li>
//                 <li>Maximum file size: 10MB</li>
//                 <li>Do not modify the column headers</li>
//               </ol>
              
//               <div className="sample-data" style={{ marginTop: '24px', padding: '16px', background: '#f8fafc', borderRadius: '8px' }}>
//                 <h4>Sample Row:</h4>
//                 <pre style={{ 
//                   background: '#e2e8f0', 
//                   padding: '12px', 
//                   borderRadius: '6px',
//                   marginTop: '8px',
//                   fontSize: '12px',
//                   overflowX: 'auto'
//                 }}>
//                   Frontend Developer,Technology,Hyderabad,Bangalore,3,3+ years React experience...,React,JavaScript,TypeScript,Communication,Teamwork,Develop web applications...,$85,000 - $110,000,2024-03-15
//                 </pre>
//               </div>
//             </div>
//           </div>
          
//           <div className="modal-actions">
//             <button className="btn-secondary" onClick={() => setShowExcelTemplate(false)}>
//               Close
//             </button>
//             <button className="btn-primary" onClick={() => {
//               document.getElementById('excelUpload').click();
//               setShowExcelTemplate(false);
//             }}>
//               <Upload size={18} />
//               Upload Excel
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   // Word Template Modal
//   const renderWordTemplateModal = () => {
//     if (!showWordTemplate) return null;

//     return (
//       <div className="modal-overlay" onClick={() => setShowWordTemplate(false)}>
//         <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '600px' }}>
//           <div className="modal-header">
//             <div className="modal-title">
//               <File size={24} />
//               <h2>Word Document Template</h2>
//             </div>
//             <button className="modal-close" onClick={() => setShowWordTemplate(false)}>
//               <X size={24} />
//             </button>
//           </div>
          
//           <div className="modal-body">
//             <div className="template-instructions">
//               <h3>Document Format Requirements:</h3>
//               <div style={{ marginTop: '16px' }}>
//                 <h4>Required Sections:</h4>
//                 <ul style={{ marginLeft: '20px', marginTop: '8px' }}>
//                   <li><strong>Job Title:</strong> Clear and descriptive</li>
//                   <li><strong>Department:</strong> Specify the department</li>
//                   <li><strong>Locations:</strong> List all locations (one per line)</li>
//                   <li><strong>Number of Openings:</strong> Specify the count</li>
//                   <li><strong>Technical Requirements:</strong> List technical skills and qualifications</li>
//                   <li><strong>Soft Skills:</strong> List desired soft skills</li>
//                   <li><strong>Job Description:</strong> Detailed responsibilities</li>
//                   {/* <li><strong>Salary Information:</strong> Range or package details</li> */}
//                   <li><strong>Application Deadline:</strong> Date in YYYY-MM-DD format</li>
//                 </ul>
//               </div>
              
//               <div className="format-example" style={{ marginTop: '24px', padding: '16px', background: '#f8fafc', borderRadius: '8px' }}>
//                 <h4>Format Example:</h4>
//                 <div style={{ 
//                   background: 'white', 
//                   padding: '16px', 
//                   borderRadius: '6px',
//                   marginTop: '8px',
//                   border: '1px solid #e5e7eb'
//                 }}>
//                   <p><strong>Job Title:</strong> Frontend Developer</p>
//                   <p><strong>Department:</strong> Technology</p>
//                   <p><strong>Locations:</strong><br />- Hyderabad<br />- Bangalore</p>
//                   <p><strong>Openings:</strong> 3</p>
//                   <p><strong>Technical Skills:</strong> React, JavaScript, TypeScript, CSS, HTML5</p>
//                   <p><strong>Soft Skills:</strong> Communication, Teamwork, Problem Solving</p>
//                   <p><strong>Description:</strong> [Detailed description here...]</p>
//                   <p><strong>Salary:</strong> $85,000 - $110,000</p>
//                   <p><strong>Deadline:</strong> 2024-03-15</p>
//                 </div>
//               </div>
//             </div>
//           </div>
          
//           <div className="modal-actions">
//             <button className="btn-secondary" onClick={() => setShowWordTemplate(false)}>
//               Close
//             </button>
//             <button className="btn-primary" onClick={() => {
//               document.getElementById('wordUpload').click();
//               setShowWordTemplate(false);
//             }}>
//               <Upload size={18} />
//               Upload Word Doc
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   // Hidden file inputs
//   const renderHiddenFileInputs = () => (
//     <>
//       <input
//         type="file"
//         id="excelUpload"
//         accept=".xlsx,.xls,.csv"
//         style={{ display: 'none' }}
//         onChange={handleExcelUpload}
//       />
//       <input
//         type="file"
//         id="wordUpload"
//         accept=".doc,.docx"
//         style={{ display: 'none' }}
//         onChange={handleWordUpload}
//       />
//     </>
//   );

//   // Statistics Calculations
//   const calculateStatistics = () => {
//     const totalTrainees = trainees.length;
//     const totalJobs = jobs.length;
//     const mappedTrainees = trainees.filter(t => t.matchedJobs.length > 0).length;
//     const unmappedTrainees = totalTrainees - mappedTrainees;
//     const readyTrainees = trainees.filter(t => t.status === 'ready').length;
//     const trainingTrainees = trainees.filter(t => t.status === 'training').length;
//     const activeJobs = jobs.filter(j => j.status === 'active').length;
//     const filledPositions = jobs.reduce((sum, job) => sum + job.filled, 0);
//     const totalOpenings = jobs.reduce((sum, job) => sum + job.openings, 0);
//     const fillRate = totalOpenings > 0 ? Math.round((filledPositions / totalOpenings) * 100) : 0;

//     return {
//       totalTrainees,
//       totalJobs,
//       mappedTrainees,
//       unmappedTrainees,
//       readyTrainees,
//       trainingTrainees,
//       activeJobs,
//       filledPositions,
//       totalOpenings,
//       fillRate
//     };
//   };

//   const stats = calculateStatistics();

//   const renderDashboard = () => {
//     return (
//       <div className="dashboard-content">
//         <div className="stats-grid">
//           <div className="stat-card">
//             <div className="stat-icon">
//               <Users className="stat-icon-svg" />
//             </div>
//             <div className="stat-content">
//               <h3>Total Trainees</h3>
//               <div className="stat-value">{stats.totalTrainees}</div>
//             </div>
//           </div>
          
//           <div className="stat-card">
//             <div className="stat-icon">
//               <BriefcaseBusiness className="stat-icon-svg" />
//             </div>
//             <div className="stat-content">
//               <h3>Total Jobs</h3>
//               <div className="stat-value">{stats.totalJobs}</div>
//             </div>
//           </div>
          
//           <div className="stat-card">
//             <div className="stat-icon">
//               <CheckCircle className="stat-icon-svg" />
//             </div>
//             <div className="stat-content">
//               <h3>Mapped Trainees</h3>
//               <div className="stat-value">{stats.mappedTrainees}</div>
//             </div>
//           </div>
          
//           <div className="stat-card">
//             <div className="stat-icon">
//               <AlertCircle className="stat-icon-svg" />
//             </div>
//             <div className="stat-content">
//               <h3>Unmapped Trainees</h3>
//               <div className="stat-value">{stats.unmappedTrainees}</div>
//             </div>
//           </div>
          
//           <div className="stat-card">
//             <div className="stat-icon">
//               <Target className="stat-icon-svg" />
//             </div>
//             <div className="stat-content">
//               <h3>Job Ready</h3>
//               <div className="stat-value">{stats.readyTrainees}</div>
//             </div>
//           </div>
//         </div>

//         <div className="content-grid">
//           <div className="content-card">
//             <div className="card-header">
//               <h3>
//                 <Briefcase size={20} />
//                 Recent Job Matches
//               </h3>
//               <button className="btn-text">
//                 View All <ChevronRight size={16} />
//               </button>
//             </div>
//             <div className="table-container">
//               <table className="data-table">
//                 <thead>
//                   <tr>
//                     <th>Trainee</th>
//                     <th>Job Role</th>
//                     <th>Match Score</th>
//                     <th>Location</th>
//                     <th>Status</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {trainees.flatMap(trainee => 
//                     trainee.matchedJobs.map(job => ({
//                       trainee,
//                       job,
//                       jobDetails: jobs.find(j => j.id === job.id)
//                     }))
//                   ).slice(0, 5).map((match, index) => (
//                     <tr key={index}>
//                       <td>
//                         <div className="user-cell">
//                           <div className="user-avatar-sm">
//                             {match.trainee.name.charAt(0)}
//                           </div>
//                           <span>{match.trainee.name}</span>
//                         </div>
//                       </td>
//                       <td>{match.jobDetails?.title || match.job.title}</td>
//                       <td>
//                         <div className={`score-badge ${match.job.matchScore >= 90 ? 'score-high' : match.job.matchScore >= 75 ? 'score-medium' : 'score-low'}`}>
//                           {match.job.matchScore}%
//                         </div>
//                       </td>
//                       <td>
//                         <div className="location-cell">
//                           <MapPin size={14} />
//                           {match.trainee.location}
//                         </div>
//                       </td>
//                       <td>
//                         <div className={`status-badge ${match.job.matchScore >= 80 ? 'status-approved' : 'status-pending'}`}>
//                           {match.job.matchScore >= 80 ? (
//                             <>
//                               <ThumbsUp size={14} />
//                               High Match
//                             </>
//                           ) : (
//                             <>
//                               <Clock size={14} />
//                               Review
//                             </>
//                           )}
//                         </div>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           <div className="content-card">
//             <div className="card-header">
//               <h3>
//                 <Brain size={20} />
//                 Top Skills in Demand
//               </h3>
//               <button className="btn-text">
//                 View All <ChevronRight size={16} />
//               </button>
//             </div>
//             <div className="skills-list">
//               {[
//                 { name: 'React', demand: 95, jobs: 8 },
//                 { name: 'Python', demand: 92, jobs: 6 },
//                 { name: 'AWS', demand: 88, jobs: 5 },
//                 { name: 'Machine Learning', demand: 85, jobs: 4 },
//                 { name: 'UI/UX', demand: 82, jobs: 3 },
//                 { name: 'DevOps', demand: 78, jobs: 4 },
//               ].map(skill => (
//                 <div key={skill.name} className="skill-item">
//                   <div className="skill-header">
//                     <span className="skill-name">{skill.name}</span>
//                     <div className="skill-stats">
//                       <span className="skill-jobs">{skill.jobs} jobs</span>
//                       <span className="skill-demand">{skill.demand}%</span>
//                     </div>
//                   </div>
//                   <div className="skill-bar">
//                     <div 
//                       className="skill-fill" 
//                       style={{ width: `${skill.demand}%` }}
//                     ></div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   // Update renderJobManagement to include new buttons
//   const renderJobManagement = () => (
//     <div className="job-management">
//       <div className="section-header">
//         <div className="header-title">
//           <h2>
//             <Briefcase size={24} />
//             Job Profiles Management
//           </h2>
//           <p className="subtitle">Manage and track all job positions</p>
//         </div>
//         <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
//           <div className="upload-buttons" style={{ display: 'flex', gap: '8px' }}>
//             <button 
//               className="btn-secondary"
//               onClick={() => setShowExcelTemplate(true)}
//               style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
//             >
//               <FileSpreadsheet size={18} />
//               Upload Excel
//             </button>
//             <button 
//               className="btn-secondary"
//               onClick={() => setShowWordTemplate(true)}
//               style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
//             >
//               <File size={18} />
//               Upload Word
//             </button>
//           </div>
//           <button 
//             className="btn-primary"
//             onClick={() => {
//               setSelectedJob(null);
//               setIsEditMode(false);
//               setActiveTab('createJob');
//             }}
//           >
//             <Plus size={18} />
//             Create New Job
//           </button>
//         </div>
//       </div>

//       <div className="table-container">
//         <table className="data-table">
//           <thead>
//             <tr>
//               <th>Job Title</th>
//               <th>Department</th>
//               <th>Location(s)</th>
//               <th>Openings</th>
//               <th>Filled</th>
//               <th>Matches</th>
//               <th>Status</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {jobs.map(job => (
//               <tr key={job.id}>
//                 <td>
//                   <div className="job-title-cell">
//                     <div className="job-icon">
//                       <BriefcaseBusiness size={16} />
//                     </div>
//                     <span className="font-medium">{job.title}</span>
//                   </div>
//                 </td>
//                 <td>
//                   <div className="department-cell">
//                     <Building size={14} />
//                     {job.department}
//                   </div>
//                 </td>
//                 <td>
//                   <div className="location-cell">
//                     <MapPin size={14} />
//                     {Array.isArray(job.location) ? job.location.join(', ') : job.location}
//                   </div>
//                 </td>
//                 <td>
//                   <div className="openings-cell">
//                     {job.openings}
//                   </div>
//                 </td>
//                 <td>
//                   <div className={`filled-cell ${job.filled === job.openings ? 'filled-complete' : ''}`}>
//                     {job.filled}/{job.openings}
//                   </div>
//                 </td>
//                 <td>
//                   <div className="matches-cell">
//                     {job.matches}
//                   </div>
//                 </td>
//                 <td>
//                   <button 
//                     className={`status-button ${job.status === 'active' ? 'status-active' : 'status-inactive'}`}
//                     onClick={() => toggleJobStatus(job.id)}
//                     style={{
//                       padding: '4px 12px',
//                       borderRadius: '9999px',
//                       border: 'none',
//                       fontSize: '12px',
//                       fontWeight: '600',
//                       cursor: 'pointer',
//                       display: 'inline-flex',
//                       alignItems: 'center',
//                       gap: '4px'
//                     }}
//                   >
//                     {job.status === 'active' ? (
//                       <>
//                         <CheckCircle size={12} />
//                         Active
//                       </>
//                     ) : (
//                       <>
//                         <X size={12} />
//                         Inactive
//                       </>
//                     )}
//                   </button>
//                 </td>
//                 <td>
//                   <div className="action-buttons">
//                     <button 
//                       className="btn-icon btn-icon-view"
//                       onClick={() => {
//                         setSelectedJob(job);
//                         setIsEditMode(false);
//                       }}
//                     >
//                       <Eye size={16} />
//                     </button>
//                     <button 
//                       className="btn-icon btn-icon-edit"
//                       onClick={() => {
//                         setSelectedJob(job);
//                         setIsEditMode(true);
//                         setActiveTab('createJob');
//                         setTechSkills(job.techSkills || []);
//                         setSoftSkills(job.softSkills || []);
//                       }}
//                     >
//                       <Edit size={16} />
//                     </button>
//                     <button 
//                       className="btn-icon btn-icon-delete"
//                       onClick={() => {
//                         if (window.confirm('Are you sure you want to delete this job?')) {
//                           setJobs(jobs.filter(j => j.id !== job.id));
//                         }
//                       }}
//                     >
//                       <Trash2 size={16} />
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );

//   // Update renderCreateJob to include multiple locations and two skill fields
//   const renderCreateJob = () => {
//     const jobToEdit = selectedJob || newJob;
//     const isEditing = !!selectedJob && isEditMode;

//     return (
//       <div className="create-job">
//         <div className="section-header">
//           <div className="header-title">
//             <h2>
//               {isEditing ? (
//                 <>
//                   <Edit size={24} />
//                   Edit Job Profile
//                 </>
//               ) : (
//                 <>
//                   <Plus size={24} />
//                   Create New Job Profile
//                 </>
//               )}
//             </h2>
//             <p className="subtitle">
//               {isEditing ? 'Update existing job details' : 'Fill in the details to create a new job position'}
//             </p>
//           </div>
//           <button 
//             className="btn-secondary"
//             onClick={() => {
//               setSelectedJob(null);
//               setIsEditMode(false);
//               setActiveTab('jobs');
//               setNewJob({
//                 title: '',
//                 department: '',
//                 location: [''],
//                 openings: 1,
//                 requirements: '',
//                 techSkills: [],
//                 softSkills: [],
//                 description: '',
//                 salary: '',
//                 expiryDate: ''
//               });
//               setTechSkills([]);
//               setSoftSkills([]);
//             }}
//           >
//             <ArrowLeft size={18} />
//             Back to Jobs
//           </button>
//         </div>

//         <div className="form-card">
//           <form onSubmit={(e) => {
//             e.preventDefault();
//             if (isEditing) {
//               handleUpdateJob(jobToEdit);
//             } else {
//               handleCreateJob();
//             }
//           }}>
//             <div className="form-section">
//               <h3 className="form-section-title">
//                 <Briefcase size={20} />
//                 Basic Information
//               </h3>
//               <div className="form-row">
//                 <div className="form-group">
//                   <label>
//                     <span className="required">*</span>
//                     Job Title
//                   </label>
//                   <input
//                     type="text"
//                     className="form-control"
//                     value={jobToEdit.title}
//                     onChange={(e) => isEditing ? 
//                       setSelectedJob({...jobToEdit, title: e.target.value}) :
//                       setNewJob({...newJob, title: e.target.value})
//                     }
//                     required
//                     placeholder="e.g., Senior Frontend Developer"
//                   />
//                 </div>
//                 <div className="form-group">
//                   <label>
//                     <span className="required">*</span>
//                     Department
//                   </label>
//                   <select
//                     className="form-control"
//                     value={jobToEdit.department}
//                     onChange={(e) => isEditing ? 
//                       setSelectedJob({...jobToEdit, department: e.target.value}) :
//                       setNewJob({...newJob, department: e.target.value})
//                     }
//                     required
//                   >
//                     <option value="">Select Department</option>
//                     <option value="Technology">Technology</option>
//                     <option value="Analytics">Analytics</option>
//                     <option value="Design">Design</option>
//                     <option value="Operations">Operations</option>
//                     <option value="Marketing">Marketing</option>
//                     <option value="Sales">Sales</option>
//                   </select>
//                 </div>
//               </div>

//               {/* Multiple Locations */}
//               <div className="form-group">
//                 <label>
//                   <span className="required">*</span>
//                   Locations
//                   <span style={{ fontSize: '12px', color: '#6b7280', marginLeft: '8px' }}>
//                     (Add multiple locations if needed)
//                   </span>
//                 </label>
//                 {jobToEdit.location.map((loc, index) => (
//                   <div key={index} style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
//                     <input
//                       type="text"
//                       className="form-control"
//                       value={loc}
//                       onChange={(e) => {
//                         if (isEditing) {
//                           const newLocs = [...jobToEdit.location];
//                           newLocs[index] = e.target.value;
//                           setSelectedJob({...jobToEdit, location: newLocs});
//                         } else {
//                           updateLocationField(index, e.target.value);
//                         }
//                       }}
//                       required={index === 0}
//                       placeholder="e.g., Hyderabad"
//                     />
//                     {jobToEdit.location.length > 1 && (
//                       <button
//                         type="button"
//                         className="btn-icon"
//                         onClick={() => {
//                           if (isEditing) {
//                             const newLocs = jobToEdit.location.filter((_, i) => i !== index);
//                             setSelectedJob({...jobToEdit, location: newLocs});
//                           } else {
//                             removeLocationField(index);
//                           }
//                         }}
//                         style={{ 
//                           width: '40px', 
//                           height: '40px',
//                           display: 'flex',
//                           alignItems: 'center',
//                           justifyContent: 'center'
//                         }}
//                       >
//                         <X size={16} />
//                       </button>
//                     )}
//                   </div>
//                 ))}
//                 <button
//                   type="button"
//                   className="btn-secondary"
//                   onClick={addLocationField}
//                   style={{ 
//                     marginTop: '8px',
//                     display: 'flex',
//                     alignItems: 'center',
//                     gap: '8px',
//                     padding: '8px 16px'
//                   }}
//                 >
//                   <Plus size={16} />
//                   Add Another Location
//                 </button>
//               </div>

//               <div className="form-row">
//                 <div className="form-group">
//                   <label>
//                     <span className="required">*</span>
//                     Number of Openings
//                   </label>
//                   <input
//                     type="number"
//                     className="form-control"
//                     value={jobToEdit.openings}
//                     onChange={(e) => isEditing ? 
//                       setSelectedJob({...jobToEdit, openings: parseInt(e.target.value) || 1}) :
//                       setNewJob({...newJob, openings: parseInt(e.target.value) || 1})
//                     }
//                     min="1"
//                     required
//                   />
//                 </div>
//                 <div className="form-group">
//                   <label>
//                     <Calendar size={16} />
//                     Expiry Date
//                   </label>
//                   <input
//                     type="date"
//                     className="form-control"
//                     value={jobToEdit.expiryDate}
//                     onChange={(e) => isEditing ? 
//                       setSelectedJob({...jobToEdit, expiryDate: e.target.value}) :
//                       setNewJob({...newJob, expiryDate: e.target.value})
//                     }
//                   />
//                 </div>
//               </div>

//               {/* <div className="form-row">
//                 <div className="form-group">
//                   <label>
//                     <DollarSign size={16} />
//                     Salary Range
//                   </label>
//                   <input
//                     type="text"
//                     className="form-control"
//                     value={jobToEdit.salary}
//                     onChange={(e) => isEditing ? 
//                       setSelectedJob({...jobToEdit, salary: e.target.value}) :
//                       setNewJob({...newJob, salary: e.target.value})
//                     }
//                     placeholder="e.g., $85,000 - $110,000"
//                   />
//                 </div>
//               </div> */}
//             </div>

//             <div className="form-section">
//               <h3 className="form-section-title">
//                 <BookOpen size={20} />
//                 Requirements & Skills
//               </h3>
              
//               {/* Tech Skills */}
//               <div className="form-group">
//                 <label>
//                   <span className="required">*</span>
//                   Technical Skills
//                 </label>
//                 <div className="skills-input">
//                   <input
//                     type="text"
//                     className="form-control"
//                     placeholder="Type technical skill and press Enter or comma"
//                     onKeyDown={handleTechSkillAdd}
//                   />
//                   <div className="skills-tags" style={{ marginTop: '8px' }}>
//                     {(isEditing ? jobToEdit.techSkills : techSkills).map((skill, index) => (
//                       <span key={index} className="skill-tag" style={{ background: '#dbeafe', color: '#1e40af' }}>
//                         {skill}
//                         <button 
//                           type="button"
//                           className="tag-remove"
//                           onClick={() => {
//                             if (isEditing) {
//                               const newSkills = jobToEdit.techSkills.filter((_, i) => i !== index);
//                               setSelectedJob({...jobToEdit, techSkills: newSkills});
//                             } else {
//                               removeTechSkill(index);
//                             }
//                           }}
//                         >
//                           <X size={12} />
//                         </button>
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               {/* Soft Skills */}
//               <div className="form-group">
//                 <label>
//                   Soft Skills
//                 </label>
//                 <div className="skills-input">
//                   <input
//                     type="text"
//                     className="form-control"
//                     placeholder="Type soft skill and press Enter or comma"
//                     onKeyDown={handleSoftSkillAdd}
//                   />
//                   <div className="skills-tags" style={{ marginTop: '8px' }}>
//                     {(isEditing ? jobToEdit.softSkills : softSkills).map((skill, index) => (
//                       <span key={index} className="skill-tag" style={{ background: '#dcfce7', color: '#166534' }}>
//                         {skill}
//                         <button 
//                           type="button"
//                           className="tag-remove"
//                           onClick={() => {
//                             if (isEditing) {
//                               const newSkills = jobToEdit.softSkills.filter((_, i) => i !== index);
//                               setSelectedJob({...jobToEdit, softSkills: newSkills});
//                             } else {
//                               removeSoftSkill(index);
//                             }
//                           }}
//                         >
//                           <X size={12} />
//                         </button>
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               <div className="form-group">
//                 <label>
//                   <span className="required">*</span>
//                   Job Description
//                 </label>
//                 <textarea
//                   className="form-control"
//                   rows="4"
//                   value={jobToEdit.description}
//                   onChange={(e) => isEditing ? 
//                     setSelectedJob({...jobToEdit, description: e.target.value}) :
//                     setNewJob({...newJob, description: e.target.value})
//                   }
//                   placeholder="Describe the job role, responsibilities, and expectations..."
//                   required
//                 ></textarea>
//               </div>

//               <div className="form-group">
//                 <label>
//                   <span className="required">*</span>
//                   Requirements & Qualifications
//                 </label>
//                 <textarea
//                   className="form-control"
//                   rows="4"
//                   value={jobToEdit.requirements}
//                   onChange={(e) => isEditing ? 
//                     setSelectedJob({...jobToEdit, requirements: e.target.value}) :
//                     setNewJob({...newJob, requirements: e.target.value})
//                   }
//                   placeholder="List the required experience, education, certifications, etc."
//                   required
//                 ></textarea>
//               </div>
//             </div>

//             <div className="form-actions">
//               <button 
//                 type="button" 
//                 className="btn-secondary"
//                 onClick={() => {
//                   setSelectedJob(null);
//                   setIsEditMode(false);
//                   setActiveTab('jobs');
//                   setNewJob({
//                     title: '',
//                     department: '',
//                     location: [''],
//                     openings: 1,
//                     requirements: '',
//                     techSkills: [],
//                     softSkills: [],
//                     description: '',
//                     salary: '',
//                     expiryDate: ''
//                   });
//                   setTechSkills([]);
//                   setSoftSkills([]);
//                 }}
//               >
//                 Cancel
//               </button>
//               <button type="submit" className="btn-primary">
//                 {isEditing ? (
//                   <>
//                     <Check size={18} />
//                     Update Job Profile
//                   </>
//                 ) : (
//                   <>
//                     <Plus size={18} />
//                     Create Job Profile
//                   </>
//                 )}
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     );
//   };

//   const renderTraineesList = () => (
//     <div className="trainees-list">
//       <div className="section-header">
//         <div className="header-title">
//           <h2>
//             <Users size={24} />
//             Trainees Management
//           </h2>
//           <p className="subtitle">Manage and track all trainees in the system</p>
//         </div>
//         <div className="view-options">
//           <button 
//             className={`btn-view-option ${activeTab === 'trainees' ? 'active' : ''}`}
//             onClick={() => setActiveTab('trainees')}
//           >
//             All Trainees
//           </button>
//           <button 
//             className={`btn-view-option ${activeTab === 'mapped' ? 'active' : ''}`}
//             onClick={() => setActiveTab('mapped')}
//           >
//             <CheckCircle size={16} />
//             Mapped ({stats.mappedTrainees})
//           </button>
//           <button 
//             className={`btn-view-option ${activeTab === 'unmapped' ? 'active' : ''}`}
//             onClick={() => setActiveTab('unmapped')}
//           >
//             <AlertCircle size={16} />
//             Unmapped ({stats.unmappedTrainees})
//           </button>
//         </div>
//       </div>

//       <div className="search-filter">
//         <div className="search-box">
//           <Search size={18} />
//           <input 
//             type="text" 
//             className="search-input" 
//             placeholder="Search trainees by name, skills, or location..."
//           />
//         </div>
//         <div className="filter-group">
//           <button className="btn-filter">
//             <Filter size={18} />
//             Filter
//           </button>
//           <select className="filter-select">
//             <option value="">All Status</option>
//             <option value="ready">Job Ready</option>
//             <option value="training">In Training</option>
//           </select>
//           <button className="btn-icon">
//             <Download size={18} />
//           </button>
//         </div>
//       </div>

//       <div className="trainees-grid">
//         {trainees
//           .filter(trainee => {
//             if (activeTab === 'mapped') return trainee.matchedJobs.length > 0;
//             if (activeTab === 'unmapped') return trainee.matchedJobs.length === 0;
//             return true;
//           })
//           .map(trainee => (
//             <div key={trainee.id} className="trainee-card">
//               <div className="trainee-header">
//                 <div className="trainee-info-main">
//                   <div className="trainee-avatar">
//                     {trainee.name.charAt(0)}
//                   </div>
//                   <div className="trainee-info">
//                     <h4>{trainee.name}</h4>
//                     <div className="trainee-meta">
//                       <span className="trainee-email">
//                         <Mail size={14} />
//                         {trainee.email}
//                       </span>
//                       <span className="trainee-location">
//                         <MapPin size={14} />
//                         {trainee.location}
//                       </span>
//                     </div>
//                   </div>
//                 </div>
//                 <div className={`mapping-indicator ${trainee.matchedJobs.length > 0 ? 'mapped' : 'unmapped'}`}>
//                   {trainee.matchedJobs.length > 0 ? (
//                     <>
//                       <CheckCircle size={14} />
//                       Mapped
//                     </>
//                   ) : (
//                     <>
//                       <AlertCircle size={14} />
//                       Unmapped
//                     </>
//                   )}
//                 </div>
//               </div>
              
//               <div className="trainee-skills">
//                 {trainee.skills.slice(0, 4).map(skill => (
//                   <span key={skill} className="skill-tag">
//                     {skill}
//                   </span>
//                 ))}
//                 {trainee.skills.length > 4 && (
//                   <span className="skill-tag-more">
//                     +{trainee.skills.length - 4}
//                   </span>
//                 )}
//               </div>
              
//               <div className="trainee-stats">
//                 <div className="trainee-stat">
//                   <span className="stat-label">Readiness Score</span>
//                   <div className="score-progress">
//                     <div className="progress-bar">
//                       <div 
//                         className="progress-fill" 
//                         style={{ width: `${trainee.score}%` }}
//                       ></div>
//                     </div>
//                     <span className="score-value">{trainee.score}%</span>
//                   </div>
//                 </div>
//                 <div className="trainee-stat">
//                   <span className="stat-label">Matched Jobs</span>
//                   <div className="matched-jobs-count">
//                     <span className="match-count">{trainee.matchedJobs.length}</span>
//                     {trainee.matchedJobs.length > 0 && (
//                       <span className="best-match">
//                         <Star size={12} />
//                         Best: {Math.max(...trainee.matchedJobs.map(j => j.matchScore))}%
//                       </span>
//                     )}
//                   </div>
//                 </div>
//               </div>
              
//               <div className="trainee-actions">
//                 <button 
//                   className="btn-action btn-profile"
//                   onClick={() => setSelectedTrainee(trainee)}
//                 >
//                   <User size={16} />
//                   View Profile
//                 </button>
//                 {trainee.matchedJobs.length > 0 ? (
//                   <button className="btn-action btn-view-matches">
//                     <Briefcase size={16} />
//                     View Matches ({trainee.matchedJobs.length})
//                   </button>
//                 ) : (
//                   <button className="btn-action btn-find-matches">
//                     <Sparkles size={16} />
//                     Find Matches
//                   </button>
//                 )}
//               </div>
//             </div>
//           ))}
//       </div>
//     </div>
//   );

//   const handleCreateJob = () => {
//     const newJobObj = {
//       ...newJob,
//       id: jobs.length + 1,
//       matches: 0,
//       filled: 0,
//       status: 'active',
//       postedDate: new Date().toISOString().split('T')[0]
//     };
//     setJobs([...jobs, newJobObj]);
//     setActiveTab('jobs');
//     setNewJob({
//       title: '',
//       department: '',
//       location: [''],
//       openings: 1,
//       requirements: '',
//       techSkills: [],
//       softSkills: [],
//       description: '',
//       salary: '',
//       expiryDate: ''
//     });
//     setTechSkills([]);
//     setSoftSkills([]);
//   };

//   const handleUpdateJob = (updatedJob) => {
//     setJobs(jobs.map(job => job.id === updatedJob.id ? updatedJob : job));
//     setSelectedJob(null);
//     setIsEditMode(false);
//     setActiveTab('jobs');
//     setTechSkills([]);
//     setSoftSkills([]);
//   };

//   const renderTraineeModal = () => {
//     if (!selectedTrainee) return null;

//     // Calculate matching projects
//     const calculateMatchingProjects = () => {
//       const traineeData = selectedTrainee.traineeData || selectedTrainee;
//       const traineeSkills = [
//         ...(traineeData.strengths || []),
//         ...(selectedTrainee.skills || [])
//       ];
      
//       return jobs.map(job => {
//         const requiredSkills = [...(job.techSkills || []), ...(job.softSkills || [])];
//         const matchedSkills = requiredSkills.filter(skill =>
//           traineeSkills.includes(skill)
//         );
//         const matchScore = Math.round((matchedSkills.length / Math.max(requiredSkills.length, 1)) * 100);
        
//         const isMapped = selectedTrainee.matchedJobs?.some(mj => mj.id === job.id);
//         const isInOpenPool = traineeData.projectMatches?.some(pm => 
//           pm.projectId === job.id && pm.status === 'open-pool'
//         );
        
//         return {
//           ...job,
//           matchScore: isNaN(matchScore) ? 0 : matchScore,
//           matchedSkills,
//           missingSkills: requiredSkills.filter(skill => !matchedSkills.includes(skill)),
//           status: isMapped ? 'mapped' : isInOpenPool ? 'open-pool' : 'pending',
//           reason: matchScore >= 80 ?
//             `Excellent match! ${matchedSkills.length} out of ${requiredSkills.length} skills match.` :
//             matchScore >= 50 ?
//             `Good potential match. Consider additional training for ${requiredSkills.length - matchedSkills.length} skills.` :
//             `Low match. Requires significant training in ${requiredSkills.length - matchedSkills.length} skills.`
//         };
//       }).filter(proj => proj.matchScore > 0)
//         .sort((a, b) => b.matchScore - a.matchScore);
//     };

//     const handleMapToProject = (projectId) => {
//       const project = jobs.find(p => p.id === projectId);
//       if (!project) return;
      
//       if (project.filled >= project.openings) {
//         alert(`No openings available for ${project.title}.`);
//         return;
//       }
      
//       setTrainees(trainees.map(t => 
//         t.id === selectedTrainee.id 
//           ? {
//               ...t,
//               matchedJobs: [
//                 ...(t.matchedJobs || []),
//                 { 
//                   id: projectId, 
//                   title: project.title, 
//                   matchScore: calculateMatchingProjects().find(p => p.id === projectId)?.matchScore || 0
//                 }
//               ],
//               traineeData: {
//                 ...t.traineeData,
//                 projectMatches: [
//                   ...(t.traineeData?.projectMatches || []),
//                   {
//                     projectId,
//                     projectTitle: project.title,
//                     status: 'mapped',
//                     date: new Date().toISOString().split('T')[0],
//                     mappedBy: userData?.name || 'HR Manager'
//                   }
//                 ]
//               }
//             }
//           : t
//       ));
      
//       setJobs(jobs.map(j => 
//         j.id === projectId 
//           ? { ...j, filled: j.filled + 1 }
//           : j
//       ));
//       alert(`${selectedTrainee.name} mapped to ${project.title}!`);
//     };

//     const traineeData = selectedTrainee.traineeData || selectedTrainee;
//     const matchingProjects = calculateMatchingProjects();

//     return (
//       <div className="modal-overlay" onClick={() => setSelectedTrainee(null)}>
//         <div className="modal-content" onClick={e => e.stopPropagation()}>
//           <div className="modal-header">
//             <div className="modal-title">
//               <User size={24} />
//               <h2>{traineeData.username || selectedTrainee.name}</h2>
//             </div>
//             <button className="modal-close" onClick={() => setSelectedTrainee(null)}>
//               <X size={24} />
//             </button>
//           </div>

//           <div className="modal-body">
//             <div className="profile-header">
//               <div className="profile-avatar">
//                 {traineeData.username?.charAt(0) || selectedTrainee.name.charAt(0)}
//               </div>
//               <div className="profile-info">
//                 <h3>{traineeData.username || selectedTrainee.name}</h3>
//                 <div className="profile-role">{traineeData.role || 'TRAINEE'}</div>
//                 <div className="profile-meta">
//                   <span className="profile-meta-item">
//                     <MapPin size={16} />
//                     {traineeData.location || selectedTrainee.location}
//                   </span>
//                   <span className="profile-meta-item">
//                     <Mail size={16} />
//                     {selectedTrainee.email}
//                   </span>
//                   <span className="profile-meta-item">
//                     <Target size={16} />
//                     DPI: {traineeData.dpi || 'N/A'}
//                   </span>
//                   <span className="profile-meta-item">
//                     <BarChart2 size={16} />
//                     Score: {selectedTrainee.score}%
//                   </span>
//                 </div>
//               </div>
//             </div>

//             <div className="info-grid">
//               <div className="info-card">
//                 <h4>
//                   <User size={16} />
//                   Basic Information
//                 </h4>
//                 <div className="info-content">
//                   <div className="info-row">
//                     <span className="info-label">User ID</span>
//                     <span className="info-value">{traineeData.userId || 'N/A'}</span>
//                   </div>
//                   <div className="info-row">
//                     <span className="info-label">ISU</span>
//                     <span className="info-value">{traineeData.isu || 'N/A'}</span>
//                   </div>
//                   <div className="info-row">
//                     <span className="info-label">Batch Rank</span>
//                     <span className="info-value">{traineeData.batchRank || 'N/A'}</span>
//                   </div>
//                   <div className="info-row">
//                     <span className="info-label">Group Rank</span>
//                     <span className="info-value">{traineeData.groupRank || 'N/A'}</span>
//                   </div>
//                   <div className="info-row">
//                     <span className="info-label">Average</span>
//                     <span className="info-value">{traineeData.average || 0}%</span>
//                   </div>
//                 </div>
//               </div>
//               <div className="info-card">
//                 <h4>
//                   <Briefcase size={16} />
//                   Employment Details
//                 </h4>
//                 <div className="info-content">
//                   <div className="info-row">
//                     <span className="info-label">Experience</span>
//                     <span className="info-value">{selectedTrainee.experience || 'N/A'}</span>
//                   </div>
//                   <div className="info-row">
//                     <span className="info-label">Education</span>
//                     <span className="info-value">{selectedTrainee.education || 'N/A'}</span>
//                   </div>
//                   <div className="info-row">
//                     <span className="info-label">Preferred Location</span>
//                     <span className="info-value">{selectedTrainee.preferredLocation || 'N/A'}</span>
//                   </div>
//                   <div className="info-row">
//                     <span className="info-label">Status</span>
//                     <span className="info-value">{selectedTrainee.status === 'ready' ? 'Job Ready' : selectedTrainee.status === 'training' ? 'In Training' : 'Inactive'}</span>
//                   </div>
//                   <div className="info-row">
//                     <span className="info-label">Projects Matched</span>
//                     <span className="info-value">{selectedTrainee.matchedJobs?.length || 0}</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="projects-section">
//               <div className="projects-header">
//                 <h3 className="section-title">
//                   <Briefcase size={18} />
//                   Project Matching
//                   <span style={{ marginLeft: '8px', fontSize: '14px', color: 'var(--text-light)' }}>
//                     ({matchingProjects.length} projects)
//                   </span>
//                 </h3>
//               </div>

//               <div className="projects-grid">
//                 {matchingProjects.map(project => {
//                   const isMapped = project.status === 'mapped';
//                   const isAvailable = project.openings > project.filled;

//                   return (
//                     <div key={project.id} className={`project-card ${isMapped ? 'mapped' : ''}`}>
//                       <div className="project-header">
//                         <div className="project-title">
//                           <h4>{project.title}</h4>
//                           <div className="project-meta">
//                             <span>
//                               <Building size={14} />
//                               {project.department}
//                             </span>
//                             <span>
//                               <MapPin size={14} />
//                               {Array.isArray(project.location) ? project.location.join(', ') : project.location}
//                             </span>
//                           </div>
//                         </div>
//                         <div className={`match-badge ${project.matchScore >= 80 ? 'high' : project.matchScore >= 50 ? 'medium' : 'low'}`}>
//                           <Target size={14} />
//                           {project.matchScore}% Match
//                         </div>
//                       </div>

//                       <div className="project-details">
//                         <div className="reason">{project.reason}</div>
//                         <div className="openings-info">
//                           <span>
//                             <Users size={14} />
//                             Openings: {project.openings - project.filled} remaining
//                           </span>
//                           <span>
//                             <Calendar size={14} />
//                             Expires: {project.expiryDate}
//                           </span>
//                         </div>
//                       </div>

//                       <div className="project-actions">
//                         {isMapped ? (
//                           <div className="status-indicator success">
//                             <CheckCircle size={16} />
//                             Mapped to Project
//                           </div>
//                         ) : (
//                           <button 
//                             className="btn-primary" 
//                             onClick={() => handleMapToProject(project.id)}
//                             disabled={!isAvailable}
//                           >
//                             <CheckCircle size={16} />
//                             {isAvailable ? 'Map to Project' : 'No Openings'}
//                           </button>
//                         )}
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>

//               {matchingProjects.length === 0 && (
//                 <div className="no-matches">
//                   <AlertCircle size={48} style={{ color: 'var(--text-light)', marginBottom: '16px' }} />
//                   <p style={{ color: 'var(--text-light)', marginBottom: '16px' }}>No matching projects found. Consider training in required skills.</p>
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="modal-footer">
//             <div>
//               <span style={{ fontSize: '14px', color: 'var(--text-light)' }}>
//                 Last updated: {new Date().toLocaleDateString()}
//               </span>
//             </div>
//             <div className="footer-actions">
//               <button className="btn-outline" onClick={() => setSelectedTrainee(null)}>
//                 <X size={16} />
//                 Close
//               </button>
//               <button className="btn-primary" onClick={() => {
//                 alert('AI recommendations generated successfully!');
//               }}>
//                 <Sparkles size={16} />
//                 Generate AI Matches
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   const renderJobModal = () => {
//     if (!selectedJob || isEditMode) return null;

//     return (
//       <div className="modal-overlay" onClick={() => setSelectedJob(null)}>
//         <div className="modal-content" onClick={e => e.stopPropagation()}>
//           <div className="modal-header">
//             <div className="modal-title">
//               <Briefcase size={24} />
//               <h2>{selectedJob.title}</h2>
//             </div>
//             <button className="modal-close" onClick={() => setSelectedJob(null)}>
//               <X size={24} />
//             </button>
//           </div>
          
//           <div className="modal-body">
//             <div className="job-details-grid">
//               <div className="detail-item">
//                 <Building size={16} />
//                 <div>
//                   <span className="detail-label">Department</span>
//                   <span className="detail-value">{selectedJob.department}</span>
//                 </div>
//               </div>
//               <div className="detail-item">
//                 <MapPin size={16} />
//                 <div>
//                   <span className="detail-label">Location</span>
//                   <span className="detail-value">{Array.isArray(selectedJob.location) ? selectedJob.location.join(', ') : selectedJob.location}</span>
//                 </div>
//               </div>
//               <div className="detail-item">
//                 <BriefcaseBusiness size={16} />
//                 <div>
//                   <span className="detail-label">Openings</span>
//                   <span className="detail-value">{selectedJob.openings} ({selectedJob.filled} filled)</span>
//                 </div>
//               </div>
//               <div className="detail-item">
//                 <Dollar size={16} />
//                 <div>
//                   <span className="detail-label">Salary</span>
//                   <span className="detail-value">{selectedJob.salary}</span>
//                 </div>
//               </div>
//               <div className="detail-item">
//                 <div className={`status-badge status-${selectedJob.status}`}>
//                   {selectedJob.status === 'active' ? 'Active' : 'Inactive'}
//                 </div>
//               </div>
//               <div className="detail-item">
//                 <CalendarDays size={16} />
//                 <div>
//                   <span className="detail-label">Posted</span>
//                   <span className="detail-value">{selectedJob.postedDate}</span>
//                 </div>
//               </div>
//               <div className="detail-item">
//                 <Calendar size={16} />
//                 <div>
//                   <span className="detail-label">Expires</span>
//                   <span className="detail-value">{selectedJob.expiryDate}</span>
//                 </div>
//               </div>
//             </div>

//             <div className="job-section">
//               <h3>Job Description</h3>
//               <p>{selectedJob.description}</p>
//             </div>

//             <div className="job-section">
//               <h3>Requirements</h3>
//               <p>{selectedJob.requirements}</p>
//             </div>

//             <div className="job-section">
//               <h3>Technical Skills</h3>
//               <div className="skills-list">
//                 {selectedJob.techSkills.map(skill => (
//                   <span key={skill} className="skill-tag" style={{ background: '#dbeafe', color: '#1e40af' }}>
//                     {skill}
//                   </span>
//                 ))}
//               </div>
//             </div>

//             <div className="job-section">
//               <h3>Soft Skills</h3>
//               <div className="skills-list">
//                 {selectedJob.softSkills.map(skill => (
//                   <span key={skill} className="skill-tag" style={{ background: '#dcfce7', color: '#166534' }}>
//                     {skill}
//                   </span>
//                 ))}
//               </div>
//             </div>

//             <div className="modal-actions">
//               <button className="btn-secondary" onClick={() => setSelectedJob(null)}>
//                 Close
//               </button>
//               <button className="btn-primary" onClick={() => {
//                 setIsEditMode(true);
//                 setActiveTab('createJob');
//                 setTechSkills(selectedJob.techSkills || []);
//                 setSoftSkills(selectedJob.softSkills || []);
//               }}>
//                 <Edit size={18} />
//                 Edit Job
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   const renderContent = () => {
//     switch (activeTab) {
//       case 'dashboard':
//         return renderDashboard();
//       case 'jobs':
//         return renderJobManagement();
//       case 'createJob':
//         return renderCreateJob();
//       case 'trainees':
//       case 'mapped':
//       case 'unmapped':
//         return renderTraineesList();
//       default:
//         return renderDashboard();
//     }
//   };

//   const sidebarItems = [
//     { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
//     { id: 'jobs', label: 'Job Management', icon: <Briefcase size={20} /> },
//     { id: 'trainees', label: 'Trainees List', icon: <Users size={20} /> },
//   ];

//   return (
//     <div className="dashboard">
//       <style>{`
//         :root {
//           --primary: #3b82f6;
//           --primary-light: #eff6ff;
//           --secondary: #6b7280;
//           --success: #10b981;
//           --warning: #f59e0b;
//           --danger: #ef4444;
//           --background: #f9fafb;
//           --card: #ffffff;
//           --border: #e5e7eb;
//           --text: #111827;
//           --text-light: #6b7280;
//         }

//         /* Add status button styles */
//         .status-button.status-active {
//           background: #d1fae5;
//           color: #065f46;
//         }
        
//         .status-button.status-inactive {
//           background: #fee2e2;
//           color: #991b1b;
//         }
        
//         .status-button:hover {
//           opacity: 0.9;
//           transform: scale(1.05);
//         }
        
//         .upload-buttons .btn-secondary {
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           padding: 8px 16px;
//         }
        
//         .upload-buttons .btn-secondary:hover {
//           background: #f3f4f6;
//         }
        
//         .skills-input .form-control {
//           margin-bottom: 8px;
//         }
        
//         .skills-tags {
//           display: flex;
//           flex-wrap: wrap;
//           gap: 8px;
//           margin-top: 8px;
//         }
        
//         .skill-tag {
//           display: inline-flex;
//           align-items: center;
//           gap: 4px;
//           padding: 4px 12px;
//           border-radius: 9999px;
//           font-size: 12px;
//           font-weight: 500;
//         }
        
//         .tag-remove {
//           background: none;
//           border: none;
//           padding: 0;
//           cursor: pointer;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           color: inherit;
//           opacity: 0.7;
//         }
        
//         .tag-remove:hover {
//           opacity: 1;
//         }

//         /* All your existing CSS remains here */
//         * {
//           margin: 0;
//           padding: 0;
//           box-sizing: border-box;
//         }

//         body {
//           font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
//           color: var(--text);
//           background: var(--background);
//         }

//         /* Modal Overlay */
//         .modal-overlay {
//           position: fixed;
//           top: 0;
//           left: 0;
//           right: 0;
//           bottom: 0;
//           background: rgba(15, 23, 42, 0.8);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           z-index: 1000;
//           padding: 20px;
//           backdrop-filter: blur(4px);
//         }

//         .modal-content {
//           background: white;
//           border-radius: 16px;
//           width: 100%;
//           max-width: 1000px;
//           max-height: 90vh;
//           overflow-y: auto;
//           box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
//           position: relative;
//         }

//         /* Header */
//         .modal-header {
//           padding: 24px 32px;
//           border-bottom: 1px solid #e5e7eb;
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           background: #f8fafc;
//           border-radius: 16px 16px 0 0;
//         }

//         .modal-title {
//           display: flex;
//           align-items: center;
//           gap: 12px;
//         }

//         .modal-title h2 {
//           font-size: 24px;
//           font-weight: 600;
//           color: #1e293b;
//           margin: 0;
//         }

//         .modal-close {
//           width: 40px;
//           height: 40px;
//           border-radius: 10px;
//           border: none;
//           background: #f1f5f9;
//           color: #64748b;
//           cursor: pointer;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           transition: all 0.2s;
//         }

//         .modal-close:hover {
//           background: #e2e8f0;
//           color: #475569;
//         }

//         /* Body */
//         .modal-body {
//           padding: 32px;
//         }

//         /* Profile Header */
//         .profile-header {
//           display: flex;
//           gap: 24px;
//           align-items: center;
//           margin-bottom: 32px;
//           padding-bottom: 32px;
//           border-bottom: 2px solid #f1f5f9;
//         }

//         .profile-avatar {
//           width: 80px;
//           height: 80px;
//           background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
//           border-radius: 16px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-size: 32px;
//           font-weight: 600;
//           color: white;
//           flex-shrink: 0;
//         }

//         .profile-info {
//           flex: 1;
//         }

//         .profile-info h3 {
//           font-size: 28px;
//           font-weight: 700;
//           color: #1e293b;
//           margin: 0 0 4px 0;
//         }

//         .profile-role {
//           display: inline-block;
//           background: #e0e7ff;
//           color: #4338ca;
//           padding: 4px 12px;
//           border-radius: 20px;
//           font-size: 12px;
//           font-weight: 600;
//           margin-bottom: 12px;
//         }

//         .profile-meta {
//           display: flex;
//           gap: 24px;
//           flex-wrap: wrap;
//         }

//         .profile-meta-item {
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           font-size: 14px;
//           color: #64748b;
//         }

//         .profile-actions {
//           display: flex;
//           gap: 8px;
//         }

//         /* Info Grid */
//         .info-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 24px;
//           margin-bottom: 32px;
//         }

//         .info-card {
//           background: #f8fafc;
//           border: 1px solid #e2e8f0;
//           border-radius: 12px;
//           padding: 20px;
//         }

//         .info-card h4 {
//           font-size: 16px;
//           font-weight: 600;
//           color: #334155;
//           margin: 0 0 16px 0;
//           display: flex;
//           align-items: center;
//           gap: 8px;
//         }

//         .info-content {
//           display: flex;
//           flex-direction: column;
//           gap: 12px;
//         }

//         .info-row {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//         }

//         .info-label {
//           font-size: 14px;
//           color: #64748b;
//         }

//         .info-value {
//           font-size: 14px;
//           font-weight: 500;
//           color: #1e293b;
//         }

//         /* Projects Section */
//         .projects-section {
//           margin-bottom: 32px;
//         }

//         .section-title {
//           font-size: 18px;
//           font-weight: 600;
//           color: #1e293b;
//           margin: 0 0 16px 0;
//           display: flex;
//           align-items: center;
//           gap: 8px;
//         }

//         .projects-header {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           margin-bottom: 20px;
//         }

//         .projects-grid {
//           display: flex;
//           flex-direction: column;
//           gap: 12px;
//         }

//         .project-card {
//           background: #f8fafc;
//           border: 1px solid #e2e8f0;
//           border-radius: 12px;
//           padding: 20px;
//           position: relative;
//         }

//         .project-card.mapped {
//           border-left: 4px solid #10b981;
//         }

//         .project-header {
//           display: flex;
//           justify-content: space-between;
//           align-items: flex-start;
//           margin-bottom: 16px;
//         }

//         .project-title h4 {
//           font-size: 16px;
//           font-weight: 600;
//           color: #1e293b;
//           margin: 0 0 8px 0;
//         }

//         .project-meta {
//           display: flex;
//           gap: 16px;
//           font-size: 13px;
//           color: #64748b;
//         }

//         .project-meta span {
//           display: flex;
//           align-items: center;
//           gap: 4px;
//         }

//         .match-badge {
//           padding: 6px 12px;
//           background: #f1f5f9;
//           border-radius: 20px;
//           font-size: 13px;
//           font-weight: 500;
//           display: flex;
//           align-items: center;
//           gap: 4px;
//         }

//         .match-badge.high {
//           background: #dcfce7;
//           color: #166534;
//         }

//         .match-badge.medium {
//           background: #fef3c7;
//           color: #92400e;
//         }

//         .match-badge.low {
//           background: #fee2e2;
//           color: #991b1b;
//         }

//         .project-details {
//           background: #f1f5f9;
//           padding: 12px;
//           border-radius: 8px;
//           margin-bottom: 16px;
//         }

//         .reason {
//           font-size: 13px;
//           color: #475569;
//           line-height: 1.5;
//           margin-bottom: 12px;
//         }

//         .openings-info {
//           display: flex;
//           gap: 16px;
//           font-size: 13px;
//           color: #64748b;
//         }

//         .openings-info span {
//           display: flex;
//           align-items: center;
//           gap: 4px;
//         }

//         .project-actions {
//           display: flex;
//           gap: 8px;
//           justify-content: flex-end;
//         }

//         .btn {
//           padding: 8px 16px;
//           border-radius: 8px;
//           border: 1px solid #d1d5db;
//           font-size: 13px;
//           font-weight: 500;
//           cursor: pointer;
//           display: flex;
//           align-items: center;
//           gap: 6px;
//           transition: all 0.2s;
//           background: white;
//         }

//         .btn:hover {
//           transform: translateY(-1px);
//         }

//         .btn-secondary {
//           background: white;
//           color: #374151;
//           border-color: #d1d5db;
//         }

//         .btn-secondary:hover {
//           background: #f9fafb;
//           border-color: #9ca3af;
//         }

//         .btn-primary {
//           background: #3b82f6;
//           color: white;
//           border-color: #3b82f6;
//         }

//         .btn-primary:hover {
//           background: #2563eb;
//           border-color: #2563eb;
//         }

//         .status-indicator {
//           padding: 8px 16px;
//           border-radius: 8px;
//           font-size: 13px;
//           font-weight: 500;
//           display: flex;
//           align-items: center;
//           gap: 6px;
//         }

//         .status-indicator.success {
//           background: #dcfce7;
//           color: #166534;
//           border: 1px solid #bbf7d0;
//         }

//         /* Modal Footer */
//         .modal-footer {
//           padding: 24px 32px;
//           border-top: 1px solid #e5e7eb;
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           background: #f8fafc;
//           border-radius: 0 0 16px 16px;
//         }

//         .footer-actions {
//           display: flex;
//           gap: 12px;
//         }

//         .btn-outline {
//           padding: 8px 16px;
//           border: 1px solid #d1d5db;
//           border-radius: 8px;
//           background: white;
//           color: #374151;
//           font-size: 14px;
//           font-weight: 500;
//           cursor: pointer;
//           display: flex;
//           align-items: center;
//           gap: 6px;
//           transition: all 0.2s;
//         }

//         .btn-outline:hover {
//           background: #f9fafb;
//           border-color: #9ca3af;
//         }

//         /* Rest of your existing CSS... */
//         .dashboard {
//           display: flex;
//           min-height: 100vh;
//         }

//         .main-content {
//           flex: 1;
//           padding: 2rem;
//           overflow-y: auto;
//           background: var(--background);
//         }

//         .dashboard-header {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           margin-bottom: 2rem;
//           padding-bottom: 1.5rem;
//           border-bottom: 1px solid var(--border);
//         }

//         .header-title h1 {
//           font-size: 1.875rem;
//           font-weight: 700;
//           color: var(--text);
//           margin-bottom: 0.5rem;
//           display: flex;
//           align-items: center;
//           gap: 0.75rem;
//         }

//         .header-subtitle {
//           color: var(--text-light);
//           font-size: 0.875rem;
//         }

//         .header-actions {
//           display: flex;
//           gap: 1rem;
//           align-items: center;
//         }

//         /* Stats Grid */
//         .stats-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
//           gap: 1.5rem;
//           margin-bottom: 2rem;
//         }

//         .stat-card {
//           background: var(--card);
//           padding: 1.5rem;
//           border-radius: 1rem;
//           border: 1px solid var(--border);
//           display: flex;
//           align-items: center;
//           gap: 1.25rem;
//           transition: all 0.3s ease;
//         }

//         .stat-card:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
//         }

//         .stat-icon {
//           width: 3.5rem;
//           height: 3.5rem;
//           border-radius: 0.75rem;
//           background: var(--primary-light);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }

//         .stat-icon-svg {
//           width: 1.75rem;
//           height: 1.75rem;
//           color: var(--primary);
//         }

//         .stat-content {
//           flex: 1;
//         }

//         .stat-content h3 {
//           font-size: 0.875rem;
//           color: var(--text-light);
//           margin-bottom: 0.5rem;
//           font-weight: 500;
//         }

//         .stat-value {
//           font-size: 2rem;
//           font-weight: 700;
//           color: var(--text);
//           margin-bottom: 0.25rem;
//           line-height: 1;
//         }

//         /* Content Grid */
//         .content-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
//           gap: 1.5rem;
//           margin-bottom: 1.5rem;
//         }

//         .content-card {
//           background: var(--card);
//           padding: 1.5rem;
//           border-radius: 1rem;
//           border: 1px solid var(--border);
//         }

//         .card-header {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           margin-bottom: 1.5rem;
//         }

//         .card-header h3 {
//           display: flex;
//           align-items: center;
//           gap: 0.75rem;
//           font-size: 1.125rem;
//           font-weight: 600;
//           color: var(--text);
//         }

//         .btn-text {
//           display: flex;
//           align-items: center;
//           gap: 0.375rem;
//           background: none;
//           border: none;
//           color: var(--primary);
//           font-size: 0.875rem;
//           font-weight: 500;
//           cursor: pointer;
//           padding: 0.5rem;
//           border-radius: 0.375rem;
//         }

//         .btn-text:hover {
//           background: var(--primary-light);
//         }

//         /* Tables */
//         .table-container {
//           overflow-x: auto;
//           border-radius: 0.75rem;
//           border: 1px solid var(--border);
//         }

//         .data-table {
//           width: 100%;
//           border-collapse: collapse;
//           font-size: 0.875rem;
//         }

//         .data-table th {
//           text-align: left;
//           padding: 1rem;
//           background: var(--primary-light);
//           color: var(--text-light);
//           font-weight: 600;
//           font-size: 0.75rem;
//           text-transform: uppercase;
//           letter-spacing: 0.05em;
//           border-bottom: 1px solid var(--border);
//         }

//         .data-table td {
//           padding: 1rem;
//           border-bottom: 1px solid var(--border);
//           color: var(--text);
//         }

//         .data-table tr:last-child td {
//           border-bottom: none;
//         }

//         .data-table tr:hover {
//           background: var(--primary-light);
//         }

//         /* Cell Styles */
//         .user-cell {
//           display: flex;
//           align-items: center;
//           gap: 0.75rem;
//         }

//         .user-avatar-sm {
//           width: 2rem;
//           height: 2rem;
//           border-radius: 50%;
//           background: var(--primary);
//           color: white;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-weight: 600;
//           font-size: 0.875rem;
//         }

//         .location-cell, .department-cell {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//           color: var(--text-light);
//         }

//         /* Score Badges */
//         .score-badge {
//           padding: 0.25rem 0.75rem;
//           border-radius: 9999px;
//           font-size: 0.75rem;
//           font-weight: 600;
//           display: inline-flex;
//           align-items: center;
//           gap: 0.25rem;
//         }

//         .score-high {
//           background: #d1fae5;
//           color: #065f46;
//         }

//         .score-medium {
//           background: #fef3c7;
//           color: #92400e;
//         }

//         .score-low {
//           background: #fee2e2;
//           color: #991b1b;
//         }

//         /* Status Badges */
//         .status-badge {
//           padding: 0.375rem 0.75rem;
//           border-radius: 9999px;
//           font-size: 0.75rem;
//           font-weight: 600;
//           display: inline-flex;
//           align-items: center;
//           gap: 0.375rem;
//         }

//         .status-approved {
//           background: #d1fae5;
//           color: #065f46;
//         }

//         .status-pending {
//           background: #fef3c7;
//           color: #92400e;
//         }

//         .status-active {
//           background: #dbeafe;
//           color: #1e40af;
//         }

//         .status-inactive {
//           background: #e5e7eb;
//           color: #6b7280;
//         }

//         .status-ready {
//           background: #d1fae5;
//           color: #065f46;
//         }

//         .status-training {
//           background: #fef3c7;
//           color: #92400e;
//         }

//         /* Action Buttons */
//         .action-buttons {
//           display: flex;
//           gap: 0.5rem;
//         }

//         .btn-icon {
//           width: 2rem;
//           height: 2rem;
//           border-radius: 0.5rem;
//           border: 1px solid var(--border);
//           background: var(--card);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           cursor: pointer;
//           color: var(--text-light);
//           transition: all 0.2s ease;
//         }

//         .btn-icon:hover {
//           background: var(--primary-light);
//           color: var(--primary);
//           border-color: var(--primary);
//         }

//         .btn-icon-view:hover {
//           background: #dbeafe;
//           color: #1e40af;
//           border-color: #1e40af;
//         }

//         .btn-icon-edit:hover {
//           background: #fef3c7;
//           color: #92400e;
//           border-color: #92400e;
//         }

//         .btn-icon-delete:hover {
//           background: #fee2e2;
//           color: #991b1b;
//           border-color: #991b1b;
//         }

//         /* Skills */
//         .skills-list {
//           display: flex;
//           flex-direction: column;
//           gap: 1rem;
//         }

//         .skill-item {
//           display: flex;
//           flex-direction: column;
//           gap: 0.5rem;
//         }

//         .skill-header {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//         }

//         .skill-name {
//           font-size: 0.875rem;
//           font-weight: 500;
//           color: var(--text);
//         }

//         .skill-stats {
//           display: flex;
//           gap: 1rem;
//           font-size: 0.75rem;
//           color: var(--text-light);
//         }

//         .skill-bar {
//           height: 0.5rem;
//           background: var(--border);
//           border-radius: 0.25rem;
//           overflow: hidden;
//         }

//         .skill-fill {
//           height: 100%;
//           background: linear-gradient(90deg, var(--primary), #8b5cf6);
//           border-radius: 0.25rem;
//         }

//         /* Section Header */
//         .section-header {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           margin-bottom: 2rem;
//         }

//         .section-header h2 {
//           display: flex;
//           align-items: center;
//           gap: 0.75rem;
//           font-size: 1.5rem;
//           font-weight: 700;
//           color: var(--text);
//         }

//         .subtitle {
//           color: var(--text-light);
//           font-size: 0.875rem;
//           margin-top: 0.25rem;
//         }

//         /* Buttons */
//         .btn-primary {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//           background: var(--primary);
//           color: white;
//           padding: 0.75rem 1.5rem;
//           border: none;
//           border-radius: 0.75rem;
//           font-weight: 600;
//           cursor: pointer;
//           transition: all 0.2s ease;
//         }

//         .btn-primary:hover {
//           background: #2563eb;
//           transform: translateY(-1px);
//           box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
//         }

//         .btn-secondary {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//           background: var(--card);
//           color: var(--text);
//           padding: 0.75rem 1.5rem;
//           border: 1px solid var(--border);
//           border-radius: 0.75rem;
//           font-weight: 600;
//           cursor: pointer;
//           transition: all 0.2s ease;
//         }

//         .btn-secondary:hover {
//           background: var(--primary-light);
//           border-color: var(--primary);
//         }

//         /* Trainees */
//         .search-filter {
//           display: flex;
//           gap: 1rem;
//           margin-bottom: 2rem;
//         }

//         .search-box {
//           flex: 1;
//           position: relative;
//         }

//         .search-box svg {
//           position: absolute;
//           left: 1rem;
//           top: 50%;
//           transform: translateY(-50%);
//           color: var(--text-light);
//         }

//         .search-input {
//           width: 100%;
//           padding: 0.75rem 1rem 0.75rem 3rem;
//           border: 1px solid var(--border);
//           border-radius: 0.75rem;
//           font-size: 0.875rem;
//           background: var(--card);
//         }

//         .search-input:focus {
//           outline: none;
//           border-color: var(--primary);
//           box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
//         }

//         .filter-group {
//           display: flex;
//           gap: 0.5rem;
//           align-items: center;
//         }

//         .btn-filter {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//           padding: 0.75rem 1rem;
//           background: var(--card);
//           border: 1px solid var(--border);
//           border-radius: 0.75rem;
//           color: var(--text);
//           font-size: 0.875rem;
//           cursor: pointer;
//         }

//         .filter-select {
//           padding: 0.75rem;
//           border: 1px solid var(--border);
//           border-radius: 0.75rem;
//           background: var(--card);
//           color: var(--text);
//           font-size: 0.875rem;
//           min-width: 120px;
//         }

//         /* View Options */
//         .view-options {
//           display: flex;
//           gap: 0.5rem;
//           background: var(--card);
//           padding: 0.25rem;
//           border-radius: 0.75rem;
//           border: 1px solid var(--border);
//         }

//         .btn-view-option {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//           padding: 0.5rem 1rem;
//           background: none;
//           border: none;
//           border-radius: 0.5rem;
//           color: var(--text-light);
//           font-size: 0.875rem;
//           font-weight: 500;
//           cursor: pointer;
//           transition: all 0.2s ease;
//         }

//         .btn-view-option.active {
//           background: var(--primary);
//           color: white;
//         }

//         /* Trainee Cards */
//         .trainees-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
//           gap: 1.5rem;
//         }

//         .trainee-card {
//           background: var(--card);
//           padding: 1.5rem;
//           border-radius: 1rem;
//           border: 1px solid var(--border);
//           transition: all 0.3s ease;
//         }

//         .trainee-card:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
//         }

//         .trainee-header {
//           display: flex;
//           justify-content: space-between;
//           align-items: flex-start;
//           margin-bottom: 1.5rem;
//         }

//         .trainee-info-main {
//           display: flex;
//           gap: 1rem;
//           align-items: center;
//         }

//         .trainee-avatar {
//           width: 3rem;
//           height: 3rem;
//           border-radius: 50%;
//           background: linear-gradient(135deg, var(--primary), #8b5cf6);
//           color: white;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-weight: 600;
//           font-size: 1rem;
//         }

//         .trainee-info h4 {
//           font-size: 1rem;
//           font-weight: 600;
//           color: var(--text);
//           margin-bottom: 0.25rem;
//         }

//         .trainee-meta {
//           display: flex;
//           flex-direction: column;
//           gap: 0.25rem;
//           font-size: 0.75rem;
//           color: var(--text-light);
//         }

//         .trainee-email, .trainee-location {
//           display: flex;
//           align-items: center;
//           gap: 0.375rem;
//         }

//         .mapping-indicator {
//           padding: 0.375rem 0.75rem;
//           border-radius: 9999px;
//           font-size: 0.75rem;
//           font-weight: 600;
//           display: flex;
//           align-items: center;
//           gap: 0.375rem;
//         }

//         .mapping-indicator.mapped {
//           background: #d1fae5;
//           color: #065f46;
//         }

//         .mapping-indicator.unmapped {
//           background: #fee2e2;
//           color: #991b1b;
//         }

//         .trainee-skills {
//           display: flex;
//           flex-wrap: wrap;
//           gap: 0.5rem;
//           margin-bottom: 1.5rem;
//         }

//         .skill-tag {
//           padding: 0.375rem 0.75rem;
//           background: var(--primary-light);
//           border-radius: 9999px;
//           font-size: 0.75rem;
//           color: var(--primary);
//           font-weight: 500;
//         }

//         .skill-tag-more {
//           padding: 0.375rem 0.75rem;
//           background: var(--border);
//           border-radius: 9999px;
//           font-size: 0.75rem;
//           color: var(--text-light);
//         }

//         .trainee-stats {
//           margin-bottom: 1.5rem;
//         }

//         .trainee-stat {
//           margin-bottom: 1rem;
//         }

//         .stat-label {
//           display: block;
//           font-size: 0.75rem;
//           color: var(--text-light);
//           margin-bottom: 0.5rem;
//           font-weight: 500;
//         }

//         .score-progress {
//           display: flex;
//           align-items: center;
//           gap: 1rem;
//         }

//         .progress-bar {
//           flex: 1;
//           height: 0.5rem;
//           background: var(--border);
//           border-radius: 0.25rem;
//           overflow: hidden;
//         }

//         .progress-fill {
//           height: 100%;
//           background: linear-gradient(90deg, var(--primary), #8b5cf6);
//           border-radius: 0.25rem;
//         }

//         .score-value {
//           font-size: 0.875rem;
//           font-weight: 600;
//           color: var(--text);
//           min-width: 2.5rem;
//           text-align: right;
//         }

//         .matched-jobs-count {
//           display: flex;
//           align-items: center;
//           gap: 1rem;
//         }

//         .match-count {
//           font-size: 1.25rem;
//           font-weight: 700;
//           color: var(--text);
//         }

//         .best-match {
//           display: flex;
//           align-items: center;
//           gap: 0.25rem;
//           font-size: 0.75rem;
//           color: var(--success);
//           font-weight: 600;
//         }

//         .trainee-actions {
//           display: flex;
//           gap: 0.75rem;
//         }

//         .btn-action {
//           flex: 1;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           gap: 0.5rem;
//           padding: 0.75rem;
//           border: 1px solid var(--border);
//           border-radius: 0.75rem;
//           background: var(--card);
//           color: var(--text);
//           font-size: 0.875rem;
//           font-weight: 500;
//           cursor: pointer;
//           transition: all 0.2s ease;
//         }

//         .btn-action:hover {
//           background: var(--primary-light);
//           color: var(--primary);
//           border-color: var(--primary);
//         }

//         .btn-profile:hover {
//           background: #e0e7ff;
//           color: #3730a3;
//           border-color: #3730a3;
//         }

//         .btn-find-matches:hover {
//           background: #dbeafe;
//           color: #1e40af;
//           border-color: #1e40af;
//         }

//         .btn-view-matches:hover {
//           background: #a7f3d0;
//           color: #065f46;
//           border-color: #065f46;
//         }

//         /* Form Styles */
//         .form-card {
//           background: var(--card);
//           padding: 2rem;
//           border-radius: 1rem;
//           border: 1px solid var(--border);
//         }

//         .form-section {
//           margin-bottom: 2rem;
//           padding-bottom: 2rem;
//           border-bottom: 1px solid var(--border);
//         }

//         .form-section:last-child {
//           margin-bottom: 0;
//           padding-bottom: 0;
//           border-bottom: none;
//         }

//         .form-section-title {
//           display: flex;
//           align-items: center;
//           gap: 0.75rem;
//           font-size: 1.125rem;
//           font-weight: 600;
//           color: var(--text);
//           margin-bottom: 1.5rem;
//         }

//         .form-row {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
//           gap: 1.5rem;
//           margin-bottom: 1.5rem;
//         }

//         .form-group {
//           margin-bottom: 1.5rem;
//         }

//         .form-group label {
//           display: flex;
//           align-items: center;
//           gap: 0.375rem;
//           margin-bottom: 0.5rem;
//           font-weight: 500;
//           color: var(--text);
//           font-size: 0.875rem;
//         }

//         .required {
//           color: var(--danger);
//         }

//         .form-control {
//           width: 100%;
//           padding: 0.75rem 1rem;
//           border: 1px solid var(--border);
//           border-radius: 0.75rem;
//           font-size: 0.875rem;
//           background: var(--card);
//           transition: all 0.2s ease;
//         }

//         .form-control:focus {
//           outline: none;
//           border-color: var(--primary);
//           box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
//         }

//         .form-actions {
//           display: flex;
//           gap: 1rem;
//           justify-content: flex-end;
//           margin-top: 2rem;
//           padding-top: 2rem;
//           border-top: 1px solid var(--border);
//         }

//         /* Job Details */
//         .job-details-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
//           gap: 1.5rem;
//           margin-bottom: 2rem;
//         }

//         .detail-item {
//           display: flex;
//           align-items: center;
//           gap: 0.75rem;
//         }

//         .detail-label {
//           display: block;
//           font-size: 0.75rem;
//           color: var(--text-light);
//           margin-bottom: 0.25rem;
//         }

//         .detail-value {
//           font-size: 0.875rem;
//           color: var(--text);
//           font-weight: 500;
//         }

//         .job-section {
//           margin-bottom: 2rem;
//         }

//         .job-section h3 {
//           font-size: 1.125rem;
//           font-weight: 600;
//           color: var(--text);
//           margin-bottom: 1rem;
//         }

//         .job-section p {
//           color: var(--text-light);
//           line-height: 1.6;
//           margin-bottom: 1rem;
//         }

//         .job-stats {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
//           gap: 2rem;
//         }

//         .job-stat {
//           display: flex;
//           flex-direction: column;
//           gap: 0.5rem;
//         }

//         .job-stat .stat-label {
//           font-size: 0.875rem;
//           color: var(--text-light);
//         }

//         .job-stat .stat-value {
//           font-size: 2rem;
//           font-weight: 700;
//           color: var(--text);
//         }

//         .modal-actions {
//           display: flex;
//           gap: 1rem;
//           justify-content: flex-end;
//           padding-top: 1.5rem;
//           border-top: 1px solid var(--border);
//         }

//         /* Responsive */
//         @media (max-width: 768px) {
//           .main-content {
//             padding: 1rem;
//           }

//           .stats-grid {
//             grid-template-columns: 1fr;
//           }

//           .section-header {
//             flex-direction: column;
//             gap: 1rem;
//             align-items: stretch;
//           }

//           .search-filter {
//             flex-direction: column;
//           }

//           .trainees-grid {
//             grid-template-columns: 1fr;
//           }

//           .trainee-actions {
//             flex-direction: column;
//           }

//           .modal-content {
//             width: 95%;
//           }

//           .header-actions {
//             flex-direction: column;
//             align-items: stretch;
//           }

//           .info-grid {
//             grid-template-columns: 1fr;
//           }
//         }

//         @media (max-width: 640px) {
//           .content-grid {
//             grid-template-columns: 1fr;
//           }

//           .action-buttons {
//             flex-wrap: wrap;
//           }

//           .btn-action {
//             min-height: 3rem;
//           }

//           .form-actions {
//             flex-direction: column;
//           }

//           .modal-actions {
//             flex-direction: column;
//           }
//         }
//       `}</style>

//       <Sidebar 
//         items={sidebarItems}
//         activeTab={activeTab}
//         onTabChange={setActiveTab}
//         userData={userData}
//         onLogout={onLogout}
//       />
      
//       <div className="main-content">
//         <div className="dashboard-header">
//           <div className="header-title">
//             <h1>
//               <LayoutDashboard size={28} />
//               HR Dashboard
//             </h1>
//             <div className="header-subtitle">
//               Welcome back, {userData?.name || 'HR Manager'} | Talent Management & Job Allocation
//             </div>
//           </div>
//           <div className="header-actions">
//             {/* <button className="btn-primary" onClick={() => {
//               alert('Report generation started. Check reports section.');
//             }}>
//               <Download size={18} />
//               Generate Report
//             </button> */}
//           </div>
//         </div>
        
//         {renderContent()}
//       </div>
      
//       {renderHiddenFileInputs()}
//       {renderExcelTemplateModal()}
//       {renderWordTemplateModal()}
//       {renderJobModal()}
//       {renderTraineeModal()}
//     </div>
//   );
// }

// export default DashboardHR;








// import React, { useState, useEffect } from 'react';
// import {
//   LayoutDashboard,
//   Briefcase,
//   Users,
//   BarChart2,
//   FileText,
//   ExternalLink,
//   Lightbulb,
//   BarChart3,
//   LogOut,
//   TrendingUp,
//   CheckCircle,
//   Clock,
//   MapPin,
//   DollarSign,
//   Calendar,
//   Edit,
//   Trash2,
//   Eye,
//   Search,
//   Filter,
//   X,
//   ChevronRight,
//   User,
//   Mail,
//   Star,
//   Award,
//   Target,
//   PieChart,
//   Download,
//   Bell,
//   Settings,
//   Plus,
//   ArrowLeft,
//   Check,
//   AlertCircle,
//   Link,
//   GraduationCap,
//   BriefcaseBusiness,
//   Building,
//   Map,
//   DollarSign as Dollar,
//   CalendarDays,
//   BookOpen,
//   Brain,
//   Sparkles,
//   Zap,
//   ThumbsUp,
//   TrendingDown,
//   FileSpreadsheet,
//   File,
//   Upload
// } from 'lucide-react';
// import Navbar from './Navbar';
// import Sidebar from './Sidebar';
// import { jobAPI } from '../api/axios'; // Import the API services

// function DashboardHR({ userData, onLogout }) {
//   const [activeTab, setActiveTab] = useState('dashboard');
//   const [selectedJob, setSelectedJob] = useState(null);
//   const [selectedTrainee, setSelectedTrainee] = useState(null);
//   const [isEditMode, setIsEditMode] = useState(false);
//   const [showExcelTemplate, setShowExcelTemplate] = useState(false);
//   const [showWordTemplate, setShowWordTemplate] = useState(false);
//   const [techSkills, setTechSkills] = useState([]);
//   const [softSkills, setSoftSkills] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
  
//   const [jobs, setJobs] = useState([]);
//   const [trainees, setTrainees] = useState([]);

//   // State for new job creation
//   const [newJob, setNewJob] = useState({
//     title: '',
//     department: '',
//     location: [''],
//     openings: 1,
//     requirements: '',
//     techSkills: [],
//     softSkills: [],
//     description: '',
//     salary: '',
//     expiryDate: ''
//   });

//   // Sidebar items configuration
//   const sidebarItems = [
//     { id: 'dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
//     { id: 'jobs', icon: <Briefcase size={20} />, label: 'Job Management' },
//     { id: 'trainees', icon: <Users size={20} />, label: 'Trainees' },
//     { id: 'analytics', icon: <BarChart3 size={20} />, label: 'Analytics' },
//     { id: 'reports', icon: <FileText size={20} />, label: 'Reports' },
//     { id: 'settings', icon: <Settings size={20} />, label: 'Settings' }
//   ];

//   // Fetch jobs on component mount
//   useEffect(() => {
//     if (activeTab === 'dashboard' || activeTab === 'jobs' || activeTab === 'createJob') {
//       fetchJobs();
//     }
//   }, [activeTab]);

//   // Fetch jobs from backend
//   const fetchJobs = async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const response = await jobAPI.getAllJobs();
//       setJobs(response);
//     } catch (err) {
//       setError('Failed to fetch jobs. Please try again.');
//       console.error('Error fetching jobs:', err);
      
//       // Fallback to mock data if API fails
//       setJobs([
//         { 
//           id: 1, 
//           title: 'Frontend Developer', 
//           department: 'Technology', 
//           location: ['Hyderabad', 'Bangalore'], 
//           openings: 5, 
//           filled: 2, 
//           matches: 15, 
//           status: 'active',
//           description: 'Develop and maintain responsive web applications.',
//           requirements: '3+ years of React experience',
//           techSkills: ['React', 'JavaScript', 'TypeScript'],
//           softSkills: ['Communication', 'Teamwork'],
//           salary: '$85,000 - $110,000',
//           postedDate: '2024-01-15',
//           expiryDate: '2024-03-15'
//         }
//       ]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Toggle job status with backend call
//   const toggleJobStatus = async (jobId) => {
//     try {
//       await jobAPI.toggleJobStatus(jobId);
      
//       // Update local state
//       setJobs(jobs.map(job => 
//         job.id === jobId 
//           ? { ...job, status: job.status === 'active' ? 'inactive' : 'active' }
//           : job
//       ));
      
//       alert('Job status updated successfully!');
//     } catch (err) {
//       console.error('Error toggling job status:', err);
//       alert('Failed to update job status. Please try again.');
//     }
//   };

//   // Handle Excel upload with backend
//   const handleExcelUpload = async (event) => {
//     const file = event.target.files[0];
//     if (!file) return;

//     // Validate file type
//     const validExtensions = ['.xlsx', '.xls', '.csv'];
//     const fileExtension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
    
//     if (!validExtensions.includes(fileExtension)) {
//       alert('Please upload a valid Excel file (.xlsx, .xls, .csv)');
//       event.target.value = null;
//       return;
//     }

//     // Validate file size (10MB limit)
//     if (file.size > 10 * 1024 * 1024) {
//       alert('File size must be less than 10MB');
//       event.target.value = null;
//       return;
//     }

//     try {
//       setLoading(true);
//       const response = await jobAPI.uploadExcel(file);
      
//       // Refresh jobs list
//       await fetchJobs();
      
//       alert(`Excel file uploaded successfully! ${response.created_jobs || 0} jobs created.`);
//     } catch (err) {
//       console.error('Error uploading Excel:', err);
//       alert('Failed to upload Excel file. Please check the format and try again.');
//     } finally {
//       setLoading(false);
//       event.target.value = null;
//     }
//   };

//   // Handle Word upload with backend
//   const handleWordUpload = async (event) => {
//     const file = event.target.files[0];
//     if (!file) return;

//     // Validate file type
//     const validExtensions = ['.doc', '.docx'];
//     const fileExtension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
    
//     if (!validExtensions.includes(fileExtension)) {
//       alert('Please upload a valid Word document (.doc, .docx)');
//       event.target.value = null;
//       return;
//     }

//     // Validate file size (10MB limit)
//     if (file.size > 10 * 1024 * 1024) {
//       alert('File size must be less than 10MB');
//       event.target.value = null;
//       return;
//     }

//     try {
//       setLoading(true);
//       const response = await jobAPI.uploadWord(file);
      
//       // Refresh jobs list
//       await fetchJobs();
      
//       alert(`Word document uploaded successfully! ${response.created_jobs || 0} jobs created.`);
//     } catch (err) {
//       console.error('Error uploading Word:', err);
//       alert('Failed to upload Word document. Please check the format and try again.');
//     } finally {
//       setLoading(false);
//       event.target.value = null;
//     }
//   };

//   // Download Excel template
//   const handleDownloadExcelTemplate = async () => {
//     try {
//       setLoading(true);
//       const blob = await jobAPI.downloadExcelTemplate();
      
//       // Create download link
//       const url = window.URL.createObjectURL(blob);
//       const a = document.createElement('a');
//       a.href = url;
//       a.download = 'job_template.xlsx';
//       document.body.appendChild(a);
//       a.click();
//       window.URL.revokeObjectURL(url);
//       document.body.removeChild(a);
      
//       alert('Excel template downloaded successfully!');
//     } catch (err) {
//       console.error('Error downloading Excel template:', err);
//       alert('Failed to download Excel template. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Download Word template
//   const handleDownloadWordTemplate = async () => {
//     try {
//       setLoading(true);
//       const blob = await jobAPI.downloadWordTemplate();
      
//       // Create download link
//       const url = window.URL.createObjectURL(blob);
//       const a = document.createElement('a');
//       a.href = url;
//       a.download = 'job_template.docx';
//       document.body.appendChild(a);
//       a.click();
//       window.URL.revokeObjectURL(url);
//       document.body.removeChild(a);
      
//       alert('Word template downloaded successfully!');
//     } catch (err) {
//       console.error('Error downloading Word template:', err);
//       alert('Failed to download Word template. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Create new job with backend
//   const handleCreateJob = async () => {
//     // Validate required fields
//     if (!newJob.title || !newJob.department || !newJob.description || !newJob.requirements) {
//       alert('Please fill in all required fields');
//       return;
//     }

//     try {
//       setLoading(true);
//       const jobData = {
//         ...newJob,
//         location: newJob.location.filter(loc => loc.trim() !== ''),
//         techSkills: techSkills,
//         softSkills: softSkills,
//         status: 'active',
//         filled: 0,
//         matches: 0,
//         postedDate: new Date().toISOString().split('T')[0]
//       };

//       const response = await jobAPI.createJob(jobData);
      
//       // Refresh jobs list
//       await fetchJobs();
      
//       // Reset form
//       setNewJob({
//         title: '',
//         department: '',
//         location: [''],
//         openings: 1,
//         requirements: '',
//         techSkills: [],
//         softSkills: [],
//         description: '',
//         salary: '',
//         expiryDate: ''
//       });
//       setTechSkills([]);
//       setSoftSkills([]);
      
//       // Switch to jobs tab
//       setActiveTab('jobs');
      
//       alert('Job created successfully!');
//     } catch (err) {
//       console.error('Error creating job:', err);
//       alert('Failed to create job. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Update existing job with backend
//   const handleUpdateJob = async (updatedJob) => {
//     try {
//       setLoading(true);
//       await jobAPI.updateJob(updatedJob.id, updatedJob);
      
//       // Refresh jobs list
//       await fetchJobs();
      
//       setSelectedJob(null);
//       setIsEditMode(false);
//       setActiveTab('jobs');
//       setTechSkills([]);
//       setSoftSkills([]);
      
//       alert('Job updated successfully!');
//     } catch (err) {
//       console.error('Error updating job:', err);
//       alert('Failed to update job. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Delete job with backend
//   const handleDeleteJob = async (jobId) => {
//     if (!window.confirm('Are you sure you want to delete this job?')) {
//       return;
//     }

//     try {
//       setLoading(true);
//       await jobAPI.deleteJob(jobId);
      
//       // Update local state
//       setJobs(jobs.filter(j => j.id !== jobId));
      
//       alert('Job deleted successfully!');
//     } catch (err) {
//       console.error('Error deleting job:', err);
//       alert('Failed to delete job. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Helper functions for skills
//   const removeTechSkill = (index) => {
//     const updatedSkills = techSkills.filter((_, i) => i !== index);
//     setTechSkills(updatedSkills);
//     if (selectedJob && isEditMode) {
//       setSelectedJob({...selectedJob, techSkills: updatedSkills});
//     } else {
//       setNewJob({
//         ...newJob,
//         techSkills: updatedSkills
//       });
//     }
//   };

//   const removeSoftSkill = (index) => {
//     const updatedSkills = softSkills.filter((_, i) => i !== index);
//     setSoftSkills(updatedSkills);
//     if (selectedJob && isEditMode) {
//       setSelectedJob({...selectedJob, softSkills: updatedSkills});
//     } else {
//       setNewJob({
//         ...newJob,
//         softSkills: updatedSkills
//       });
//     }
//   };

//   // Helper functions for skills input
//   const handleTechSkillAdd = (e) => {
//     if (e.key === 'Enter' || e.key === ',') {
//       e.preventDefault();
//       const skill = e.target.value.trim();
//       if (skill && !techSkills.includes(skill)) {
//         const updatedSkills = [...techSkills, skill];
//         setTechSkills(updatedSkills);
//         if (selectedJob && isEditMode) {
//           setSelectedJob({...selectedJob, techSkills: updatedSkills});
//         } else {
//           setNewJob({
//             ...newJob,
//             techSkills: updatedSkills
//           });
//         }
//         e.target.value = '';
//       }
//     }
//   };

//   const handleSoftSkillAdd = (e) => {
//     if (e.key === 'Enter' || e.key === ',') {
//       e.preventDefault();
//       const skill = e.target.value.trim();
//       if (skill && !softSkills.includes(skill)) {
//         const updatedSkills = [...softSkills, skill];
//         setSoftSkills(updatedSkills);
//         if (selectedJob && isEditMode) {
//           setSelectedJob({...selectedJob, softSkills: updatedSkills});
//         } else {
//           setNewJob({
//             ...newJob,
//             softSkills: updatedSkills
//           });
//         }
//         e.target.value = '';
//       }
//     }
//   };

//   // Render functions

//   // Hidden file inputs
//   const renderHiddenFileInputs = () => (
//     <>
//       <input
//         type="file"
//         id="excelUpload"
//         accept=".xlsx,.xls,.csv"
//         style={{ display: 'none' }}
//         onChange={handleExcelUpload}
//       />
//       <input
//         type="file"
//         id="wordUpload"
//         accept=".doc,.docx"
//         style={{ display: 'none' }}
//         onChange={handleWordUpload}
//       />
//     </>
//   );

//   // Update Excel Template Modal to include download button
//   const renderExcelTemplateModal = () => {
//     if (!showExcelTemplate) return null;

//     return (
//       <div className="modal-overlay" onClick={() => setShowExcelTemplate(false)}>
//         <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '600px' }}>
//           <div className="modal-header">
//             <div className="modal-title">
//               <FileSpreadsheet size={24} />
//               <h2>Excel Upload Template</h2>
//             </div>
//             <button className="modal-close" onClick={() => setShowExcelTemplate(false)}>
//               <X size={24} />
//             </button>
//           </div>
          
//           <div className="modal-body">
//             <div className="template-instructions">
//               <h3>How to format your Excel file:</h3>
//               <ol style={{ marginLeft: '20px', marginTop: '16px' }}>
//                 <li>Use the following columns in order:</li>
//                 <ul style={{ marginLeft: '20px', marginTop: '8px' }}>
//                   <li>Title (Job Title)</li>
//                   <li>Department</li>
//                   <li>Location (comma-separated for multiple locations)</li>
//                   <li>Openings (Number)</li>
//                   <li>Requirements</li>
//                   <li>Tech Skills (comma-separated)</li>
//                   <li>Soft Skills (comma-separated)</li>
//                   <li>Description</li>
//                   <li>Expiry Date (YYYY-MM-DD)</li>
//                 </ul>
//                 <li style={{ marginTop: '16px' }}>Save as .xlsx or .csv format</li>
//                 <li>Maximum file size: 10MB</li>
//                 <li>Do not modify the column headers</li>
//               </ol>
              
//               <div className="sample-data" style={{ marginTop: '24px', padding: '16px', background: '#f8fafc', borderRadius: '8px' }}>
//                 <h4>Sample Row:</h4>
//                 <pre style={{ 
//                   background: '#e2e8f0', 
//                   padding: '12px', 
//                   borderRadius: '6px',
//                   marginTop: '8px',
//                   fontSize: '12px',
//                   overflowX: 'auto'
//                 }}>
//                   Frontend Developer,Technology,Hyderabad,Bangalore,3,3+ years React experience...,React,JavaScript,TypeScript,Communication,Teamwork,Develop web applications...,2024-03-15
//                 </pre>
//               </div>
//             </div>
//           </div>
          
//           <div className="modal-actions">
//             <button className="btn-secondary" onClick={() => setShowExcelTemplate(false)}>
//               Close
//             </button>
//             <button className="btn-secondary" onClick={handleDownloadExcelTemplate}>
//               <Download size={18} />
//               Download Template
//             </button>
//             <button className="btn-primary" onClick={() => {
//               document.getElementById('excelUpload').click();
//               setShowExcelTemplate(false);
//             }}>
//               <Upload size={18} />
//               Upload Excel
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   // Update Word Template Modal to include download button
//   const renderWordTemplateModal = () => {
//     if (!showWordTemplate) return null;

//     return (
//       <div className="modal-overlay" onClick={() => setShowWordTemplate(false)}>
//         <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '600px' }}>
//           <div className="modal-header">
//             <div className="modal-title">
//               <File size={24} />
//               <h2>Word Document Template</h2>
//             </div>
//             <button className="modal-close" onClick={() => setShowWordTemplate(false)}>
//               <X size={24} />
//             </button>
//           </div>
          
//           <div className="modal-body">
//             <div className="template-instructions">
//               <h3>Document Format Requirements:</h3>
//               <div style={{ marginTop: '16px' }}>
//                 <h4>Required Sections:</h4>
//                 <ul style={{ marginLeft: '20px', marginTop: '8px' }}>
//                   <li><strong>Job Title:</strong> Clear and descriptive</li>
//                   <li><strong>Department:</strong> Specify the department</li>
//                   <li><strong>Locations:</strong> List all locations (one per line)</li>
//                   <li><strong>Number of Openings:</strong> Specify the count</li>
//                   <li><strong>Technical Requirements:</strong> List technical skills and qualifications</li>
//                   <li><strong>Soft Skills:</strong> List desired soft skills</li>
//                   <li><strong>Job Description:</strong> Detailed responsibilities</li>
//                   <li><strong>Application Deadline:</strong> Date in YYYY-MM-DD format</li>
//                 </ul>
//               </div>
              
//               <div className="format-example" style={{ marginTop: '24px', padding: '16px', background: '#f8fafc', borderRadius: '8px' }}>
//                 <h4>Format Example:</h4>
//                 <div style={{ 
//                   background: 'white', 
//                   padding: '16px', 
//                   borderRadius: '6px',
//                   marginTop: '8px',
//                   border: '1px solid #e5e7eb'
//                 }}>
//                   <p><strong>Job Title:</strong> Frontend Developer</p>
//                   <p><strong>Department:</strong> Technology</p>
//                   <p><strong>Locations:</strong><br />- Hyderabad<br />- Bangalore</p>
//                   <p><strong>Openings:</strong> 3</p>
//                   <p><strong>Technical Skills:</strong> React, JavaScript, TypeScript, CSS, HTML5</p>
//                   <p><strong>Soft Skills:</strong> Communication, Teamwork, Problem Solving</p>
//                   <p><strong>Description:</strong> [Detailed description here...]</p>
//                   <p><strong>Deadline:</strong> 2024-03-15</p>
//                 </div>
//               </div>
//             </div>
//           </div>
          
//           <div className="modal-actions">
//             <button className="btn-secondary" onClick={() => setShowWordTemplate(false)}>
//               Close
//             </button>
//             <button className="btn-secondary" onClick={handleDownloadWordTemplate}>
//               <Download size={18} />
//               Download Template
//             </button>
//             <button className="btn-primary" onClick={() => {
//               document.getElementById('wordUpload').click();
//               setShowWordTemplate(false);
//             }}>
//               <Upload size={18} />
//               Upload Word Doc
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   // Update renderJobManagement to handle loading state
//   const renderJobManagement = () => (
//     <div className="job-management">
//       <div className="section-header">
//         <div className="header-title">
//           <h2>
//             <Briefcase size={24} />
//             Job Profiles Management
//           </h2>
//           <p className="subtitle">Manage and track all job positions</p>
//         </div>
//         <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
//           <div className="upload-buttons" style={{ display: 'flex', gap: '8px' }}>
//             <button 
//               className="btn-secondary"
//               onClick={() => setShowExcelTemplate(true)}
//               style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
//               disabled={loading}
//             >
//               <FileSpreadsheet size={18} />
//               Upload Excel
//             </button>
//             <button 
//               className="btn-secondary"
//               onClick={() => setShowWordTemplate(true)}
//               style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
//               disabled={loading}
//             >
//               <File size={18} />
//               Upload Word
//             </button>
//           </div>
//           <button 
//             className="btn-primary"
//             onClick={() => {
//               setSelectedJob(null);
//               setIsEditMode(false);
//               setActiveTab('createJob');
//             }}
//             disabled={loading}
//           >
//             <Plus size={18} />
//             Create New Job
//           </button>
//         </div>
//       </div>

//       {loading && (
//         <div className="loading-overlay">
//           <div className="loading-spinner"></div>
//           <p>Loading jobs...</p>
//         </div>
//       )}

//       {error && (
//         <div className="error-message" style={{ 
//           background: '#fee2e2', 
//           color: '#991b1b', 
//           padding: '12px', 
//           borderRadius: '8px',
//           marginBottom: '16px'
//         }}>
//           <AlertCircle size={20} />
//           <span>{error}</span>
//         </div>
//       )}

//       {jobs.length === 0 && !loading ? (
//         <div className="no-data" style={{ 
//           textAlign: 'center', 
//           padding: '48px', 
//           color: '#6b7280'
//         }}>
//           <Briefcase size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
//           <h3>No Jobs Found</h3>
//           <p>Create your first job profile or upload jobs via Excel/Word</p>
//         </div>
//       ) : (
//         <div className="table-container">
//           <table className="data-table">
//             <thead>
//               <tr>
//                 <th>Job Title</th>
//                 <th>Department</th>
//                 <th>Location(s)</th>
//                 <th>Openings</th>
//                 <th>Filled</th>
//                 <th>Matches</th>
//                 <th>Status</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {jobs.map(job => (
//                 <tr key={job.id}>
//                   <td>
//                     <div className="job-title-cell">
//                       <div className="job-icon">
//                         <BriefcaseBusiness size={16} />
//                       </div>
//                       <span className="font-medium">{job.title}</span>
//                     </div>
//                   </td>
//                   <td>
//                     <div className="department-cell">
//                       <Building size={14} />
//                       {job.department}
//                     </div>
//                   </td>
//                   <td>
//                     <div className="location-cell">
//                       <MapPin size={14} />
//                       {Array.isArray(job.location) ? job.location.join(', ') : job.location}
//                     </div>
//                   </td>
//                   <td>
//                     <div className="openings-cell">
//                       {job.openings}
//                     </div>
//                   </td>
//                   <td>
//                     <div className={`filled-cell ${job.filled === job.openings ? 'filled-complete' : ''}`}>
//                       {job.filled}/{job.openings}
//                     </div>
//                   </td>
//                   <td>
//                     <div className="matches-cell">
//                       {job.matches}
//                     </div>
//                   </td>
//                   <td>
//                     <button 
//                       className={`status-button ${job.status === 'active' ? 'status-active' : 'status-inactive'}`}
//                       onClick={() => toggleJobStatus(job.id)}
//                       disabled={loading}
//                       style={{
//                         padding: '4px 12px',
//                         borderRadius: '9999px',
//                         border: 'none',
//                         fontSize: '12px',
//                         fontWeight: '600',
//                         cursor: loading ? 'not-allowed' : 'pointer',
//                         display: 'inline-flex',
//                         alignItems: 'center',
//                         gap: '4px',
//                         opacity: loading ? 0.7 : 1
//                       }}
//                     >
//                       {job.status === 'active' ? (
//                         <>
//                           <CheckCircle size={12} />
//                           Active
//                         </>
//                       ) : (
//                         <>
//                           <X size={12} />
//                           Inactive
//                         </>
//                       )}
//                     </button>
//                   </td>
//                   <td>
//                     <div className="action-buttons">
//                       <button 
//                         className="btn-icon btn-icon-view"
//                         onClick={() => {
//                           setSelectedJob(job);
//                           setIsEditMode(false);
//                         }}
//                         disabled={loading}
//                       >
//                         <Eye size={16} />
//                       </button>
//                       <button 
//                         className="btn-icon btn-icon-edit"
//                         onClick={() => {
//                           setSelectedJob(job);
//                           setIsEditMode(true);
//                           setActiveTab('createJob');
//                           setTechSkills(job.techSkills || []);
//                           setSoftSkills(job.softSkills || []);
//                         }}
//                         disabled={loading}
//                       >
//                         <Edit size={16} />
//                       </button>
//                       <button 
//                         className="btn-icon btn-icon-delete"
//                         onClick={() => handleDeleteJob(job.id)}
//                         disabled={loading}
//                       >
//                         <Trash2 size={16} />
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );

//   // Update renderCreateJob form submission
//   const renderCreateJob = () => {
//     const jobToEdit = selectedJob || newJob;
//     const isEditing = !!selectedJob && isEditMode;

//     const handleSubmit = async (e) => {
//       e.preventDefault();
      
//       if (isEditing) {
//         await handleUpdateJob(jobToEdit);
//       } else {
//         await handleCreateJob();
//       }
//     };

//     return (
//       <div className="create-job">
//         <div className="section-header">
//           <div className="header-title">
//             <h2>
//               {isEditing ? (
//                 <>
//                   <Edit size={24} />
//                   Edit Job Profile
//                 </>
//               ) : (
//                 <>
//                   <Plus size={24} />
//                   Create New Job Profile
//                 </>
//               )}
//             </h2>
//             <p className="subtitle">
//               {isEditing ? 'Update existing job details' : 'Fill in the details to create a new job position'}
//             </p>
//           </div>
//           <button 
//             className="btn-secondary"
//             onClick={() => {
//               setSelectedJob(null);
//               setIsEditMode(false);
//               setActiveTab('jobs');
//               setNewJob({
//                 title: '',
//                 department: '',
//                 location: [''],
//                 openings: 1,
//                 requirements: '',
//                 techSkills: [],
//                 softSkills: [],
//                 description: '',
//                 salary: '',
//                 expiryDate: ''
//               });
//               setTechSkills([]);
//               setSoftSkills([]);
//             }}
//             disabled={loading}
//           >
//             <ArrowLeft size={18} />
//             Back to Jobs
//           </button>
//         </div>

//         {loading && (
//           <div className="loading-overlay">
//             <div className="loading-spinner"></div>
//             <p>{isEditing ? 'Updating job...' : 'Creating job...'}</p>
//           </div>
//         )}

//         <div className="form-card">
//           <form onSubmit={handleSubmit}>
//             <div className="form-section">
//               <h3 className="form-section-title">
//                 <Briefcase size={20} />
//                 Basic Information
//               </h3>
//               <div className="form-row">
//                 <div className="form-group">
//                   <label>
//                     <span className="required">*</span>
//                     Job Title
//                   </label>
//                   <input
//                     type="text"
//                     className="form-control"
//                     value={jobToEdit.title}
//                     onChange={(e) => isEditing ? 
//                       setSelectedJob({...jobToEdit, title: e.target.value}) :
//                       setNewJob({...newJob, title: e.target.value})
//                     }
//                     required
//                     placeholder="e.g., Senior Frontend Developer"
//                     disabled={loading}
//                   />
//                 </div>
//                 <div className="form-group">
//                   <label>
//                     <span className="required">*</span>
//                     Department
//                   </label>
//                   <select
//                     className="form-control"
//                     value={jobToEdit.department}
//                     onChange={(e) => isEditing ? 
//                       setSelectedJob({...jobToEdit, department: e.target.value}) :
//                       setNewJob({...newJob, department: e.target.value})
//                     }
//                     required
//                     disabled={loading}
//                   >
//                     <option value="">Select Department</option>
//                     <option value="Technology">Technology</option>
//                     <option value="Analytics">Analytics</option>
//                     <option value="Design">Design</option>
//                     <option value="Operations">Operations</option>
//                     <option value="Marketing">Marketing</option>
//                     <option value="Sales">Sales</option>
//                   </select>
//                 </div>
//               </div>

//               {/* Multiple Locations */}
//               <div className="form-group">
//                 <label>
//                   <span className="required">*</span>
//                   Locations
//                   <span style={{ fontSize: '12px', color: '#6b7280', marginLeft: '8px' }}>
//                     (Add multiple locations if needed)
//                   </span>
//                 </label>
//                 {jobToEdit.location.map((loc, index) => (
//                   <div key={index} style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
//                     <input
//                       type="text"
//                       className="form-control"
//                       value={loc}
//                       onChange={(e) => {
//                         if (isEditing) {
//                           const newLocs = [...jobToEdit.location];
//                           newLocs[index] = e.target.value;
//                           setSelectedJob({...jobToEdit, location: newLocs});
//                         } else {
//                           const newLocs = [...newJob.location];
//                           newLocs[index] = e.target.value;
//                           setNewJob({...newJob, location: newLocs});
//                         }
//                       }}
//                       required={index === 0}
//                       placeholder="e.g., Hyderabad"
//                       disabled={loading}
//                     />
//                     {jobToEdit.location.length > 1 && (
//                       <button
//                         type="button"
//                         className="btn-icon"
//                         onClick={() => {
//                           if (isEditing) {
//                             const newLocs = jobToEdit.location.filter((_, i) => i !== index);
//                             setSelectedJob({...jobToEdit, location: newLocs});
//                           } else {
//                             const newLocs = newJob.location.filter((_, i) => i !== index);
//                             setNewJob({...newJob, location: newLocs});
//                           }
//                         }}
//                         disabled={loading}
//                         style={{ 
//                           width: '40px', 
//                           height: '40px',
//                           display: 'flex',
//                           alignItems: 'center',
//                           justifyContent: 'center'
//                         }}
//                       >
//                         <X size={16} />
//                       </button>
//                     )}
//                   </div>
//                 ))}
//                 <button
//                   type="button"
//                   className="btn-secondary"
//                   onClick={() => {
//                     if (isEditing) {
//                       setSelectedJob({...jobToEdit, location: [...jobToEdit.location, '']});
//                     } else {
//                       setNewJob({...newJob, location: [...newJob.location, '']});
//                     }
//                   }}
//                   disabled={loading}
//                   style={{ 
//                     marginTop: '8px',
//                     display: 'flex',
//                     alignItems: 'center',
//                     gap: '8px',
//                     padding: '8px 16px'
//                   }}
//                 >
//                   <Plus size={16} />
//                   Add Another Location
//                 </button>
//               </div>

//               <div className="form-row">
//                 <div className="form-group">
//                   <label>
//                     <span className="required">*</span>
//                     Number of Openings
//                   </label>
//                   <input
//                     type="number"
//                     className="form-control"
//                     value={jobToEdit.openings}
//                     onChange={(e) => isEditing ? 
//                       setSelectedJob({...jobToEdit, openings: parseInt(e.target.value) || 1}) :
//                       setNewJob({...newJob, openings: parseInt(e.target.value) || 1})
//                     }
//                     min="1"
//                     required
//                     disabled={loading}
//                   />
//                 </div>
//                 <div className="form-group">
//                   <label>
//                     <Calendar size={16} />
//                     Expiry Date
//                   </label>
//                   <input
//                     type="date"
//                     className="form-control"
//                     value={jobToEdit.expiryDate}
//                     onChange={(e) => isEditing ? 
//                       setSelectedJob({...jobToEdit, expiryDate: e.target.value}) :
//                       setNewJob({...newJob, expiryDate: e.target.value})
//                     }
//                     disabled={loading}
//                   />
//                 </div>
//               </div>
//             </div>

//             <div className="form-section">
//               <h3 className="form-section-title">
//                 <BookOpen size={20} />
//                 Requirements & Skills
//               </h3>
              
//               {/* Tech Skills */}
//               <div className="form-group">
//                 <label>
//                   <span className="required">*</span>
//                   Technical Skills
//                 </label>
//                 <div className="skills-input">
//                   <input
//                     type="text"
//                     className="form-control"
//                     placeholder="Type technical skill and press Enter or comma"
//                     onKeyDown={handleTechSkillAdd}
//                     disabled={loading}
//                   />
//                   <div className="skills-tags" style={{ marginTop: '8px' }}>
//                     {(isEditing ? jobToEdit.techSkills || [] : techSkills).map((skill, index) => (
//                       <span key={index} className="skill-tag" style={{ background: '#dbeafe', color: '#1e40af' }}>
//                         {skill}
//                         <button 
//                           type="button"
//                           className="tag-remove"
//                           onClick={() => {
//                             if (isEditing) {
//                               const newSkills = (jobToEdit.techSkills || []).filter((_, i) => i !== index);
//                               setSelectedJob({...jobToEdit, techSkills: newSkills});
//                             } else {
//                               removeTechSkill(index);
//                             }
//                           }}
//                           disabled={loading}
//                         >
//                           <X size={12} />
//                         </button>
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               {/* Soft Skills */}
//               <div className="form-group">
//                 <label>
//                   Soft Skills
//                 </label>
//                 <div className="skills-input">
//                   <input
//                     type="text"
//                     className="form-control"
//                     placeholder="Type soft skill and press Enter or comma"
//                     onKeyDown={handleSoftSkillAdd}
//                     disabled={loading}
//                   />
//                   <div className="skills-tags" style={{ marginTop: '8px' }}>
//                     {(isEditing ? jobToEdit.softSkills || [] : softSkills).map((skill, index) => (
//                       <span key={index} className="skill-tag" style={{ background: '#dcfce7', color: '#166534' }}>
//                         {skill}
//                         <button 
//                           type="button"
//                           className="tag-remove"
//                           onClick={() => {
//                             if (isEditing) {
//                               const newSkills = (jobToEdit.softSkills || []).filter((_, i) => i !== index);
//                               setSelectedJob({...jobToEdit, softSkills: newSkills});
//                             } else {
//                               removeSoftSkill(index);
//                             }
//                           }}
//                           disabled={loading}
//                         >
//                           <X size={12} />
//                         </button>
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               <div className="form-group">
//                 <label>
//                   <span className="required">*</span>
//                   Job Description
//                 </label>
//                 <textarea
//                   className="form-control"
//                   rows="4"
//                   value={jobToEdit.description}
//                   onChange={(e) => isEditing ? 
//                     setSelectedJob({...jobToEdit, description: e.target.value}) :
//                     setNewJob({...newJob, description: e.target.value})
//                   }
//                   placeholder="Describe the job role, responsibilities, and expectations..."
//                   required
//                   disabled={loading}
//                 ></textarea>
//               </div>

//               <div className="form-group">
//                 <label>
//                   <span className="required">*</span>
//                   Requirements & Qualifications
//                 </label>
//                 <textarea
//                   className="form-control"
//                   rows="4"
//                   value={jobToEdit.requirements}
//                   onChange={(e) => isEditing ? 
//                     setSelectedJob({...jobToEdit, requirements: e.target.value}) :
//                     setNewJob({...newJob, requirements: e.target.value})
//                   }
//                   placeholder="List the required experience, education, certifications, etc."
//                   required
//                   disabled={loading}
//                 ></textarea>
//               </div>
//             </div>

//             <div className="form-actions">
//               <button 
//                 type="button" 
//                 className="btn-secondary"
//                 onClick={() => {
//                   setSelectedJob(null);
//                   setIsEditMode(false);
//                   setActiveTab('jobs');
//                   setNewJob({
//                     title: '',
//                     department: '',
//                     location: [''],
//                     openings: 1,
//                     requirements: '',
//                     techSkills: [],
//                     softSkills: [],
//                     description: '',
//                     salary: '',
//                     expiryDate: ''
//                   });
//                   setTechSkills([]);
//                   setSoftSkills([]);
//                 }}
//                 disabled={loading}
//               >
//                 Cancel
//               </button>
//               <button 
//                 type="submit" 
//                 className="btn-primary"
//                 disabled={loading}
//               >
//                 {isEditing ? (
//                   <>
//                     <Check size={18} />
//                     {loading ? 'Updating...' : 'Update Job Profile'}
//                   </>
//                 ) : (
//                   <>
//                     <Plus size={18} />
//                     {loading ? 'Creating...' : 'Create Job Profile'}
//                   </>
//                 )}
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     );
//   };

//   // Update the renderJobModal to include loading state
//   const renderJobModal = () => {
//     if (!selectedJob || isEditMode) return null;

//     const handleDelete = async () => {
//       if (window.confirm('Are you sure you want to delete this job?')) {
//         await handleDeleteJob(selectedJob.id);
//         setSelectedJob(null);
//       }
//     };

//     return (
//       <div className="modal-overlay" onClick={() => setSelectedJob(null)}>
//         <div className="modal-content" onClick={e => e.stopPropagation()}>
//           <div className="modal-header">
//             <div className="modal-title">
//               <Briefcase size={24} />
//               <h2>{selectedJob.title}</h2>
//             </div>
//             <button className="modal-close" onClick={() => setSelectedJob(null)} disabled={loading}>
//               <X size={24} />
//             </button>
//           </div>
          
//           <div className="modal-body">
//             {loading && (
//               <div className="loading-overlay">
//                 <div className="loading-spinner"></div>
//                 <p>Loading...</p>
//               </div>
//             )}

//             <div className="job-details-grid">
//               <div className="detail-item">
//                 <Building size={16} />
//                 <div>
//                   <span className="detail-label">Department</span>
//                   <span className="detail-value">{selectedJob.department}</span>
//                 </div>
//               </div>
//               <div className="detail-item">
//                 <MapPin size={16} />
//                 <div>
//                   <span className="detail-label">Location</span>
//                   <span className="detail-value">{Array.isArray(selectedJob.location) ? selectedJob.location.join(', ') : selectedJob.location}</span>
//                 </div>
//               </div>
//               <div className="detail-item">
//                 <BriefcaseBusiness size={16} />
//                 <div>
//                   <span className="detail-label">Openings</span>
//                   <span className="detail-value">{selectedJob.openings} ({selectedJob.filled} filled)</span>
//                 </div>
//               </div>
//               <div className="detail-item">
//                 <div className={`status-badge status-${selectedJob.status}`}>
//                   {selectedJob.status === 'active' ? 'Active' : 'Inactive'}
//                 </div>
//               </div>
//               <div className="detail-item">
//                 <CalendarDays size={16} />
//                 <div>
//                   <span className="detail-label">Posted</span>
//                   <span className="detail-value">{selectedJob.postedDate}</span>
//                 </div>
//               </div>
//               <div className="detail-item">
//                 <Calendar size={16} />
//                 <div>
//                   <span className="detail-label">Expires</span>
//                   <span className="detail-value">{selectedJob.expiryDate}</span>
//                 </div>
//               </div>
//             </div>

//             <div className="job-section">
//               <h3>Job Description</h3>
//               <p>{selectedJob.description}</p>
//             </div>

//             <div className="job-section">
//               <h3>Requirements</h3>
//               <p>{selectedJob.requirements}</p>
//             </div>

//             <div className="job-section">
//               <h3>Technical Skills</h3>
//               <div className="skills-list">
//                 {selectedJob.techSkills && selectedJob.techSkills.map(skill => (
//                   <span key={skill} className="skill-tag" style={{ background: '#dbeafe', color: '#1e40af' }}>
//                     {skill}
//                   </span>
//                 ))}
//               </div>
//             </div>

//             <div className="job-section">
//               <h3>Soft Skills</h3>
//               <div className="skills-list">
//                 {selectedJob.softSkills && selectedJob.softSkills.map(skill => (
//                   <span key={skill} className="skill-tag" style={{ background: '#dcfce7', color: '#166534' }}>
//                     {skill}
//                   </span>
//                 ))}
//               </div>
//             </div>

//             <div className="modal-actions">
//               <button 
//                 className="btn-secondary" 
//                 onClick={() => setSelectedJob(null)}
//                 disabled={loading}
//               >
//                 Close
//               </button>
//               <button 
//                 className="btn-danger" 
//                 onClick={handleDelete}
//                 disabled={loading}
//                 style={{ 
//                   background: '#ef4444', 
//                   color: 'white',
//                   display: 'flex',
//                   alignItems: 'center',
//                   gap: '8px'
//                 }}
//               >
//                 <Trash2 size={18} />
//                 Delete Job
//               </button>
//               <button 
//                 className="btn-primary" 
//                 onClick={() => {
//                   setIsEditMode(true);
//                   setActiveTab('createJob');
//                   setTechSkills(selectedJob.techSkills || []);
//                   setSoftSkills(selectedJob.softSkills || []);
//                 }}
//                 disabled={loading}
//               >
//                 <Edit size={18} />
//                 Edit Job
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   // Main content renderer
//   const renderContent = () => {
//     switch (activeTab) {
//       case 'dashboard':
//         return (
//           <div className="dashboard-content">
//             <h2>Dashboard Overview</h2>
//             <p>Welcome to the HR Dashboard. Select a section from the sidebar to get started.</p>
//             {/* You can add dashboard widgets here */}
//           </div>
//         );
//       case 'jobs':
//         return renderJobManagement();
//       case 'createJob':
//         return renderCreateJob();
//       default:
//         return renderJobManagement();
//     }
//   };

//   // Placeholder for trainee modal (implement as needed)
//   const renderTraineeModal = () => {
//     // Add your trainee modal implementation here
//     return null;
//   };

//   // Loading CSS styles
//   const loadingStyles = `
//     .loading-overlay {
//       position: absolute;
//       top: 0;
//       left: 0;
//       right: 0;
//       bottom: 0;
//       background: rgba(255, 255, 255, 0.9);
//       display: flex;
//       flex-direction: column;
//       align-items: center;
//       justify-content: center;
//       z-index: 100;
//       border-radius: 16px;
//     }
    
//     .loading-spinner {
//       width: 40px;
//       height: 40px;
//       border: 3px solid #f3f3f3;
//       border-top: 3px solid #3b82f6;
//       border-radius: 50%;
//       animation: spin 1s linear infinite;
//       margin-bottom: 16px;
//     }
    
//     @keyframes spin {
//       0% { transform: rotate(0deg); }
//       100% { transform: rotate(360deg); }
//     }
    
//     .error-message {
//       display: flex;
//       align-items: center;
//       gap: 8px;
//       padding: 12px 16px;
//       background: #fee2e2;
//       color: #991b1b;
//       border-radius: 8px;
//       margin-bottom: 16px;
//     }
    
//     .error-message svg {
//       flex-shrink: 0;
//     }
    
//     .btn-danger {
//       background: #ef4444;
//       color: white;
//     }
    
//     .btn-danger:hover {
//       background: #dc2626;
//     }
    
//     .btn-danger:disabled {
//       background: #fca5a5;
//       cursor: not-allowed;
//     }
    
//     .btn:disabled {
//       opacity: 0.7;
//       cursor: not-allowed;
//     }
    
//     .btn-icon:disabled {
//       opacity: 0.5;
//       cursor: not-allowed;
//     }
    
//     .btn-icon:disabled:hover {
//       background: var(--card);
//       border-color: var(--border);
//       color: var(--text-light);
//     }
    
//     .form-control:disabled {
//       background: #f9fafb;
//       cursor: not-allowed;
//     }
//   `;

//   // Add your existing CSS styles here
//   const styles = `
//     ${loadingStyles}
//     /* Add all your existing CSS styles here */
//     .dashboard {
//       display: flex;
//       min-height: 100vh;
//       background: #f8fafc;
//     }
    
//     .main-content {
//       flex: 1;
//       padding: 24px;
//       margin-left: 260px;
//     }
    
//     .dashboard-header {
//       display: flex;
//       justify-content: space-between;
//       align-items: center;
//       margin-bottom: 24px;
//     }
    
//     .header-title h1 {
//       font-size: 24px;
//       font-weight: 600;
//       display: flex;
//       align-items: center;
//       gap: 12px;
//     }
    
//     .header-subtitle {
//       color: #6b7280;
//       margin-top: 4px;
//     }
    
//     /* Add more styles as needed */
//   `;

//   return (
//     <div className="dashboard">
//       <style>{styles}</style>

//       <Sidebar 
//         items={sidebarItems}
//         activeTab={activeTab}
//         onTabChange={setActiveTab}
//         userData={userData}
//         onLogout={onLogout}
//       />
      
//       <div className="main-content">
//         <div className="dashboard-header">
//           <div className="header-title">
//             <h1>
//               <LayoutDashboard size={28} />
//               HR Dashboard
//             </h1>
//             <div className="header-subtitle">
//               Welcome back, {userData?.name || 'HR Manager'} | Talent Management & Job Allocation
//             </div>
//           </div>
//           <div className="header-actions">
//             {loading && (
//               <div style={{ 
//                 display: 'flex', 
//                 alignItems: 'center', 
//                 gap: '8px',
//                 color: '#3b82f6'
//               }}>
//                 <div className="loading-spinner" style={{ width: '20px', height: '20px' }}></div>
//                 <span>Processing...</span>
//               </div>
//             )}
//           </div>
//         </div>
        
//         {renderContent()}
//       </div>
      
//       {renderHiddenFileInputs()}
//       {renderExcelTemplateModal()}
//       {renderWordTemplateModal()}
//       {renderJobModal()}
//       {renderTraineeModal()}
//     </div>
//   );
// }

// export default DashboardHR;






import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Briefcase,
  Users,
  BarChart2,
  FileText,
  ExternalLink,
  Lightbulb,
  BarChart3,
  LogOut,
  TrendingUp,
  CheckCircle,
  Clock,
  MapPin,
  DollarSign,
  Calendar,
  Edit,
  Trash2,
  Eye,
  Search,
  Filter,
  X,
  ChevronRight,
  User,
  Mail,
  Star,
  Award,
  Target,
  PieChart,
  Download,
  Bell,
  Settings,
  Plus,
  ArrowLeft,
  Check,
  AlertCircle,
  Link,
  GraduationCap,
  BriefcaseBusiness,
  Building,
  Map,
  DollarSign as Dollar,
  CalendarDays,
  BookOpen,
  Brain,
  Sparkles,
  Zap,
  ThumbsUp,
  TrendingDown,
  FileSpreadsheet,
  File,
  Upload
} from 'lucide-react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import api from '../api/axios'; // Import your existing api instance

function DashboardHR({ userData, onLogout }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedJob, setSelectedJob] = useState(null);
  const [selectedTrainee, setSelectedTrainee] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [showExcelTemplate, setShowExcelTemplate] = useState(false);
  const [showWordTemplate, setShowWordTemplate] = useState(false);
  const [techSkills, setTechSkills] = useState([]);
  const [softSkills, setSoftSkills] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [jobs, setJobs] = useState([]);
  const [trainees, setTrainees] = useState([
    { 
      id: 1, 
      name: 'John Smith', 
      email: 'john.smith@example.com',
      skills: ['React', 'JavaScript', 'CSS', 'TypeScript'],
      score: 85, 
      status: 'ready', 
      location: 'hyderabad', 
      matchedJobs: [
        { id: 1, title: 'Frontend Developer', matchScore: 92 },
        { id: 3, title: 'DevOps Engineer', matchScore: 65 }
      ],
      evaluations: [
        { date: '2024-01-15', type: 'Technical', score: 88 },
        { date: '2023-12-10', type: 'Behavioral', score: 82 }
      ],
      certifications: ['React Advanced', 'JavaScript Expert'],
      preferredLocation: 'hyderabad',
      experience: '2 years',
      education: 'B.Tech Computer Science',
      
      traineeData: {
        id: 1,
        strengths: ["BizSkills", "Behavior Skill", "Projects"],
        weakness: ["Python", "Java", "WebTech"],
        upskillCourses: [
          {
            id: 2,
            courseId: 5386,
            courseName: "Python E1 competency",
            url: "https://ievolveng.ultimatix.net/ievolve/competencydetails/5386",
            platform: "Ievolve"
          },
          {
            id: 11,
            courseId: 5835,
            courseName: "Python- Web Frameworks E1 competency",
            url: "https://ievolveng.ultimatix.net/ievolve/competencydetails/5835",
            platform: "Ievolve"
          }
        ],
        certificates: [
          {
            certificateId: 5,
            certificateName: "JAVA",
            provider: "UDEMY",
            acquiredDate: "2025-12-08",
            userId: 1
          },
          {
            certificateId: 6,
            certificateName: "AWS Certified Solutions Architect – Associate",
            provider: "Amazon Web Services",
            acquiredDate: "2024-03-15",
            userId: 1
          }
        ],
        userId: 2962,
        username: "John Smith",
        dpi: 1.95,
        location: "hyderabad",
        isu: "NGM PS EBU & Delivery Governance ,Risk & Security.",
        batchRank: "258/321",
        groupRank: "20/23",
        average: 36,
        role: "IGNITE TRAINEE",
        isActive: true,
        projectMatches: []
      }
    },
  ]);

  // State for new job creation
  const [newJob, setNewJob] = useState({
    title: '',
    department: '',
    location: [''],
    openings: 1,
    requirements: '',
    techSkills: [],
    softSkills: [],
    description: '',
    salary: '',
    expiryDate: ''
  });

  // Add jobAPI methods to the existing api instance
  const jobAPI = {
    // Get all jobs
    getAllJobs: async () => {
      try {
        const response = await api.get("/jobs/");
        return response.data;
      } catch (error) {
        console.error("Error fetching jobs:", error);
        throw error;
      }
    },

    // Get job by ID
    getJobById: async (id) => {
      try {
        const response = await api.get(`/jobs/${id}/`);
        return response.data;
      } catch (error) {
        console.error(`Error fetching job ${id}:`, error);
        throw error;
      }
    },

    // Create new job
    createJob: async (jobData) => {
      try {
        const response = await api.post("/jobs/", jobData);
        return response.data;
      } catch (error) {
        console.error("Error creating job:", error);
        throw error;
      }
    },

    // Update existing job
    updateJob: async (id, jobData) => {
      try {
        const response = await api.put(`/jobs/${id}/`, jobData);
        return response.data;
      } catch (error) {
        console.error(`Error updating job ${id}:`, error);
        throw error;
      }
    },

    // Delete job
    deleteJob: async (id) => {
      try {
        const response = await api.delete(`/jobs/${id}/`);
        return response.data;
      } catch (error) {
        console.error(`Error deleting job ${id}:`, error);
        throw error;
      }
    },

    // Toggle job status (active/inactive)
    toggleJobStatus: async (id) => {
      try {
        const response = await api.patch(`/jobs/${id}/toggle-status/`);
        return response.data;
      } catch (error) {
        console.error(`Error toggling job status ${id}:`, error);
        throw error;
      }
    },

    // Upload Excel file
    uploadExcel: async (file) => {
      try {
        const formData = new FormData();
        formData.append("excel_file", file);

        const response = await api.post("/jobs/upload-excel/", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        return response.data;
      } catch (error) {
        console.error("Error uploading Excel:", error);
        throw error;
      }
    },

    // Upload Word file
    uploadWord: async (file) => {
      try {
        const formData = new FormData();
        formData.append("wordFile", file);

        const response = await api.post("/jobs/upload-word/", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        return response.data;
      } catch (error) {
        console.error("Error uploading Word:", error);
        throw error;
      }
    },

    // Download Excel template
    downloadExcelTemplate: async () => {
      try {
        const response = await api.get("/jobs/download-excel-template/", {
          responseType: "blob",
        });
        return response.data;
      } catch (error) {
        console.error("Error downloading Excel template:", error);
        throw error;
      }
    },

    // Download Word template
    downloadWordTemplate: async () => {
      try {
        const response = await api.get("/jobs/download-word-template/", {
          responseType: "blob",
        });
        return response.data;
      } catch (error) {
        console.error("Error downloading Word template:", error);
        throw error;
      }
    },
  };

  // Fetch jobs on component mount
  useEffect(() => {
    if (activeTab === 'dashboard' || activeTab === 'jobs' || activeTab === 'createJob') {
      fetchJobs();
    }
  }, [activeTab]);

  // Fetch jobs from backend
  const fetchJobs = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await jobAPI.getAllJobs();
      setJobs(response);
    } catch (err) {
      setError('Failed to fetch jobs. Please try again.');
      console.error('Error fetching jobs:', err);
      
      // Fallback to mock data if API fails
      setJobs([
        { 
          id: 1, 
          title: 'Frontend Developer', 
          department: 'Technology', 
          location: ['Hyderabad', 'Bangalore'], 
          openings: 5, 
          filled: 2, 
          matches: 15, 
          status: 'active',
          description: 'Develop and maintain responsive web applications using React.js, TypeScript, and modern frontend technologies.',
          requirements: '3+ years of React experience, strong JavaScript fundamentals, experience with state management (Redux/MobX)',
          techSkills: ['React', 'JavaScript', 'TypeScript', 'CSS', 'HTML5', 'Redux'],
          softSkills: ['Communication', 'Teamwork', 'Problem Solving'],
          salary: '$85,000 - $110,000',
          postedDate: '2024-01-15',
          expiryDate: '2024-03-15'
        },
        { 
          id: 2, 
          title: 'Data Scientist', 
          department: 'Analytics', 
          location: ['Remote'], 
          openings: 3, 
          filled: 1, 
          matches: 8, 
          status: 'active',
          description: 'Build machine learning models and perform data analysis to drive business decisions.',
          requirements: 'Master\'s in Data Science, experience with Python, ML libraries, and SQL',
          techSkills: ['Python', 'Machine Learning', 'SQL', 'Pandas', 'TensorFlow'],
          softSkills: ['Analytical Thinking', 'Communication', 'Research'],
          salary: '$95,000 - $130,000',
          postedDate: '2024-01-20',
          expiryDate: '2024-03-20'
        },
        { 
          id: 3, 
          title: 'DevOps Engineer', 
          department: 'Operations', 
          location: ['Chennai'], 
          openings: 4, 
          filled: 3, 
          matches: 12, 
          status: 'active',
          description: 'Design and implement CI/CD pipelines and manage cloud infrastructure.',
          requirements: 'Experience with AWS, Docker, Kubernetes, and Terraform',
          techSkills: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD'],
          softSkills: ['Collaboration', 'Attention to Detail', 'Process Improvement'],
          salary: '$100,000 - $140,000',
          postedDate: '2024-01-10',
          expiryDate: '2024-03-10'
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Toggle job status with backend call
  const toggleJobStatus = async (jobId) => {
    try {
      await jobAPI.toggleJobStatus(jobId);
      
      // Update local state
      setJobs(jobs.map(job => 
        job.id === jobId 
          ? { ...job, status: job.status === 'active' ? 'inactive' : 'active' }
          : job
      ));
      
      alert('Job status updated successfully!');
    } catch (err) {
      console.error('Error toggling job status:', err);
      alert('Failed to update job status. Please try again.');
    }
  };

  // Handle Excel upload with backend
  // const handleExcelUpload = async (event) => {
  //   const file = event.target.files[0];
  //   if (!file) return;

  //   // Validate file type
  //   const validExtensions = ['.xlsx', '.xls', '.csv'];
  //   const fileExtension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
    
  //   if (!validExtensions.includes(fileExtension)) {
  //     alert('Please upload a valid Excel file (.xlsx, .xls, .csv)');
  //     event.target.value = null;
  //     return;
  //   }

  //   // Validate file size (10MB limit)
  //   if (file.size > 10 * 1024 * 1024) {
  //     alert('File size must be less than 10MB');
  //     event.target.value = null;
  //     return;
  //   }

  //   try {
  //     setLoading(true);
  //     const response = await jobAPI.uploadExcel(file);
      
  //     // Refresh jobs list
  //     await fetchJobs();
      
  //     alert(`Excel file uploaded successfully! ${response.created_jobs || 0} jobs created.`);
  //   } catch (err) {
  //     console.error('Error uploading Excel:', err);
  //     alert('Failed to upload Excel file. Please check the format and try again.');
  //   } finally {
  //     setLoading(false);
  //     event.target.value = null;
  //   }
  // };

  const handleExcelUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    const validExtensions = ['.xlsx', '.xls', '.csv'];
    const fileExtension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
    
    if (!validExtensions.includes(fileExtension)) {
      alert('Please upload a valid Excel file (.xlsx, .xls, .csv)');
      event.target.value = '';
      return;
    }

    // Validate file size (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
      alert('File size must be less than 10MB');
      event.target.value = '';
      return;
    }

    try {
      setLoading(true);
      const response = await jobAPI.uploadExcel(file);
      
      // Refresh jobs list
      await fetchJobs();
      
      alert(`Excel file uploaded successfully! ${response.created_jobs || 0} jobs created.`);
    } catch (err) {
      console.error('Error uploading Excel:', err);
      
      // Show detailed error message
      let errorMessage = 'Failed to upload Excel file. Please check the format and try again.';
      
      if (err.message && err.message.includes('Missing required columns')) {
        // Parse the error message for column issues
        errorMessage = err.message;
      } else if (err.response?.data) {
        // If we have response data from backend
        const data = err.response.data;
        if (data.error) {
          errorMessage = data.error;
          if (data.expected_columns && data.found_columns) {
            errorMessage += `\n\nExpected columns: ${data.expected_columns.join(', ')}`;
            errorMessage += `\nFound columns: ${data.found_columns.join(', ')}`;
          }
        } else if (data.message) {
          errorMessage = data.message;
        }
      }
      
      alert(errorMessage);
    } finally {
      setLoading(false);
      event.target.value = '';
    }
  };

  // Handle Word upload with backend
  const handleWordUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    const validExtensions = ['.doc', '.docx'];
    const fileExtension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
    
    if (!validExtensions.includes(fileExtension)) {
      alert('Please upload a valid Word document (.doc, .docx)');
      event.target.value = null;
      return;
    }

    // Validate file size (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
      alert('File size must be less than 10MB');
      event.target.value = null;
      return;
    }

    try {
      setLoading(true);
      const response = await jobAPI.uploadWord(file);
      
      // Refresh jobs list
      await fetchJobs();
      
      alert(`Word document uploaded successfully! ${response.created_jobs || 0} jobs created.`);
    } catch (err) {
      console.error('Error uploading Word:', err);
      alert('Failed to upload Word document. Please check the format and try again.');
    } finally {
      setLoading(false);
      event.target.value = null;
    }
  };

  // Download Excel template
  const handleDownloadExcelTemplate = async () => {
    try {
      setLoading(true);
      const blob = await jobAPI.downloadExcelTemplate();
      
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'job_template.xlsx';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      alert('Excel template downloaded successfully!');
    } catch (err) {
      console.error('Error downloading Excel template:', err);
      alert('Failed to download Excel template. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Download Word template
  const handleDownloadWordTemplate = async () => {
    try {
      setLoading(true);
      const blob = await jobAPI.downloadWordTemplate();
      
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'job_template.docx';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      alert('Word template downloaded successfully!');
    } catch (err) {
      console.error('Error downloading Word template:', err);
      alert('Failed to download Word template. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Create new job with backend
  const handleCreateJob = async () => {
    // Validate required fields
    if (!newJob.title || !newJob.department || !newJob.description || !newJob.requirements) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      setLoading(true);
      const jobData = {
        ...newJob,
        location: newJob.location.filter(loc => loc.trim() !== ''),
        techSkills: techSkills,
        softSkills: softSkills,
        status: 'active',
        filled: 0,
        matches: 0,
        postedDate: new Date().toISOString().split('T')[0]
      };

      const response = await jobAPI.createJob(jobData);
      
      // Refresh jobs list
      await fetchJobs();
      
      // Reset form
      setNewJob({
        title: '',
        department: '',
        location: [''],
        openings: 1,
        requirements: '',
        techSkills: [],
        softSkills: [],
        description: '',
        salary: '',
        expiryDate: ''
      });
      setTechSkills([]);
      setSoftSkills([]);
      
      // Switch to jobs tab
      setActiveTab('jobs');
      
      alert('Job created successfully!');
    } catch (err) {
      console.error('Error creating job:', err);
      alert('Failed to create job. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Update existing job with backend
  const handleUpdateJob = async (updatedJob) => {
    try {
      setLoading(true);
      await jobAPI.updateJob(updatedJob.id, updatedJob);
      
      // Refresh jobs list
      await fetchJobs();
      
      setSelectedJob(null);
      setIsEditMode(false);
      setActiveTab('jobs');
      setTechSkills([]);
      setSoftSkills([]);
      
      alert('Job updated successfully!');
    } catch (err) {
      console.error('Error updating job:', err);
      alert('Failed to update job. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Delete job with backend
  const handleDeleteJob = async (jobId) => {
    if (!window.confirm('Are you sure you want to delete this job?')) {
      return;
    }

    try {
      setLoading(true);
      await jobAPI.deleteJob(jobId);
      
      // Update local state
      setJobs(jobs.filter(j => j.id !== jobId));
      
      alert('Job deleted successfully!');
    } catch (err) {
      console.error('Error deleting job:', err);
      alert('Failed to delete job. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Helper functions for skills
  const removeTechSkill = (index) => {
    const updatedSkills = techSkills.filter((_, i) => i !== index);
    setTechSkills(updatedSkills);
    if (selectedJob && isEditMode) {
      setSelectedJob({...selectedJob, techSkills: updatedSkills});
    } else {
      setNewJob({
        ...newJob,
        techSkills: updatedSkills
      });
    }
  };

  const removeSoftSkill = (index) => {
    const updatedSkills = softSkills.filter((_, i) => i !== index);
    setSoftSkills(updatedSkills);
    if (selectedJob && isEditMode) {
      setSelectedJob({...selectedJob, softSkills: updatedSkills});
    } else {
      setNewJob({
        ...newJob,
        softSkills: updatedSkills
      });
    }
  };

  // Helper functions for skills input
  const handleTechSkillAdd = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const skill = e.target.value.trim();
      if (skill && !techSkills.includes(skill)) {
        const updatedSkills = [...techSkills, skill];
        setTechSkills(updatedSkills);
        if (selectedJob && isEditMode) {
          setSelectedJob({...selectedJob, techSkills: updatedSkills});
        } else {
          setNewJob({
            ...newJob,
            techSkills: updatedSkills
          });
        }
        e.target.value = '';
      }
    }
  };

  const handleSoftSkillAdd = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const skill = e.target.value.trim();
      if (skill && !softSkills.includes(skill)) {
        const updatedSkills = [...softSkills, skill];
        setSoftSkills(updatedSkills);
        if (selectedJob && isEditMode) {
          setSelectedJob({...selectedJob, softSkills: updatedSkills});
        } else {
          setNewJob({
            ...newJob,
            softSkills: updatedSkills
          });
        }
        e.target.value = '';
      }
    }
  };

  // Add new location field
  const addLocationField = () => {
    setNewJob({
      ...newJob,
      location: [...newJob.location, '']
    });
  };

  // Remove location field
  const removeLocationField = (index) => {
    const newLocations = newJob.location.filter((_, i) => i !== index);
    setNewJob({
      ...newJob,
      location: newLocations
    });
  };

  // Update location field
  const updateLocationField = (index, value) => {
    const newLocations = [...newJob.location];
    newLocations[index] = value;
    setNewJob({
      ...newJob,
      location: newLocations
    });
  };

  // Hidden file inputs
  const renderHiddenFileInputs = () => (
    <>
      <input
        type="file"
        id="excelUpload"
        accept=".xlsx,.xls,.csv"
        style={{ display: 'none' }}
        onChange={handleExcelUpload}
      />
      <input
        type="file"
        id="wordUpload"
        accept=".doc,.docx"
        style={{ display: 'none' }}
        onChange={handleWordUpload}
      />
    </>
  );

  // Excel Template Modal
  const renderExcelTemplateModal = () => {
    if (!showExcelTemplate) return null;

    return (
      <div className="modal-overlay" onClick={() => setShowExcelTemplate(false)}>
        <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '600px' }}>
          <div className="modal-header">
            <div className="modal-title">
              <FileSpreadsheet size={24} />
              <h2>Excel Upload Template</h2>
            </div>
            <button className="modal-close" onClick={() => setShowExcelTemplate(false)}>
              <X size={24} />
            </button>
          </div>
          
          <div className="modal-body">
            <div className="template-instructions">
              <h3>How to format your Excel file:</h3>
              <ol style={{ marginLeft: '20px', marginTop: '16px' }}>
                <li>Use the following columns in order:</li>
                <ul style={{ marginLeft: '20px', marginTop: '8px' }}>
                  <li>Title (Job Title)</li>
                  <li>Department</li>
                  <li>Location (comma-separated for multiple locations)</li>
                  <li>Openings (Number)</li>
                  <li>Requirements</li>
                  <li>Tech Skills (comma-separated)</li>
                  <li>Soft Skills (comma-separated)</li>
                  <li>Description</li>
                  <li>Expiry Date (YYYY-MM-DD)</li>
                </ul>
                <li style={{ marginTop: '16px' }}>Save as .xlsx or .csv format</li>
                <li>Maximum file size: 10MB</li>
                <li>Do not modify the column headers</li>
              </ol>
              
              <div className="sample-data" style={{ marginTop: '24px', padding: '16px', background: '#f8fafc', borderRadius: '8px' }}>
                <h4>Sample Row:</h4>
                <pre style={{ 
                  background: '#e2e8f0', 
                  padding: '12px', 
                  borderRadius: '6px',
                  marginTop: '8px',
                  fontSize: '12px',
                  overflowX: 'auto'
                }}>
                  Frontend Developer,Technology,Hyderabad,Bangalore,3,3+ years React experience...,React,JavaScript,TypeScript,Communication,Teamwork,Develop web applications...,2024-03-15
                </pre>
              </div>
            </div>
          </div>
          
          <div className="modal-actions">
            <button className="btn-secondary" onClick={() => setShowExcelTemplate(false)}>
              Close
            </button>
            <button className="btn-secondary" onClick={handleDownloadExcelTemplate} disabled={loading}>
              <Download size={18} />
              Download Template
            </button>
            <button className="btn-primary" onClick={() => {
              document.getElementById('excelUpload').click();
              setShowExcelTemplate(false);
            }} disabled={loading}>
              <Upload size={18} />
              Upload Excel
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Word Template Modal
  const renderWordTemplateModal = () => {
    if (!showWordTemplate) return null;

    return (
      <div className="modal-overlay" onClick={() => setShowWordTemplate(false)}>
        <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '600px' }}>
          <div className="modal-header">
            <div className="modal-title">
              <File size={24} />
              <h2>Word Document Template</h2>
            </div>
            <button className="modal-close" onClick={() => setShowWordTemplate(false)}>
              <X size={24} />
            </button>
          </div>
          
          <div className="modal-body">
            <div className="template-instructions">
              <h3>Document Format Requirements:</h3>
              <div style={{ marginTop: '16px' }}>
                <h4>Required Sections:</h4>
                <ul style={{ marginLeft: '20px', marginTop: '8px' }}>
                  <li><strong>Job Title:</strong> Clear and descriptive</li>
                  <li><strong>Department:</strong> Specify the department</li>
                  <li><strong>Locations:</strong> List all locations (one per line)</li>
                  <li><strong>Number of Openings:</strong> Specify the count</li>
                  <li><strong>Technical Requirements:</strong> List technical skills and qualifications</li>
                  <li><strong>Soft Skills:</strong> List desired soft skills</li>
                  <li><strong>Job Description:</strong> Detailed responsibilities</li>
                  <li><strong>Application Deadline:</strong> Date in YYYY-MM-DD format</li>
                </ul>
              </div>
              
              <div className="format-example" style={{ marginTop: '24px', padding: '16px', background: '#f8fafc', borderRadius: '8px' }}>
                <h4>Format Example:</h4>
                <div style={{ 
                  background: 'white', 
                  padding: '16px', 
                  borderRadius: '6px',
                  marginTop: '8px',
                  border: '1px solid #e5e7eb'
                }}>
                  <p><strong>Job Title:</strong> Frontend Developer</p>
                  <p><strong>Department:</strong> Technology</p>
                  <p><strong>Locations:</strong><br />- Hyderabad<br />- Bangalore</p>
                  <p><strong>Openings:</strong> 3</p>
                  <p><strong>Technical Skills:</strong> React, JavaScript, TypeScript, CSS, HTML5</p>
                  <p><strong>Soft Skills:</strong> Communication, Teamwork, Problem Solving</p>
                  <p><strong>Description:</strong> [Detailed description here...]</p>
                  <p><strong>Deadline:</strong> 2024-03-15</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="modal-actions">
            <button className="btn-secondary" onClick={() => setShowWordTemplate(false)}>
              Close
            </button>
            <button className="btn-secondary" onClick={handleDownloadWordTemplate} disabled={loading}>
              <Download size={18} />
              Download Template
            </button>
            <button className="btn-primary" onClick={() => {
              document.getElementById('wordUpload').click();
              setShowWordTemplate(false);
            }} disabled={loading}>
              <Upload size={18} />
              Upload Word Doc
            </button>
          </div>
        </div>
      </div>
    );
  };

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
        {/* Loading and Error States */}
        {loading && (
          <div className="loading-overlay" style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(255, 255, 255, 0.9)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100,
            borderRadius: '16px'
          }}>
            <div className="loading-spinner" style={{
              width: '40px',
              height: '40px',
              border: '3px solid #f3f3f3',
              borderTop: '3px solid #3b82f6',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              marginBottom: '16px'
            }}></div>
            <p>Loading dashboard data...</p>
            <style>{`
              @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
              }
            `}</style>
          </div>
        )}

        {error && (
          <div className="error-message" style={{ 
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px 16px',
            background: '#fee2e2',
            color: '#991b1b',
            borderRadius: '8px',
            marginBottom: '16px'
          }}>
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">
              <Users className="stat-icon-svg" />
            </div>
            <div className="stat-content">
              <h3>Total Trainees</h3>
              <div className="stat-value">{stats.totalTrainees}</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">
              <BriefcaseBusiness className="stat-icon-svg" />
            </div>
            <div className="stat-content">
              <h3>Total Jobs</h3>
              <div className="stat-value">{stats.totalJobs}</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">
              <CheckCircle className="stat-icon-svg" />
            </div>
            <div className="stat-content">
              <h3>Mapped Trainees</h3>
              <div className="stat-value">{stats.mappedTrainees}</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">
              <AlertCircle className="stat-icon-svg" />
            </div>
            <div className="stat-content">
              <h3>Unmapped Trainees</h3>
              <div className="stat-value">{stats.unmappedTrainees}</div>
            </div>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon">
              <Target className="stat-icon-svg" />
            </div>
            <div className="stat-content">
              <h3>Job Ready</h3>
              <div className="stat-value">{stats.readyTrainees}</div>
            </div>
          </div>
        </div>

        <div className="content-grid">
          <div className="content-card">
            <div className="card-header">
              <h3>
                <Briefcase size={20} />
                Recent Job Matches
              </h3>
              <button className="btn-text">
                View All <ChevronRight size={16} />
              </button>
            </div>
            <div className="table-container">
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
                      <td>
                        <div className="user-cell">
                          <div className="user-avatar-sm">
                            {match.trainee.name.charAt(0)}
                          </div>
                          <span>{match.trainee.name}</span>
                        </div>
                      </td>
                      <td>{match.jobDetails?.title || match.job.title}</td>
                      <td>
                        <div className={`score-badge ${match.job.matchScore >= 90 ? 'score-high' : match.job.matchScore >= 75 ? 'score-medium' : 'score-low'}`}>
                          {match.job.matchScore}%
                        </div>
                      </td>
                      <td>
                        <div className="location-cell">
                          <MapPin size={14} />
                          {match.trainee.location}
                        </div>
                      </td>
                      <td>
                        <div className={`status-badge ${match.job.matchScore >= 80 ? 'status-approved' : 'status-pending'}`}>
                          {match.job.matchScore >= 80 ? (
                            <>
                              <ThumbsUp size={14} />
                              High Match
                            </>
                          ) : (
                            <>
                              <Clock size={14} />
                              Review
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="content-card">
            <div className="card-header">
              <h3>
                <Brain size={20} />
                Top Skills in Demand
              </h3>
              <button className="btn-text">
                View All <ChevronRight size={16} />
              </button>
            </div>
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
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>
                    <div className="skill-stats">
                      <span className="skill-jobs">{skill.jobs} jobs</span>
                      <span className="skill-demand">{skill.demand}%</span>
                    </div>
                  </div>
                  <div className="skill-bar">
                    <div 
                      className="skill-fill" 
                      style={{ width: `${skill.demand}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Update renderJobManagement to include new buttons and loading states
  const renderJobManagement = () => (
    <div className="job-management">
      <div className="section-header">
        <div className="header-title">
          <h2>
            <Briefcase size={24} />
            Job Profiles Management
          </h2>
          <p className="subtitle">Manage and track all job positions</p>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <div className="upload-buttons" style={{ display: 'flex', gap: '8px' }}>
            <button 
              className="btn-secondary"
              onClick={() => setShowExcelTemplate(true)}
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              disabled={loading}
            >
              <FileSpreadsheet size={18} />
              Upload Excel
            </button>
            <button 
              className="btn-secondary"
              onClick={() => setShowWordTemplate(true)}
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              disabled={loading}
            >
              <File size={18} />
              Upload Word
            </button>
          </div>
          <button 
            className="btn-primary"
            onClick={() => {
              setSelectedJob(null);
              setIsEditMode(false);
              setActiveTab('createJob');
            }}
            disabled={loading}
          >
            <Plus size={18} />
            Create New Job
          </button>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="loading-overlay" style={{
          position: 'relative',
          minHeight: '200px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(255, 255, 255, 0.8)',
          borderRadius: '16px',
          marginBottom: '16px'
        }}>
          <div className="loading-spinner" style={{
            width: '40px',
            height: '40px',
            border: '3px solid #f3f3f3',
            borderTop: '3px solid #3b82f6',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            marginBottom: '16px'
          }}></div>
          <p>Loading jobs...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="error-message" style={{ 
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '12px 16px',
          background: '#fee2e2',
          color: '#991b1b',
          borderRadius: '8px',
          marginBottom: '16px'
        }}>
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      {/* No Jobs Found */}
      {jobs.length === 0 && !loading && !error && (
        <div className="no-data" style={{ 
          textAlign: 'center', 
          padding: '48px', 
          color: '#6b7280'
        }}>
          <Briefcase size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
          <h3>No Jobs Found</h3>
          <p>Create your first job profile or upload jobs via Excel/Word</p>
        </div>
      )}

      {/* Jobs Table */}
      {jobs.length > 0 && (
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Department</th>
                <th>Location(s)</th>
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
                  <td>
                    <div className="job-title-cell">
                      <div className="job-icon">
                        <BriefcaseBusiness size={16} />
                      </div>
                      <span className="font-medium">{job.title}</span>
                    </div>
                  </td>
                  <td>
                    <div className="department-cell">
                      <Building size={14} />
                      {job.department}
                    </div>
                  </td>
                  <td>
                    <div className="location-cell">
                      <MapPin size={14} />
                      {Array.isArray(job.location) ? job.location.join(', ') : job.location}
                    </div>
                  </td>
                  <td>
                    <div className="openings-cell">
                      {job.openings}
                    </div>
                  </td>
                  <td>
                    <div className={`filled-cell ${job.filled === job.openings ? 'filled-complete' : ''}`}>
                      {job.filled}/{job.openings}
                    </div>
                  </td>
                  <td>
                    <div className="matches-cell">
                      {job.matches}
                    </div>
                  </td>
                  <td>
                    <button 
                      className={`status-button ${job.status === 'active' ? 'status-active' : 'status-inactive'}`}
                      onClick={() => toggleJobStatus(job.id)}
                      disabled={loading}
                      style={{
                        padding: '4px 12px',
                        borderRadius: '9999px',
                        border: 'none',
                        fontSize: '12px',
                        fontWeight: '600',
                        cursor: loading ? 'not-allowed' : 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        opacity: loading ? 0.7 : 1
                      }}
                    >
                      {job.status === 'active' ? (
                        <>
                          <CheckCircle size={12} />
                          Active
                        </>
                      ) : (
                        <>
                          <X size={12} />
                          Inactive
                        </>
                      )}
                    </button>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="btn-icon btn-icon-view"
                        onClick={() => {
                          setSelectedJob(job);
                          setIsEditMode(false);
                        }}
                        disabled={loading}
                      >
                        <Eye size={16} />
                      </button>
                      <button 
                        className="btn-icon btn-icon-edit"
                        onClick={() => {
                          setSelectedJob(job);
                          setIsEditMode(true);
                          setActiveTab('createJob');
                          setTechSkills(job.techSkills || []);
                          setSoftSkills(job.softSkills || []);
                        }}
                        disabled={loading}
                      >
                        <Edit size={16} />
                      </button>
                      <button 
                        className="btn-icon btn-icon-delete"
                        onClick={() => handleDeleteJob(job.id)}
                        disabled={loading}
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
      )}
    </div>
  );

  // Update renderCreateJob form submission with API integration
  const renderCreateJob = () => {
    const jobToEdit = selectedJob || newJob;
    const isEditing = !!selectedJob && isEditMode;

    const handleSubmit = async (e) => {
      e.preventDefault();
      
      if (isEditing) {
        await handleUpdateJob(jobToEdit);
      } else {
        await handleCreateJob();
      }
    };

    return (
      <div className="create-job">
        <div className="section-header">
          <div className="header-title">
            <h2>
              {isEditing ? (
                <>
                  <Edit size={24} />
                  Edit Job Profile
                </>
              ) : (
                <>
                  <Plus size={24} />
                  Create New Job Profile
                </>
              )}
            </h2>
            <p className="subtitle">
              {isEditing ? 'Update existing job details' : 'Fill in the details to create a new job position'}
            </p>
          </div>
          <button 
            className="btn-secondary"
            onClick={() => {
              setSelectedJob(null);
              setIsEditMode(false);
              setActiveTab('jobs');
              setNewJob({
                title: '',
                department: '',
                location: [''],
                openings: 1,
                requirements: '',
                techSkills: [],
                softSkills: [],
                description: '',
                salary: '',
                expiryDate: ''
              });
              setTechSkills([]);
              setSoftSkills([]);
            }}
            disabled={loading}
          >
            <ArrowLeft size={18} />
            Back to Jobs
          </button>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="loading-overlay" style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(255, 255, 255, 0.9)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100,
            borderRadius: '16px'
          }}>
            <div className="loading-spinner" style={{
              width: '40px',
              height: '40px',
              border: '3px solid #f3f3f3',
              borderTop: '3px solid #3b82f6',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              marginBottom: '16px'
            }}></div>
            <p>{isEditing ? 'Updating job...' : 'Creating job...'}</p>
          </div>
        )}

        <div className="form-card">
          <form onSubmit={handleSubmit}>
            <div className="form-section">
              <h3 className="form-section-title">
                <Briefcase size={20} />
                Basic Information
              </h3>
              <div className="form-row">
                <div className="form-group">
                  <label>
                    <span className="required">*</span>
                    Job Title
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    value={jobToEdit.title}
                    onChange={(e) => isEditing ? 
                      setSelectedJob({...jobToEdit, title: e.target.value}) :
                      setNewJob({...newJob, title: e.target.value})
                    }
                    required
                    placeholder="e.g., Senior Frontend Developer"
                    disabled={loading}
                  />
                </div>
                <div className="form-group">
                  <label>
                    <span className="required">*</span>
                    Department
                  </label>
                  <select
                    className="form-control"
                    value={jobToEdit.department}
                    onChange={(e) => isEditing ? 
                      setSelectedJob({...jobToEdit, department: e.target.value}) :
                      setNewJob({...newJob, department: e.target.value})
                    }
                    required
                    disabled={loading}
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

              {/* Multiple Locations */}
              <div className="form-group">
                <label>
                  <span className="required">*</span>
                  Locations
                  <span style={{ fontSize: '12px', color: '#6b7280', marginLeft: '8px' }}>
                    (Add multiple locations if needed)
                  </span>
                </label>
                {jobToEdit.location.map((loc, index) => (
                  <div key={index} style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                    <input
                      type="text"
                      className="form-control"
                      value={loc}
                      onChange={(e) => {
                        if (isEditing) {
                          const newLocs = [...jobToEdit.location];
                          newLocs[index] = e.target.value;
                          setSelectedJob({...jobToEdit, location: newLocs});
                        } else {
                          updateLocationField(index, e.target.value);
                        }
                      }}
                      required={index === 0}
                      placeholder="e.g., Hyderabad"
                      disabled={loading}
                    />
                    {jobToEdit.location.length > 1 && (
                      <button
                        type="button"
                        className="btn-icon"
                        onClick={() => {
                          if (isEditing) {
                            const newLocs = jobToEdit.location.filter((_, i) => i !== index);
                            setSelectedJob({...jobToEdit, location: newLocs});
                          } else {
                            removeLocationField(index);
                          }
                        }}
                        disabled={loading}
                        style={{ 
                          width: '40px', 
                          height: '40px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <X size={16} />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={addLocationField}
                  disabled={loading}
                  style={{ 
                    marginTop: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 16px'
                  }}
                >
                  <Plus size={16} />
                  Add Another Location
                </button>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>
                    <span className="required">*</span>
                    Number of Openings
                  </label>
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
                    disabled={loading}
                  />
                </div>
                <div className="form-group">
                  <label>
                    <Calendar size={16} />
                    Expiry Date
                  </label>
                  <input
                    type="date"
                    className="form-control"
                    value={jobToEdit.expiryDate}
                    onChange={(e) => isEditing ? 
                      setSelectedJob({...jobToEdit, expiryDate: e.target.value}) :
                      setNewJob({...newJob, expiryDate: e.target.value})
                    }
                    disabled={loading}
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3 className="form-section-title">
                <BookOpen size={20} />
                Requirements & Skills
              </h3>
              
              {/* Tech Skills */}
              <div className="form-group">
                <label>
                  <span className="required">*</span>
                  Technical Skills
                </label>
                <div className="skills-input">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Type technical skill and press Enter or comma"
                    onKeyDown={handleTechSkillAdd}
                    disabled={loading}
                  />
                  <div className="skills-tags" style={{ marginTop: '8px' }}>
                    {(isEditing ? jobToEdit.techSkills || [] : techSkills).map((skill, index) => (
                      <span key={index} className="skill-tag" style={{ background: '#dbeafe', color: '#1e40af' }}>
                        {skill}
                        <button 
                          type="button"
                          className="tag-remove"
                          onClick={() => {
                            if (isEditing) {
                              const newSkills = (jobToEdit.techSkills || []).filter((_, i) => i !== index);
                              setSelectedJob({...jobToEdit, techSkills: newSkills});
                            } else {
                              removeTechSkill(index);
                            }
                          }}
                          disabled={loading}
                        >
                          <X size={12} />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Soft Skills */}
              <div className="form-group">
                <label>
                  Soft Skills
                </label>
                <div className="skills-input">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Type soft skill and press Enter or comma"
                    onKeyDown={handleSoftSkillAdd}
                    disabled={loading}
                  />
                  <div className="skills-tags" style={{ marginTop: '8px' }}>
                    {(isEditing ? jobToEdit.softSkills || [] : softSkills).map((skill, index) => (
                      <span key={index} className="skill-tag" style={{ background: '#dcfce7', color: '#166534' }}>
                        {skill}
                        <button 
                          type="button"
                          className="tag-remove"
                          onClick={() => {
                            if (isEditing) {
                              const newSkills = (jobToEdit.softSkills || []).filter((_, i) => i !== index);
                              setSelectedJob({...jobToEdit, softSkills: newSkills});
                            } else {
                              removeSoftSkill(index);
                            }
                          }}
                          disabled={loading}
                        >
                          <X size={12} />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label>
                  <span className="required">*</span>
                  Job Description
                </label>
                <textarea
                  className="form-control"
                  rows="4"
                  value={jobToEdit.description}
                  onChange={(e) => isEditing ? 
                    setSelectedJob({...jobToEdit, description: e.target.value}) :
                    setNewJob({...newJob, description: e.target.value})
                  }
                  placeholder="Describe the job role, responsibilities, and expectations..."
                  required
                  disabled={loading}
                ></textarea>
              </div>

              <div className="form-group">
                <label>
                  <span className="required">*</span>
                  Requirements & Qualifications
                </label>
                <textarea
                  className="form-control"
                  rows="4"
                  value={jobToEdit.requirements}
                  onChange={(e) => isEditing ? 
                    setSelectedJob({...jobToEdit, requirements: e.target.value}) :
                    setNewJob({...newJob, requirements: e.target.value})
                  }
                  placeholder="List the required experience, education, certifications, etc."
                  required
                  disabled={loading}
                ></textarea>
              </div>
            </div>

            <div className="form-actions">
              <button 
                type="button" 
                className="btn-secondary"
                onClick={() => {
                  setSelectedJob(null);
                  setIsEditMode(false);
                  setActiveTab('jobs');
                  setNewJob({
                    title: '',
                    department: '',
                    location: [''],
                    openings: 1,
                    requirements: '',
                    techSkills: [],
                    softSkills: [],
                    description: '',
                    salary: '',
                    expiryDate: ''
                  });
                  setTechSkills([]);
                  setSoftSkills([]);
                }}
                disabled={loading}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="btn-primary"
                disabled={loading}
              >
                {isEditing ? (
                  <>
                    <Check size={18} />
                    {loading ? 'Updating...' : 'Update Job Profile'}
                  </>
                ) : (
                  <>
                    <Plus size={18} />
                    {loading ? 'Creating...' : 'Create Job Profile'}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  // Rest of your component remains exactly the same...
  // (Trainees list, renderTraineeModal, renderJobModal, etc.)

  const renderTraineesList = () => (
    <div className="trainees-list">
      <div className="section-header">
        <div className="header-title">
          <h2>
            <Users size={24} />
            Trainees Management
          </h2>
          <p className="subtitle">Manage and track all trainees in the system</p>
        </div>
        <div className="view-options">
          <button 
            className={`btn-view-option ${activeTab === 'trainees' ? 'active' : ''}`}
            onClick={() => setActiveTab('trainees')}
          >
            All Trainees
          </button>
          <button 
            className={`btn-view-option ${activeTab === 'mapped' ? 'active' : ''}`}
            onClick={() => setActiveTab('mapped')}
          >
            <CheckCircle size={16} />
            Mapped ({stats.mappedTrainees})
          </button>
          <button 
            className={`btn-view-option ${activeTab === 'unmapped' ? 'active' : ''}`}
            onClick={() => setActiveTab('unmapped')}
          >
            <AlertCircle size={16} />
            Unmapped ({stats.unmappedTrainees})
          </button>
        </div>
      </div>

      <div className="search-filter">
        <div className="search-box">
          <Search size={18} />
          <input 
            type="text" 
            className="search-input" 
            placeholder="Search trainees by name, skills, or location..."
          />
        </div>
        <div className="filter-group">
          <button className="btn-filter">
            <Filter size={18} />
            Filter
          </button>
          <select className="filter-select">
            <option value="">All Status</option>
            <option value="ready">Job Ready</option>
            <option value="training">In Training</option>
          </select>
          <button className="btn-icon">
            <Download size={18} />
          </button>
        </div>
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
                <div className="trainee-info-main">
                  <div className="trainee-avatar">
                    {trainee.name.charAt(0)}
                  </div>
                  <div className="trainee-info">
                    <h4>{trainee.name}</h4>
                    <div className="trainee-meta">
                      <span className="trainee-email">
                        <Mail size={14} />
                        {trainee.email}
                      </span>
                      <span className="trainee-location">
                        <MapPin size={14} />
                        {trainee.location}
                      </span>
                    </div>
                  </div>
                </div>
                <div className={`mapping-indicator ${trainee.matchedJobs.length > 0 ? 'mapped' : 'unmapped'}`}>
                  {trainee.matchedJobs.length > 0 ? (
                    <>
                      <CheckCircle size={14} />
                      Mapped
                    </>
                  ) : (
                    <>
                      <AlertCircle size={14} />
                      Unmapped
                    </>
                  )}
                </div>
              </div>
              
              <div className="trainee-skills">
                {trainee.skills.slice(0, 4).map(skill => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
                {trainee.skills.length > 4 && (
                  <span className="skill-tag-more">
                    +{trainee.skills.length - 4}
                  </span>
                )}
              </div>
              
              <div className="trainee-stats">
                <div className="trainee-stat">
                  <span className="stat-label">Readiness Score</span>
                  <div className="score-progress">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${trainee.score}%` }}
                      ></div>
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
                        <Star size={12} />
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
                  <User size={16} />
                  View Profile
                </button>
                {trainee.matchedJobs.length > 0 ? (
                  <button className="btn-action btn-view-matches">
                    <Briefcase size={16} />
                    View Matches ({trainee.matchedJobs.length})
                  </button>
                ) : (
                  <button className="btn-action btn-find-matches">
                    <Sparkles size={16} />
                    Find Matches
                  </button>
                )}
              </div>
            </div>
          ))}
      </div>
    </div>
  );

  // Update the renderJobModal to include loading state
  const renderJobModal = () => {
    if (!selectedJob || isEditMode) return null;

    const handleDelete = async () => {
      if (window.confirm('Are you sure you want to delete this job?')) {
        await handleDeleteJob(selectedJob.id);
        setSelectedJob(null);
      }
    };

    return (
      <div className="modal-overlay" onClick={() => setSelectedJob(null)}>
        <div className="modal-content" onClick={e => e.stopPropagation()}>
          <div className="modal-header">
            <div className="modal-title">
              <Briefcase size={24} />
              <h2>{selectedJob.title}</h2>
            </div>
            <button className="modal-close" onClick={() => setSelectedJob(null)} disabled={loading}>
              <X size={24} />
            </button>
          </div>
          
          <div className="modal-body">
            {loading && (
              <div className="loading-overlay" style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'rgba(255, 255, 255, 0.9)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 100,
                borderRadius: '16px'
              }}>
                <div className="loading-spinner" style={{
                  width: '40px',
                  height: '40px',
                  border: '3px solid #f3f3f3',
                  borderTop: '3px solid #3b82f6',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite',
                  marginBottom: '16px'
                }}></div>
                <p>Loading...</p>
              </div>
            )}

            <div className="job-details-grid">
              <div className="detail-item">
                <Building size={16} />
                <div>
                  <span className="detail-label">Department</span>
                  <span className="detail-value">{selectedJob.department}</span>
                </div>
              </div>
              <div className="detail-item">
                <MapPin size={16} />
                <div>
                  <span className="detail-label">Location</span>
                  <span className="detail-value">{Array.isArray(selectedJob.location) ? selectedJob.location.join(', ') : selectedJob.location}</span>
                </div>
              </div>
              <div className="detail-item">
                <BriefcaseBusiness size={16} />
                <div>
                  <span className="detail-label">Openings</span>
                  <span className="detail-value">{selectedJob.openings} ({selectedJob.filled} filled)</span>
                </div>
              </div>
              <div className="detail-item">
                <Dollar size={16} />
                <div>
                  <span className="detail-label">Salary</span>
                  <span className="detail-value">{selectedJob.salary}</span>
                </div>
              </div>
              <div className="detail-item">
                <div className={`status-badge status-${selectedJob.status}`}>
                  {selectedJob.status === 'active' ? 'Active' : 'Inactive'}
                </div>
              </div>
              <div className="detail-item">
                <CalendarDays size={16} />
                <div>
                  <span className="detail-label">Posted</span>
                  <span className="detail-value">{selectedJob.postedDate}</span>
                </div>
              </div>
              <div className="detail-item">
                <Calendar size={16} />
                <div>
                  <span className="detail-label">Expires</span>
                  <span className="detail-value">{selectedJob.expiryDate}</span>
                </div>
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
              <h3>Technical Skills</h3>
              <div className="skills-list">
                {selectedJob.techSkills.map(skill => (
                  <span key={skill} className="skill-tag" style={{ background: '#dbeafe', color: '#1e40af' }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="job-section">
              <h3>Soft Skills</h3>
              <div className="skills-list">
                {selectedJob.softSkills.map(skill => (
                  <span key={skill} className="skill-tag" style={{ background: '#dcfce7', color: '#166534' }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="modal-actions">
              <button 
                className="btn-secondary" 
                onClick={() => setSelectedJob(null)}
                disabled={loading}
              >
                Close
              </button>
              <button 
                className="btn-danger" 
                onClick={handleDelete}
                disabled={loading}
                style={{ 
                  background: '#ef4444', 
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <Trash2 size={18} />
                Delete Job
              </button>
              <button 
                className="btn-primary" 
                onClick={() => {
                  setIsEditMode(true);
                  setActiveTab('createJob');
                  setTechSkills(selectedJob.techSkills || []);
                  setSoftSkills(selectedJob.softSkills || []);
                }}
                disabled={loading}
              >
                <Edit size={18} />
                Edit Job
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // renderTraineeModal, renderContent, and sidebarItems remain exactly the same...
  const renderTraineeModal = () => {
    if (!selectedTrainee) return null;

    // Calculate matching projects
    const calculateMatchingProjects = () => {
      const traineeData = selectedTrainee.traineeData || selectedTrainee;
      const traineeSkills = [
        ...(traineeData.strengths || []),
        ...(selectedTrainee.skills || [])
      ];
      
      return jobs.map(job => {
        const requiredSkills = [...(job.techSkills || []), ...(job.softSkills || [])];
        const matchedSkills = requiredSkills.filter(skill =>
          traineeSkills.includes(skill)
        );
        const matchScore = Math.round((matchedSkills.length / Math.max(requiredSkills.length, 1)) * 100);
        
        const isMapped = selectedTrainee.matchedJobs?.some(mj => mj.id === job.id);
        const isInOpenPool = traineeData.projectMatches?.some(pm => 
          pm.projectId === job.id && pm.status === 'open-pool'
        );
        
        return {
          ...job,
          matchScore: isNaN(matchScore) ? 0 : matchScore,
          matchedSkills,
          missingSkills: requiredSkills.filter(skill => !matchedSkills.includes(skill)),
          status: isMapped ? 'mapped' : isInOpenPool ? 'open-pool' : 'pending',
          reason: matchScore >= 80 ?
            `Excellent match! ${matchedSkills.length} out of ${requiredSkills.length} skills match.` :
            matchScore >= 50 ?
            `Good potential match. Consider additional training for ${requiredSkills.length - matchedSkills.length} skills.` :
            `Low match. Requires significant training in ${requiredSkills.length - matchedSkills.length} skills.`
        };
      }).filter(proj => proj.matchScore > 0)
        .sort((a, b) => b.matchScore - a.matchScore);
    };

    const handleMapToProject = (projectId) => {
      const project = jobs.find(p => p.id === projectId);
      if (!project) return;
      
      if (project.filled >= project.openings) {
        alert(`No openings available for ${project.title}.`);
        return;
      }
      
      setTrainees(trainees.map(t => 
        t.id === selectedTrainee.id 
          ? {
              ...t,
              matchedJobs: [
                ...(t.matchedJobs || []),
                { 
                  id: projectId, 
                  title: project.title, 
                  matchScore: calculateMatchingProjects().find(p => p.id === projectId)?.matchScore || 0
                }
              ],
              traineeData: {
                ...t.traineeData,
                projectMatches: [
                  ...(t.traineeData?.projectMatches || []),
                  {
                    projectId,
                    projectTitle: project.title,
                    status: 'mapped',
                    date: new Date().toISOString().split('T')[0],
                    mappedBy: userData?.name || 'HR Manager'
                  }
                ]
              }
            }
          : t
      ));
      
      setJobs(jobs.map(j => 
        j.id === projectId 
          ? { ...j, filled: j.filled + 1 }
          : j
      ));
      alert(`${selectedTrainee.name} mapped to ${project.title}!`);
    };

    const traineeData = selectedTrainee.traineeData || selectedTrainee;
    const matchingProjects = calculateMatchingProjects();

    return (
      <div className="modal-overlay" onClick={() => setSelectedTrainee(null)}>
        <div className="modal-content" onClick={e => e.stopPropagation()}>
          <div className="modal-header">
            <div className="modal-title">
              <User size={24} />
              <h2>{traineeData.username || selectedTrainee.name}</h2>
            </div>
            <button className="modal-close" onClick={() => setSelectedTrainee(null)}>
              <X size={24} />
            </button>
          </div>

          <div className="modal-body">
            <div className="profile-header">
              <div className="profile-avatar">
                {traineeData.username?.charAt(0) || selectedTrainee.name.charAt(0)}
              </div>
              <div className="profile-info">
                <h3>{traineeData.username || selectedTrainee.name}</h3>
                <div className="profile-role">{traineeData.role || 'TRAINEE'}</div>
                <div className="profile-meta">
                  <span className="profile-meta-item">
                    <MapPin size={16} />
                    {traineeData.location || selectedTrainee.location}
                  </span>
                  <span className="profile-meta-item">
                    <Mail size={16} />
                    {selectedTrainee.email}
                  </span>
                  <span className="profile-meta-item">
                    <Target size={16} />
                    DPI: {traineeData.dpi || 'N/A'}
                  </span>
                  <span className="profile-meta-item">
                    <BarChart2 size={16} />
                    Score: {selectedTrainee.score}%
                  </span>
                </div>
              </div>
            </div>

            <div className="info-grid">
              <div className="info-card">
                <h4>
                  <User size={16} />
                  Basic Information
                </h4>
                <div className="info-content">
                  <div className="info-row">
                    <span className="info-label">User ID</span>
                    <span className="info-value">{traineeData.userId || 'N/A'}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">ISU</span>
                    <span className="info-value">{traineeData.isu || 'N/A'}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Batch Rank</span>
                    <span className="info-value">{traineeData.batchRank || 'N/A'}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Group Rank</span>
                    <span className="info-value">{traineeData.groupRank || 'N/A'}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Average</span>
                    <span className="info-value">{traineeData.average || 0}%</span>
                  </div>
                </div>
              </div>
              <div className="info-card">
                <h4>
                  <Briefcase size={16} />
                  Employment Details
                </h4>
                <div className="info-content">
                  <div className="info-row">
                    <span className="info-label">Experience</span>
                    <span className="info-value">{selectedTrainee.experience || 'N/A'}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Education</span>
                    <span className="info-value">{selectedTrainee.education || 'N/A'}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Preferred Location</span>
                    <span className="info-value">{selectedTrainee.preferredLocation || 'N/A'}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Status</span>
                    <span className="info-value">{selectedTrainee.status === 'ready' ? 'Job Ready' : selectedTrainee.status === 'training' ? 'In Training' : 'Inactive'}</span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Projects Matched</span>
                    <span className="info-value">{selectedTrainee.matchedJobs?.length || 0}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="projects-section">
              <div className="projects-header">
                <h3 className="section-title">
                  <Briefcase size={18} />
                  Project Matching
                  <span style={{ marginLeft: '8px', fontSize: '14px', color: 'var(--text-light)' }}>
                    ({matchingProjects.length} projects)
                  </span>
                </h3>
              </div>

              <div className="projects-grid">
                {matchingProjects.map(project => {
                  const isMapped = project.status === 'mapped';
                  const isAvailable = project.openings > project.filled;

                  return (
                    <div key={project.id} className={`project-card ${isMapped ? 'mapped' : ''}`}>
                      <div className="project-header">
                        <div className="project-title">
                          <h4>{project.title}</h4>
                          <div className="project-meta">
                            <span>
                              <Building size={14} />
                              {project.department}
                            </span>
                            <span>
                              <MapPin size={14} />
                              {Array.isArray(project.location) ? project.location.join(', ') : project.location}
                            </span>
                          </div>
                        </div>
                        <div className={`match-badge ${project.matchScore >= 80 ? 'high' : project.matchScore >= 50 ? 'medium' : 'low'}`}>
                          <Target size={14} />
                          {project.matchScore}% Match
                        </div>
                      </div>

                      <div className="project-details">
                        <div className="reason">{project.reason}</div>
                        <div className="openings-info">
                          <span>
                            <Users size={14} />
                            Openings: {project.openings - project.filled} remaining
                          </span>
                          <span>
                            <Calendar size={14} />
                            Expires: {project.expiryDate}
                          </span>
                        </div>
                      </div>

                      <div className="project-actions">
                        {isMapped ? (
                          <div className="status-indicator success">
                            <CheckCircle size={16} />
                            Mapped to Project
                          </div>
                        ) : (
                          <button 
                            className="btn-primary" 
                            onClick={() => handleMapToProject(project.id)}
                            disabled={!isAvailable}
                          >
                            <CheckCircle size={16} />
                            {isAvailable ? 'Map to Project' : 'No Openings'}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {matchingProjects.length === 0 && (
                <div className="no-matches">
                  <AlertCircle size={48} style={{ color: 'var(--text-light)', marginBottom: '16px' }} />
                  <p style={{ color: 'var(--text-light)', marginBottom: '16px' }}>No matching projects found. Consider training in required skills.</p>
                </div>
              )}
            </div>
          </div>

          <div className="modal-footer">
            <div>
              <span style={{ fontSize: '14px', color: 'var(--text-light)' }}>
                Last updated: {new Date().toLocaleDateString()}
              </span>
            </div>
            <div className="footer-actions">
              <button className="btn-outline" onClick={() => setSelectedTrainee(null)}>
                <X size={16} />
                Close
              </button>
              <button className="btn-primary" onClick={() => {
                alert('AI recommendations generated successfully!');
              }}>
                <Sparkles size={16} />
                Generate AI Matches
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
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'jobs', label: 'Job Management', icon: <Briefcase size={20} /> },
    { id: 'trainees', label: 'Trainees List', icon: <Users size={20} /> },
  ];

  return (
    <div className="dashboard">
   <style>{`
:root {
  --primary: #3b82f6;
  --primary-light: #eff6ff;
  --secondary: #6b7280;
  --success: #10b981;
  --warning: #f59e0b;
  --danger: #ef4444;
  --background: #f9fafb;
  --card: #ffffff;
  --border: #e5e7eb;
  --text: #111827;
  --text-light: #6b7280;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  color: var(--text);
  background: var(--background);
}

/* Loading Spinner */
.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid var(--primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.loading-spinner.small {
  width: 20px;
  height: 20px;
  border-width: 2px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.loading-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.95);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  border-radius: 16px;
  backdrop-filter: blur(2px);
}

.loading-overlay p {
  color: var(--text-light);
  font-size: 14px;
  margin-top: 8px;
}

/* Dashboard Layout */
.dashboard {
  display: flex;
  min-height: 100vh;
}

.main-content {
  flex: 1;
  padding: 2rem;
  overflow-y: auto;
  background: var(--background);
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--border);
}

.header-title h1 {
  font-size: 1.875rem;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.header-subtitle {
  color: var(--text-light);
  font-size: 0.875rem;
}

.header-actions {
  display: flex;
  gap: 1rem;
  align-items: center;
}

/* Stats Grid */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: var(--card);
  padding: 1.5rem;
  border-radius: 1rem;
  border: 1px solid var(--border);
  display: flex;
  align-items: center;
  gap: 1.25rem;
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
}

.stat-icon {
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 0.75rem;
  background: var(--primary-light);
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-icon-svg {
  width: 1.75rem;
  height: 1.75rem;
  color: var(--primary);
}

.stat-content {
  flex: 1;
}

.stat-content h3 {
  font-size: 0.875rem;
  color: var(--text-light);
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.stat-value {
  font-size: 2rem;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 0.25rem;
  line-height: 1;
}

/* Content Grid */
.content-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.content-card {
  background: var(--card);
  padding: 1.5rem;
  border-radius: 1rem;
  border: 1px solid var(--border);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.card-header h3 {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text);
}

/* Tables */
.table-container {
  overflow-x: auto;
  border-radius: 0.75rem;
  border: 1px solid var(--border);
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.875rem;
}

.data-table th {
  text-align: left;
  padding: 1rem;
  background: var(--primary-light);
  color: var(--text-light);
  font-weight: 600;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-bottom: 1px solid var(--border);
}

.data-table td {
  padding: 1rem;
  border-bottom: 1px solid var(--border);
  color: var(--text);
}

.data-table tr:last-child td {
  border-bottom: none;
}

.data-table tr:hover {
  background: var(--primary-light);
}

/* Cell Styles */
.user-cell {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.user-avatar-sm {
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  background: var(--primary);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 0.875rem;
}

.location-cell, .department-cell {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text-light);
}

/* Score Badges */
.score-badge {
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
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

/* Status Badges */
.status-badge {
  padding: 0.375rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
}

.status-approved {
  background: #d1fae5;
  color: #065f46;
}

.status-pending {
  background: #fef3c7;
  color: #92400e;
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

/* Action Buttons */
.action-buttons {
  display: flex;
  gap: 0.5rem;
}

.btn-icon {
  width: 2rem;
  height: 2rem;
  border-radius: 0.5rem;
  border: 1px solid var(--border);
  background: var(--card);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--text-light);
  transition: all 0.2s ease;
}

.btn-icon:hover {
  background: var(--primary-light);
  color: var(--primary);
  border-color: var(--primary);
}

.btn-icon-view:hover {
  background: #dbeafe;
  color: #1e40af;
  border-color: #1e40af;
}

.btn-icon-edit:hover {
  background: #fef3c7;
  color: #92400e;
  border-color: #92400e;
}

.btn-icon-delete:hover {
  background: #fee2e2;
  color: #991b1b;
  border-color: #991b1b;
}

/* Skills */
.skills-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.skill-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.skill-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.skill-name {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text);
}

.skill-stats {
  display: flex;
  gap: 1rem;
  font-size: 0.75rem;
  color: var(--text-light);
}

.skill-bar {
  height: 0.5rem;
  background: var(--border);
  border-radius: 0.25rem;
  overflow: hidden;
}

.skill-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--primary), #8b5cf6);
  border-radius: 0.25rem;
}

/* Section Header */
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.section-header h2 {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text);
}

.subtitle {
  color: var(--text-light);
  font-size: 0.875rem;
  margin-top: 0.25rem;
}

/* Buttons */
.btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.875rem;
}

.btn-primary {
  background: var(--primary);
  color: white;
}

.btn-primary:hover {
  background: #2563eb;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.btn-secondary {
  background: var(--card);
  color: var(--text);
  border: 1px solid var(--border);
}

.btn-secondary:hover {
  background: var(--primary-light);
  border-color: var(--primary);
}

.btn-danger {
  background: var(--danger);
  color: white;
  border: 1px solid #dc2626;
}

.btn-danger:hover {
  background: #dc2626;
  border-color: #b91c1c;
}

.btn-text {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  background: none;
  border: none;
  color: var(--primary);
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 0.375rem;
}

.btn-text:hover {
  background: var(--primary-light);
}

.btn-outline {
  padding: 8px 16px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: white;
  color: #374151;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.2s;
}

.btn-outline:hover {
  background: #f9fafb;
  border-color: #9ca3af;
}

/* Error States */
.error-message {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: #fee2e2;
  color: #991b1b;
  border-radius: 8px;
  margin-bottom: 16px;
  border: 1px solid #fecaca;
}

.error-message svg {
  flex-shrink: 0;
}

.success-message {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: #dcfce7;
  color: #166534;
  border-radius: 8px;
  margin-bottom: 16px;
  border: 1px solid #bbf7d0;
}

/* Disabled States */
.btn:disabled,
.btn-icon:disabled,
.form-control:disabled,
.modal-close:disabled {
  opacity: 0.7;
  cursor: not-allowed !important;
  pointer-events: none;
}

.btn-primary:disabled {
  background: #93c5fd !important;
  border-color: #93c5fd !important;
}

.btn-secondary:disabled {
  background: #f3f4f6 !important;
  border-color: #d1d5db !important;
  color: #9ca3af !important;
}

.btn-danger:disabled {
  background: #fca5a5 !important;
  border-color: #fca5a5 !important;
}

.form-control:disabled {
  background: #f9fafb !important;
  color: #9ca3af !important;
}

/* No Data States */
.no-data {
  text-align: center;
  padding: 48px 24px;
  color: var(--text-light);
  background: var(--card);
  border: 1px dashed var(--border);
  border-radius: 16px;
}

.no-data svg {
  margin-bottom: 16px;
  opacity: 0.5;
}

.no-data h3 {
  font-size: 18px;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 8px;
}

.no-data p {
  font-size: 14px;
  max-width: 400px;
  margin: 0 auto;
  line-height: 1.5;
}

/* Skills Input */
.skills-input {
  position: relative;
}

.skills-input .form-control {
  margin-bottom: 8px;
  padding-right: 40px;
}

.skills-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
  min-height: 32px;
}

.skill-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 12px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 500;
  transition: all 0.2s ease;
}

.skill-tag:hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.tag-remove {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  font-size: 10px;
  transition: all 0.2s ease;
}

.tag-remove:hover {
  background: rgba(255, 255, 255, 0.5);
  transform: scale(1.1);
}

/* Required Field */
.required {
  color: #ef4444;
  margin-right: 4px;
}

/* Form Styles */
.form-card {
  background: var(--card);
  padding: 2rem;
  border-radius: 1rem;
  border: 1px solid var(--border);
}

.form-section {
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--border);
}

.form-section:last-child {
  margin-bottom: 0;
  padding-bottom: 0;
  border-bottom: none;
}

.form-section-title {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 1.5rem;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: var(--text);
  font-size: 0.875rem;
}

.form-control {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid var(--border);
  border-radius: 0.75rem;
  font-size: 0.875rem;
  background: var(--card);
  transition: all 0.2s ease;
}

.form-control:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

textarea.form-control {
  resize: vertical;
  min-height: 100px;
}

select.form-control {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E");
  background-position: right 0.5rem center;
  background-repeat: no-repeat;
  background-size: 1.5em 1.5em;
  padding-right: 2.5rem;
}

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid var(--border);
}

/* Job Details */
.job-details-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.detail-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.detail-label {
  display: block;
  font-size: 0.75rem;
  color: var(--text-light);
  margin-bottom: 0.25rem;
}

.detail-value {
  font-size: 0.875rem;
  color: var(--text);
  font-weight: 500;
}

.job-section {
  margin-bottom: 2rem;
}

.job-section h3 {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 1rem;
}

.job-section p {
  color: var(--text-light);
  line-height: 1.6;
  margin-bottom: 1rem;
}

/* Trainees */
.search-filter {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}

.search-box {
  flex: 1;
  position: relative;
}

.search-box svg {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-light);
}

.search-input {
  width: 100%;
  padding: 0.75rem 1rem 0.75rem 3rem;
  border: 1px solid var(--border);
  border-radius: 0.75rem;
  font-size: 0.875rem;
  background: var(--card);
}

.search-input:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.filter-group {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.btn-filter {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 0.75rem;
  color: var(--text);
  font-size: 0.875rem;
  cursor: pointer;
}

.filter-select {
  padding: 0.75rem;
  border: 1px solid var(--border);
  border-radius: 0.75rem;
  background: var(--card);
  color: var(--text);
  font-size: 0.875rem;
  min-width: 120px;
}

/* View Options */
.view-options {
  display: flex;
  gap: 0.5rem;
  background: var(--card);
  padding: 0.25rem;
  border-radius: 0.75rem;
  border: 1px solid var(--border);
}

.btn-view-option {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: none;
  border: none;
  border-radius: 0.5rem;
  color: var(--text-light);
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-view-option.active {
  background: var(--primary);
  color: white;
}

/* Trainee Cards */
.trainees-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 1.5rem;
}

.trainee-card {
  background: var(--card);
  padding: 1.5rem;
  border-radius: 1rem;
  border: 1px solid var(--border);
  transition: all 0.3s ease;
}

.trainee-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
}

.trainee-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1.5rem;
}

.trainee-info-main {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.trainee-avatar {
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary), #8b5cf6);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 1rem;
}

.trainee-info h4 {
  font-size: 1rem;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 0.25rem;
}

.trainee-meta {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-size: 0.75rem;
  color: var(--text-light);
}

.trainee-email, .trainee-location {
  display: flex;
  align-items: center;
  gap: 0.375rem;
}

.mapping-indicator {
  padding: 0.375rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 0.375rem;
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
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.trainee-stats {
  margin-bottom: 1.5rem;
}

.trainee-stat {
  margin-bottom: 1rem;
}

.stat-label {
  display: block;
  font-size: 0.75rem;
  color: var(--text-light);
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.score-progress {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.progress-bar {
  flex: 1;
  height: 0.5rem;
  background: var(--border);
  border-radius: 0.25rem;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--primary), #8b5cf6);
  border-radius: 0.25rem;
}

.score-value {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text);
  min-width: 2.5rem;
  text-align: right;
}

.matched-jobs-count {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.match-count {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text);
}

.best-match {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.75rem;
  color: var(--success);
  font-weight: 600;
}

.trainee-actions {
  display: flex;
  gap: 0.75rem;
}

.btn-action {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem;
  border: 1px solid var(--border);
  border-radius: 0.75rem;
  background: var(--card);
  color: var(--text);
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.btn-action:hover {
  background: var(--primary-light);
  color: var(--primary);
  border-color: var(--primary);
}

.btn-profile:hover {
  background: #e0e7ff;
  color: #3730a3;
  border-color: #3730a3;
}

.btn-find-matches:hover {
  background: #dbeafe;
  color: #1e40af;
  border-color: #1e40af;
}

.btn-view-matches:hover {
  background: #a7f3d0;
  color: #065f46;
  border-color: #065f46;
}

/* Modal Overlay */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(15, 23, 42, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
  backdrop-filter: blur(4px);
}

.modal-content {
  background: white;
  border-radius: 16px;
  width: 100%;
  max-width: 1000px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  position: relative;
}

/* Header */
.modal-header {
  padding: 24px 32px;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f8fafc;
  border-radius: 16px 16px 0 0;
}

.modal-title {
  display: flex;
  align-items: center;
  gap: 12px;
}

.modal-title h2 {
  font-size: 24px;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
}

.modal-close {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: none;
  background: #f1f5f9;
  color: #64748b;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.modal-close:hover {
  background: #e2e8f0;
  color: #475569;
}

/* Body */
.modal-body {
  padding: 32px;
}

/* Profile Header */
.profile-header {
  display: flex;
  gap: 24px;
  align-items: center;
  margin-bottom: 32px;
  padding-bottom: 32px;
  border-bottom: 2px solid #f1f5f9;
}

.profile-avatar {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  font-weight: 600;
  color: white;
  flex-shrink: 0;
}

.profile-info {
  flex: 1;
}

.profile-info h3 {
  font-size: 28px;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 4px 0;
}

.profile-role {
  display: inline-block;
  background: #e0e7ff;
  color: #4338ca;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 12px;
}

.profile-meta {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
}

.profile-meta-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #64748b;
}

/* Info Grid */
.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin-bottom: 32px;
}

.info-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 20px;
}

.info-card h4 {
  font-size: 16px;
  font-weight: 600;
  color: #334155;
  margin: 0 0 16px 0;
  display: flex;
  align-items: center;
  gap: 8px;
}

.info-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.info-label {
  font-size: 14px;
  color: #64748b;
}

.info-value {
  font-size: 14px;
  font-weight: 500;
  color: #1e293b;
}

/* Projects Section */
.projects-section {
  margin-bottom: 32px;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #1e293b;
  margin: 0 0 16px 0;
  display: flex;
  align-items: center;
  gap: 8px;
}

.projects-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.projects-grid {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.project-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 20px;
  position: relative;
}

.project-card.mapped {
  border-left: 4px solid #10b981;
}

.project-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
}

.project-title h4 {
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
  margin: 0 0 8px 0;
}

.project-meta {
  display: flex;
  gap: 16px;
  font-size: 13px;
  color: #64748b;
}

.project-meta span {
  display: flex;
  align-items: center;
  gap: 4px;
}

.match-badge {
  padding: 6px 12px;
  background: #f1f5f9;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 4px;
}

.match-badge.high {
  background: #dcfce7;
  color: #166534;
}

.match-badge.medium {
  background: #fef3c7;
  color: #92400e;
}

.match-badge.low {
  background: #fee2e2;
  color: #991b1b;
}

.project-details {
  background: #f1f5f9;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 16px;
}

.reason {
  font-size: 13px;
  color: #475569;
  line-height: 1.5;
  margin-bottom: 12px;
}

.openings-info {
  display: flex;
  gap: 16px;
  font-size: 13px;
  color: #64748b;
}

.openings-info span {
  display: flex;
  align-items: center;
  gap: 4px;
}

.project-actions {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}

.status-indicator {
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 6px;
}

.status-indicator.success {
  background: #dcfce7;
  color: #166534;
  border: 1px solid #bbf7d0;
}

/* Modal Footer */
.modal-footer {
  padding: 24px 32px;
  border-top: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f8fafc;
  border-radius: 0 0 16px 16px;
}

.footer-actions {
  display: flex;
  gap: 12px;
}

/* Modal Actions */
.modal-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  padding-top: 24px;
  border-top: 1px solid var(--border);
  margin-top: 24px;
}

.modal-actions .btn-secondary,
.modal-actions .btn-primary,
.modal-actions .btn-danger {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  border-radius: 10px;
  font-weight: 500;
  transition: all 0.2s ease;
}

.modal-actions .btn-secondary:hover,
.modal-actions .btn-primary:hover,
.modal-actions .btn-danger:hover {
  transform: translateY(-1px);
}

/* Upload Buttons */
.upload-buttons {
  display: flex;
  gap: 8px;
}

.upload-buttons .btn-secondary {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  transition: all 0.2s ease;
}

.upload-buttons .btn-secondary:hover {
  background: #f3f4f6;
  transform: translateY(-1px);
}

/* Template Instructions */
.template-instructions {
  padding: 16px 0;
}

.template-instructions h3 {
  margin-bottom: 16px;
  color: #1e293b;
}

.template-instructions ol {
  margin-left: 20px;
}

.template-instructions ul {
  margin-left: 20px;
  margin-top: 8px;
}

.sample-data {
  margin-top: 24px;
  padding: 16px;
  background: #f8fafc;
  border-radius: 8px;
}

.sample-data h4 {
  margin-bottom: 8px;
  color: #1e293b;
}

.format-example {
  margin-top: 24px;
  padding: 16px;
  background: #f8fafc;
  border-radius: 8px;
}

/* Responsive */
@media (max-width: 768px) {
  .main-content {
    padding: 1rem;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }

  .content-grid {
    grid-template-columns: 1fr;
  }

  .section-header {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
  }

  .search-filter {
    flex-direction: column;
  }

  .trainees-grid {
    grid-template-columns: 1fr;
  }

  .trainee-actions {
    flex-direction: column;
  }

  .modal-content {
    width: 95%;
  }

  .header-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .info-grid {
    grid-template-columns: 1fr;
  }

  .upload-buttons {
    flex-direction: column;
    width: 100%;
  }
  
  .upload-buttons .btn-secondary {
    width: 100%;
    justify-content: center;
  }
  
  .modal-actions {
    flex-direction: column;
  }
  
  .modal-actions .btn-secondary,
  .modal-actions .btn-primary,
  .modal-actions .btn-danger {
    width: 100%;
    justify-content: center;
  }
}

@media (max-width: 640px) {
  .form-actions {
    flex-direction: column;
  }

  .action-buttons {
    flex-wrap: wrap;
  }

  .btn-action {
    min-height: 3rem;
  }

  .modal-actions {
    flex-direction: column;
  }

  .skills-input::after {
    display: none;
  }
  
  .skills-tags {
    justify-content: center;
  }
  
  .error-message,
  .success-message {
    flex-direction: column;
    text-align: center;
    gap: 12px;
  }

  .profile-meta {
    flex-direction: column;
    gap: 12px;
  }
}

/* Scrollbar Styling */
.modal-content::-webkit-scrollbar,
.table-container::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

.modal-content::-webkit-scrollbar-track,
.table-container::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 4px;
}

.modal-content::-webkit-scrollbar-thumb,
.table-container::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
}

.modal-content::-webkit-scrollbar-thumb:hover,
.table-container::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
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
            <h1>
              <LayoutDashboard size={28} />
              HR Dashboard
            </h1>
            <div className="header-subtitle">
              Welcome back, {userData?.name || 'HR Manager'} | Talent Management & Job Allocation
            </div>
          </div>
          <div className="header-actions">
            {loading && (
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px',
                color: '#3b82f6'
              }}>
                <div className="loading-spinner" style={{ 
                  width: '20px', 
                  height: '20px',
                  border: '2px solid #f3f3f3',
                  borderTop: '2px solid #3b82f6',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite'
                }}></div>
                <span>Processing...</span>
              </div>
            )}
          </div>
        </div>
        
        {renderContent()}
      </div>
      
      {renderHiddenFileInputs()}
      {renderExcelTemplateModal()}
      {renderWordTemplateModal()}
      {renderJobModal()}
      {renderTraineeModal()}
    </div>
  );
}

export default DashboardHR;