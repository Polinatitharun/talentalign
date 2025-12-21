import React, { useState, useEffect } from 'react';
import api from '../api/axios';

function AdminDashboard({ userData, onLogout, onBack }) {
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [showBulkUploadModal, setShowBulkUploadModal] = useState(false);
  const [showResetPasswordModal, setShowResetPasswordModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [resettingUser, setResettingUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [newUser, setNewUser] = useState({
    username: '',
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'trainee'
  });
  const [passwordReset, setPasswordReset] = useState({
    newPassword: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [passwordErrors, setPasswordErrors] = useState({});
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    inactiveUsers: 0,
    roles: [],
    recentActivity: []
  });

  const roles = [
    { value: 'trainee', label: 'Trainee', icon: '🎓', count: 0 },
    { value: 'ta', label: 'Team Lead', icon: '👨‍🏫', count: 0 },
    { value: 'manager', label: 'Manager', icon: '👔', count: 0 },
    { value: 'hr', label: 'HR Professional', icon: '👨‍💼', count: 0 },
    { value: 'admin', label: 'Admin', icon: '👑', count: 0 }
  ];

  // Fetch users on component mount
  useEffect(() => {
    fetchUsers();
    fetchStatistics();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await api.get('/users/');
      const usersWithFormattedData = response.data.map(user => ({
        ...user,
        name: `${user.first_name} ${user.last_name}`,
        status: user.is_active ? 'active' : 'inactive',
        joinDate: user.date_joined ? user.date_joined.split('T')[0] : 'N/A',
        lastPasswordChange: user.last_password_change ? user.last_password_change.split('T')[0] : 'N/A'
      }));
      setUsers(usersWithFormattedData);
    } catch (err) {
      console.error('Failed to fetch users:', err);
      alert('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const fetchStatistics = async () => {
    try {
      // Calculate stats from users
      const totalUsers = users.length;
      const activeUsers = users.filter(u => u.is_active).length;
      const inactiveUsers = users.filter(u => !u.is_active).length;
      
      // Calculate role distribution
      const roleStats = roles.map(role => ({
        ...role,
        count: users.filter(u => u.role === role.value).length
      }));

      // Mock recent activity (in real app, fetch from API)
      const recentActivity = [
        { id: 1, action: 'User Created', user: 'System', time: 'Today' },
        { id: 2, action: 'Password Reset', user: 'System', time: 'Today' },
        { id: 3, action: 'Bulk Upload', user: 'System', time: 'Today' },
      ];

      setStats({
        totalUsers,
        activeUsers,
        inactiveUsers,
        roles: roleStats,
        recentActivity
      });
    } catch (err) {
      console.error('Failed to fetch statistics:', err);
    }
  };

  // Update statistics when users change
  useEffect(() => {
    if (users.length > 0) {
      fetchStatistics();
    }
  }, [users]);

  // Password policy validation
  const validatePassword = (password) => {
    const errors = [];
    let strength = 0;

    if (password.length >= 8) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[a-z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^A-Za-z0-9]/.test(password)) strength += 1;

    if (password.length < 8) errors.push('At least 8 characters');
    if (!/[A-Z]/.test(password)) errors.push('At least one uppercase letter');
    if (!/[a-z]/.test(password)) errors.push('At least one lowercase letter');
    if (!/[0-9]/.test(password)) errors.push('At least one number');
    if (!/[^A-Za-z0-9]/.test(password)) errors.push('At least one special character');

    return { strength, errors };
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!newUser.username.trim()) newErrors.username = 'Username is required';
    if (!newUser.first_name.trim()) newErrors.first_name = 'First name is required';
    if (!newUser.last_name.trim()) newErrors.last_name = 'Last name is required';
    if (!newUser.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newUser.email)) newErrors.email = 'Invalid email format';
    
    if (!editingUser) {
      if (!newUser.password) {
        newErrors.password = 'Password is required';
      } else {
        const passwordValidation = validatePassword(newUser.password);
        if (passwordValidation.errors.length > 0) {
          newErrors.password = 'Password does not meet requirements';
        }
      }
      
      if (newUser.password !== newUser.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePasswordReset = () => {
    const newErrors = {};
    
    if (!passwordReset.newPassword) {
      newErrors.newPassword = 'Password is required';
    } else {
      const passwordValidation = validatePassword(passwordReset.newPassword);
      if (passwordValidation.errors.length > 0) {
        newErrors.newPassword = 'Password does not meet requirements';
      }
    }
    
    if (passwordReset.newPassword !== passwordReset.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setPasswordErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddUser = async () => {
    if (!validateForm()) return;
    
    try {
      if (editingUser) {
        // Update existing user (without password)
        await api.put(`/users/${editingUser.id}/edit/`, {
          first_name: newUser.first_name,
          last_name: newUser.last_name,
          email: newUser.email,
          role: newUser.role
        });
        alert('User updated successfully!');
      } else {
        // Add new user
        await api.post('/users/add/', {
          username: newUser.username,
          first_name: newUser.first_name,
          last_name: newUser.last_name,
          email: newUser.email,
          password: newUser.password,
          role: newUser.role
        });
        alert('User added successfully!');
      }
      
      fetchUsers(); // Refresh user list
      setShowAddUserModal(false);
      setNewUser({ username: '', first_name: '', last_name: '', email: '', password: '', confirmPassword: '', role: 'trainee' });
      setEditingUser(null);
      setPasswordStrength(0);
    } catch (err) {
      console.error('Failed to save user:', err);
      if (err.response?.data) {
        // Display backend validation errors
        const errorData = err.response.data;
        let errorMessage = 'Failed to save user: ';
        if (typeof errorData === 'object') {
          errorMessage += Object.values(errorData).flat().join(', ');
        } else {
          errorMessage += errorData;
        }
        alert(errorMessage);
      } else {
        alert('Failed to save user');
      }
    }
  };

  const handleResetPassword = async () => {
    if (!validatePasswordReset()) return;
    
    try {
      await api.post(`/users/${resettingUser.id}/reset-password/`, {
        password: passwordReset.newPassword,
      });
      
      alert('Password reset successfully! Old password will no longer work.');
      setShowResetPasswordModal(false);
      setPasswordReset({ newPassword: '', confirmPassword: '' });
      setResettingUser(null);
      setPasswordStrength(0);
      fetchUsers(); // Refresh to update last password change date
    } catch (err) {
      console.error('Failed to reset password:', err);
      if (err.response?.data) {
        const errorData = err.response.data;
        let errorMessage = 'Failed to reset password: ';
        if (typeof errorData === 'object') {
          errorMessage += Object.values(errorData).flat().join(', ');
        } else {
          errorMessage += errorData;
        }
        alert(errorMessage);
      } else {
        alert('Failed to reset password');
      }
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await api.delete(`/users/${userId}/delete/`);
        alert('User deleted successfully!');
        fetchUsers(); // Refresh user list
      } catch (err) {
        console.error('Failed to delete user:', err);
        alert('Failed to delete user');
      }
    }
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    const nameParts = user.name.split(' ');
    setNewUser({
      username: user.username || '',
      first_name: nameParts[0] || '',
      last_name: nameParts.slice(1).join(' ') || '',
      email: user.email,
      password: '',
      confirmPassword: '',
      role: user.role
    });
    setShowAddUserModal(true);
  };

  const handleResetPasswordClick = (user) => {
    setResettingUser(user);
    setPasswordReset({ newPassword: '', confirmPassword: '' });
    setShowResetPasswordModal(true);
  };

  const handleToggleStatus = async (userId) => {
    try {
      const user = users.find(u => u.id === userId);
      await api.patch(`/users/${userId}/toggle-status/`, {
        is_active: !user.is_active
      });
      alert(`User ${!user.is_active ? 'activated' : 'deactivated'} successfully!`);
      fetchUsers(); // Refresh user list
    } catch (err) {
      console.error('Failed to update user status:', err);
      alert('Failed to update user status');
    }
  };

  const handleFileChange = (e) => {
    const uploadedFile = e.target.files[0];
    if (uploadedFile) {
      setFile(uploadedFile);
      alert(`${uploadedFile.name} uploaded successfully`);
    }
  };

  const handleExcelUpload = async (endpoint) => {
    if (!file) {
      alert('Please select a file first');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
      setUploading(true);
      const response = await api.post(endpoint, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      alert(response.data.message || 'Operation successful!');
      fetchUsers(); // Refresh user list
      setFile(null);
      setShowBulkUploadModal(false);
    } catch (err) {
      console.error('Excel upload error:', err);
      if (err.response?.data) {
        const errorData = err.response.data;
        let errorMessage = 'Upload failed: ';
        if (typeof errorData === 'object') {
          errorMessage += Object.values(errorData).flat().join(', ');
        } else {
          errorMessage += errorData;
        }
        alert(errorMessage);
      } else {
        alert('Upload failed!');
      }
    } finally {
      setUploading(false);
    }
  };

  const filteredUsers = users.filter(user =>
    (user.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role?.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const renderUsersTab = () => (
    <div className="users-tab">
      <div className="section-header">
        <h2>User Management</h2>
        <div className="user-actions">
          <input
            type="text"
            placeholder="Search users..."
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="btn-secondary" onClick={() => setShowBulkUploadModal(true)}>
            📁 Excel Upload
          </button>
          <button className="btn-primary" onClick={() => {
            setEditingUser(null);
            setNewUser({ username: '', first_name: '', last_name: '', email: '', password: '', confirmPassword: '', role: 'trainee' });
            setShowAddUserModal(true);
          }}>
            + Add User
          </button>
        </div>
      </div>

      <div className="users-table-container">
        {loading ? (
          <div className="loading-spinner">Loading users...</div>
        ) : (
          <table className="users-table">
            <thead>
              <tr>
                <th>Username</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Join Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(user => (
                <tr key={user.id}>
                  <td>
                    <div className="user-info">
                      <div className="user-avatar">{user.username?.charAt(0) || user.name?.charAt(0)}</div>
                      <div>
                        <div className="user-name">{user.username}</div>
                        <div className="user-id">ID: {user.id}</div>
                      </div>
                    </div>
                  </td>
                  <td>{user.email}</td>
                  <td>
                    <span className={`role-badge role-${user.role}`}>
                      {roles.find(r => r.value === user.role)?.icon} {roles.find(r => r.value === user.role)?.label}
                    </span>
                  </td>
                  <td>
                    <span className={`status-badge status-${user.is_active ? 'active' : 'inactive'}`}>
                      {user.is_active ? '✅ Active' : '⛔ Inactive'}
                    </span>
                  </td>
                  <td>{user.joinDate}</td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="btn-edit"
                        onClick={() => handleEditUser(user)}
                      >
                        ✏️ Edit
                      </button>
                      <button 
                        className="btn-reset"
                        onClick={() => handleResetPasswordClick(user)}
                      >
                        🔑 Reset Password
                      </button>
                      <button 
                        className={`btn-status ${user.is_active ? 'btn-deactivate' : 'btn-activate'}`}
                        onClick={() => handleToggleStatus(user.id)}
                      >
                        {user.is_active ? '⛔ Deactivate' : '✅ Activate'}
                      </button>
                      <button 
                        className="btn-delete"
                        onClick={() => handleDeleteUser(user.id)}
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="users-summary">
        <div className="summary-card">
          <div className="summary-value">{filteredUsers.length}</div>
          <div className="summary-label">Users Found</div>
        </div>
        <div className="summary-card">
          <div className="summary-value">{users.filter(u => u.is_active).length}</div>
          <div className="summary-label">Active Users</div>
        </div>
        <div className="summary-card">
          <div className="summary-value">{users.filter(u => !u.is_active).length}</div>
          <div className="summary-label">Inactive Users</div>
        </div>
      </div>
    </div>
  );

  const renderStatisticsTab = () => (
    <div className="statistics-tab">
      <div className="section-header">
        <h2>System Statistics</h2>
      </div>

      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>Total Users</h3>
            <div className="stat-value">{stats.totalUsers}</div>
            <div className="stat-trend">+{Math.floor(stats.totalUsers / 10)} this month</div>
          </div>
        </div>

        <div className="stat-card success">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Active Users</h3>
            <div className="stat-value">{stats.activeUsers}</div>
            <div className="stat-trend">{stats.totalUsers > 0 ? ((stats.activeUsers / stats.totalUsers) * 100).toFixed(1) : 0}% active rate</div>
          </div>
        </div>

        <div className="stat-card warning">
          <div className="stat-icon">⏸️</div>
          <div className="stat-content">
            <h3>Inactive Users</h3>
            <div className="stat-value">{stats.inactiveUsers}</div>
            <div className="stat-trend">Requires attention</div>
          </div>
        </div>

        <div className="stat-card info">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>User Growth</h3>
            <div className="stat-value">{stats.totalUsers > 5 ? '+24%' : '+0%'}</div>
            <div className="stat-trend">↑ From last quarter</div>
          </div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>User Distribution by Role</h3>
          <div className="role-distribution">
            {stats.roles.map(role => (
              <div key={role.value} className="role-dist-item">
                <div className="role-info">
                  <span className="role-icon-small">{role.icon}</span>
                  <span className="role-name">{role.label}</span>
                </div>
                <div className="role-stats">
                  <div className="role-count">{role.count}</div>
                  <div className="role-percentage">
                    {stats.totalUsers > 0 ? ((role.count / stats.totalUsers) * 100).toFixed(1) : 0}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <h3>Recent Activity</h3>
          <div className="activity-feed">
            {stats.recentActivity.map(activity => (
              <div key={activity.id} className="activity-item">
                <div className="activity-icon">📝</div>
                <div className="activity-content">
                  <div className="activity-action">{activity.action}</div>
                  <div className="activity-details">
                    <span className="activity-user">{activity.user}</span>
                    <span className="activity-time">{activity.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="detailed-stats">
        <h3>Detailed User Statistics</h3>
        <div className="detailed-grid">
          <div className="detailed-card">
            <h4>Role Distribution</h4>
            <div className="distribution-chart">
              {stats.roles.map(role => (
                <div key={role.value} className="distribution-item">
                  <div className="dist-label">
                    <span className="dist-icon">{role.icon}</span>
                    <span>{role.label}</span>
                  </div>
                  <div className="dist-bar">
                    <div 
                      className="dist-fill"
                      style={{ width: `${stats.totalUsers > 0 ? (role.count / stats.totalUsers) * 100 : 0}%` }}
                    ></div>
                  </div>
                  <div className="dist-value">{role.count} users</div>
                </div>
              ))}
            </div>
          </div>

          <div className="detailed-card">
            <h4>User Status Overview</h4>
            <div className="status-overview">
              <div className="status-item">
                <div className="status-label active">Active Users</div>
                <div className="status-count">{stats.activeUsers}</div>
              </div>
              <div className="status-item">
                <div className="status-label inactive">Inactive Users</div>
                <div className="status-count">{stats.inactiveUsers}</div>
              </div>
              <div className="status-item">
                <div className="status-label total">Total Users</div>
                <div className="status-count">{stats.totalUsers}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAddUserModal = () => (
    <div className="modal-overlay" onClick={() => {
      setShowAddUserModal(false);
      setEditingUser(null);
      setNewUser({ username: '', first_name: '', last_name: '', email: '', password: '', confirmPassword: '', role: 'trainee' });
      setPasswordStrength(0);
    }}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{editingUser ? 'Edit User' : 'Add New User'}</h2>
          <button className="modal-close" onClick={() => {
            setShowAddUserModal(false);
            setEditingUser(null);
            setNewUser({ username: '', first_name: '', last_name: '', email: '', password: '', confirmPassword: '', role: 'trainee' });
            setPasswordStrength(0);
          }}>×</button>
        </div>
        
        <div className="modal-body">
          <div className="form-group">
            <label>Username *</label>
            <input
              type="text"
              value={newUser.username}
              onChange={(e) => setNewUser({...newUser, username: e.target.value})}
              placeholder="Enter username"
              className={errors.username ? 'error' : ''}
            />
            {errors.username && <span className="error-message">{errors.username}</span>}
          </div>

          <div className="form-group">
            <label>First Name *</label>
            <input
              type="text"
              value={newUser.first_name}
              onChange={(e) => setNewUser({...newUser, first_name: e.target.value})}
              placeholder="Enter first name"
              className={errors.first_name ? 'error' : ''}
            />
            {errors.first_name && <span className="error-message">{errors.first_name}</span>}
          </div>

          <div className="form-group">
            <label>Last Name *</label>
            <input
              type="text"
              value={newUser.last_name}
              onChange={(e) => setNewUser({...newUser, last_name: e.target.value})}
              placeholder="Enter last name"
              className={errors.last_name ? 'error' : ''}
            />
            {errors.last_name && <span className="error-message">{errors.last_name}</span>}
          </div>

          <div className="form-group">
            <label>Email Address *</label>
            <input
              type="email"
              value={newUser.email}
              onChange={(e) => setNewUser({...newUser, email: e.target.value})}
              placeholder="Enter email address"
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="error-message">{errors.email}</span>}
          </div>

          {!editingUser && (
            <>
              <div className="form-group">
                <label>Password *</label>
                <input
                  type="password"
                  value={newUser.password}
                  onChange={(e) => {
                    setNewUser({...newUser, password: e.target.value});
                    const validation = validatePassword(e.target.value);
                    setPasswordStrength(validation.strength);
                  }}
                  placeholder="Enter password"
                  className={errors.password ? 'error' : ''}
                />
                {errors.password && <span className="error-message">{errors.password}</span>}
                
                {newUser.password && (
                  <div className="password-requirements">
                    <div className="password-strength">
                      <div className="strength-label">Password Strength:</div>
                      <div className="strength-meter">
                        <div 
                          className={`strength-bar ${passwordStrength >= 1 ? 'active' : ''}`}
                          style={{width: '20%'}}
                        ></div>
                        <div 
                          className={`strength-bar ${passwordStrength >= 2 ? 'active' : ''}`}
                          style={{width: '20%'}}
                        ></div>
                        <div 
                          className={`strength-bar ${passwordStrength >= 3 ? 'active' : ''}`}
                          style={{width: '20%'}}
                        ></div>
                        <div 
                          className={`strength-bar ${passwordStrength >= 4 ? 'active' : ''}`}
                          style={{width: '20%'}}
                        ></div>
                        <div 
                          className={`strength-bar ${passwordStrength >= 5 ? 'active' : ''}`}
                          style={{width: '20%'}}
                        ></div>
                      </div>
                    </div>
                    <div className="requirements-list">
                      <div className={`requirement ${newUser.password.length >= 8 ? 'met' : ''}`}>
                        {newUser.password.length >= 8 ? '✓' : '○'} At least 8 characters
                      </div>
                      <div className={`requirement ${/[A-Z]/.test(newUser.password) ? 'met' : ''}`}>
                        {/[A-Z]/.test(newUser.password) ? '✓' : '○'} At least one uppercase letter
                      </div>
                      <div className={`requirement ${/[a-z]/.test(newUser.password) ? 'met' : ''}`}>
                        {/[a-z]/.test(newUser.password) ? '✓' : '○'} At least one lowercase letter
                      </div>
                      <div className={`requirement ${/[0-9]/.test(newUser.password) ? 'met' : ''}`}>
                        {/[0-9]/.test(newUser.password) ? '✓' : '○'} At least one number
                      </div>
                      <div className={`requirement ${/[^A-Za-z0-9]/.test(newUser.password) ? 'met' : ''}`}>
                        {/[^A-Za-z0-9]/.test(newUser.password) ? '✓' : '○'} At least one special character
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="form-group">
                <label>Confirm Password *</label>
                <input
                  type="password"
                  value={newUser.confirmPassword}
                  onChange={(e) => setNewUser({...newUser, confirmPassword: e.target.value})}
                  placeholder="Confirm password"
                  className={errors.confirmPassword ? 'error' : ''}
                />
                {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
              </div>
            </>
          )}

          <div className="form-group">
            <label>Role *</label>
            <select
              value={newUser.role}
              onChange={(e) => setNewUser({...newUser, role: e.target.value})}
            >
              {roles.map(role => (
                <option key={role.value} value={role.value}>
                  {role.icon} {role.label}
                </option>
              ))}
            </select>
          </div>

          {editingUser && (
            <div className="info-box">
              <p>ℹ️ To reset password for this user, use the "Reset Password" button in the user table.</p>
            </div>
          )}
        </div>
        
        <div className="modal-actions">
          <button className="btn-primary" onClick={handleAddUser}>
            {editingUser ? 'Update User' : 'Add User'}
          </button>
          <button className="btn-secondary" onClick={() => {
            setShowAddUserModal(false);
            setEditingUser(null);
            setNewUser({ username: '', first_name: '', last_name: '', email: '', password: '', confirmPassword: '', role: 'trainee' });
            setPasswordStrength(0);
          }}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );

  const renderResetPasswordModal = () => (
    <div className="modal-overlay" onClick={() => {
      setShowResetPasswordModal(false);
      setResettingUser(null);
      setPasswordReset({ newPassword: '', confirmPassword: '' });
      setPasswordStrength(0);
    }}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Reset Password for {resettingUser?.username || resettingUser?.name}</h2>
          <button className="modal-close" onClick={() => {
            setShowResetPasswordModal(false);
            setResettingUser(null);
            setPasswordReset({ newPassword: '', confirmPassword: '' });
            setPasswordStrength(0);
          }}>×</button>
        </div>
        
        <div className="modal-body">
          <div className="warning-box">
            <p>⚠️ <strong>Important:</strong> After resetting the password, the old password will no longer work.</p>
            <p>The user will need to use this new password to login.</p>
          </div>

          <div className="form-group">
            <label>New Password *</label>
            <input
              type="password"
              value={passwordReset.newPassword}
              onChange={(e) => {
                setPasswordReset({...passwordReset, newPassword: e.target.value});
                const validation = validatePassword(e.target.value);
                setPasswordStrength(validation.strength);
              }}
              placeholder="Enter new password"
              className={passwordErrors.newPassword ? 'error' : ''}
            />
            {passwordErrors.newPassword && <span className="error-message">{passwordErrors.newPassword}</span>}
            
            {passwordReset.newPassword && (
              <div className="password-requirements">
                <div className="password-strength">
                  <div className="strength-label">Password Strength:</div>
                  <div className="strength-meter">
                    <div 
                      className={`strength-bar ${passwordStrength >= 1 ? 'active' : ''}`}
                      style={{width: '20%'}}
                    ></div>
                    <div 
                      className={`strength-bar ${passwordStrength >= 2 ? 'active' : ''}`}
                      style={{width: '20%'}}
                    ></div>
                    <div 
                      className={`strength-bar ${passwordStrength >= 3 ? 'active' : ''}`}
                      style={{width: '20%'}}
                    ></div>
                    <div 
                      className={`strength-bar ${passwordStrength >= 4 ? 'active' : ''}`}
                      style={{width: '20%'}}
                    ></div>
                    <div 
                      className={`strength-bar ${passwordStrength >= 5 ? 'active' : ''}`}
                      style={{width: '20%'}}
                    ></div>
                  </div>
                </div>
                <div className="requirements-list">
                  <div className={`requirement ${passwordReset.newPassword.length >= 8 ? 'met' : ''}`}>
                    {passwordReset.newPassword.length >= 8 ? '✓' : '○'} At least 8 characters
                  </div>
                  <div className={`requirement ${/[A-Z]/.test(passwordReset.newPassword) ? 'met' : ''}`}>
                    {/[A-Z]/.test(passwordReset.newPassword) ? '✓' : '○'} At least one uppercase letter
                  </div>
                  <div className={`requirement ${/[a-z]/.test(passwordReset.newPassword) ? 'met' : ''}`}>
                    {/[a-z]/.test(passwordReset.newPassword) ? '✓' : '○'} At least one lowercase letter
                  </div>
                  <div className={`requirement ${/[0-9]/.test(passwordReset.newPassword) ? 'met' : ''}`}>
                    {/[0-9]/.test(passwordReset.newPassword) ? '✓' : '○'} At least one number
                  </div>
                  <div className={`requirement ${/[^A-Za-z0-9]/.test(passwordReset.newPassword) ? 'met' : ''}`}>
                    {/[^A-Za-z0-9]/.test(passwordReset.newPassword) ? '✓' : '○'} At least one special character
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="form-group">
            <label>Confirm New Password *</label>
            <input
              type="password"
              value={passwordReset.confirmPassword}
              onChange={(e) => setPasswordReset({...passwordReset, confirmPassword: e.target.value})}
              placeholder="Confirm new password"
              className={passwordErrors.confirmPassword ? 'error' : ''}
            />
            {passwordErrors.confirmPassword && <span className="error-message">{passwordErrors.confirmPassword}</span>}
          </div>
        </div>
        
        <div className="modal-actions">
          <button className="btn-primary" onClick={handleResetPassword}>
            Reset Password
          </button>
          <button className="btn-secondary" onClick={() => {
            setShowResetPasswordModal(false);
            setResettingUser(null);
            setPasswordReset({ newPassword: '', confirmPassword: '' });
            setPasswordStrength(0);
          }}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );

  const renderBulkUploadModal = () => (
    <div className="modal-overlay" onClick={() => setShowBulkUploadModal(false)}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Excel Bulk Operations</h2>
          <button className="modal-close" onClick={() => setShowBulkUploadModal(false)}>×</button>
        </div>
        
        <div className="modal-body">
          <div className="upload-instructions">
            <h4>📋 Instructions:</h4>
            <ul>
              <li>Upload an Excel file (.xlsx, .xls) or CSV file</li>
              <li>File should contain columns: username, first_name, last_name, email, role</li>
              <li>For "Add Users", also include password column</li>
              <li>For other operations, only username column is required</li>
              <li>Roles must be one of: trainee, teamlead, manager, hr, admin</li>
            </ul>
          </div>

          <div className="file-upload-area">
            <input
              type="file"
              id="file-upload"
              accept=".xlsx,.xls,.csv"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
            <label htmlFor="file-upload" className="file-upload-label">
              {file ? `📄 ${file.name}` : '📁 Click to upload Excel/CSV file'}
            </label>
            
            {file && (
              <div className="file-info">
                <p>Selected file: {file.name}</p>
                <p>Size: {(file.size / 1024).toFixed(2)} KB</p>
              </div>
            )}
          </div>

          <div className="excel-upload-grid">
            {[
              { endpoint: "/users/upload-excel/", label: "Upload & Add Users", btnClass: "super-btn-success", description: "Add new users from Excel file" },
              { endpoint: "/users/bulk-delete-upload/", label: "Upload & Delete Users", btnClass: "super-btn-danger", description: "Delete users listed in Excel file" },
              { endpoint: "/users/bulk-activate-upload/", label: "Upload & Activate Users", btnClass: "btn-primary", description: "Activate users listed in Excel file" },
              { endpoint: "/users/bulk-deactivate-upload/", label: "Upload & Deactivate Users", btnClass: "btn-warning", description: "Deactivate users listed in Excel file" },
            ].map((item, idx) => (
              <div key={idx} className="excel-upload-card">
                <div className="excel-card-content">
                  <h4>{item.label}</h4>
                  <p>{item.description}</p>
                  <button
                    onClick={() => handleExcelUpload(item.endpoint)}
                    className={`btn ${item.btnClass}`}
                    disabled={!file || uploading}
                  >
                    {uploading ? 'Uploading...' : item.label}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="modal-actions">
          <button className="btn-secondary" onClick={() => setShowBulkUploadModal(false)}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );

  const sidebarItems = [
    { id: 'users', label: 'User Management', icon: '👥' },
    { id: 'statistics', label: 'Statistics', icon: '📊' },
  ];

  return (
    <div className="dashboard">
      <style>{`
        .dashboard {
          display: flex;
          min-height: 100vh;
          background: #f5f7fa;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        
        .sidebar {
          width: 250px;
          background: #1f2937;
          color: white;
          padding: 30px 0;
        }
        
        .sidebar-header {
          padding: 0 25px 30px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .sidebar-header h2 {
          font-size: 24px;
          font-weight: 600;
          margin-bottom: 10px;
        }
        
        .sidebar-header p {
          color: #9ca3af;
          font-size: 14px;
        }
        
        .sidebar-nav {
          padding: 20px 0;
        }
        
        .nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 15px 25px;
          color: #d1d5db;
          text-decoration: none;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .nav-item:hover {
          background: rgba(255, 255, 255, 0.1);
          color: white;
        }
        
        .nav-item.active {
          background: rgba(59, 130, 246, 0.2);
          color: white;
          border-left: 4px solid #3b82f6;
        }
        
        .nav-icon {
          font-size: 18px;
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
        
        .header-actions {
          display: flex;
          gap: 12px;
        }
        
        .btn-primary, .btn-secondary, .btn-danger, .super-btn-success, .super-btn-danger, .btn-warning {
          padding: 10px 20px;
          border-radius: 8px;
          font-weight: 500;
          cursor: pointer;
          border: none;
          transition: all 0.3s ease;
        }
        
        .btn-primary {
          background: #3b82f6;
          color: white;
        }
        
        .btn-primary:hover {
          background: #2563eb;
        }
        
        .btn-secondary {
          background: white;
          color: #374151;
          border: 1px solid #d1d5db;
        }
        
        .btn-secondary:hover {
          background: #f9fafb;
        }
        
        .btn-danger {
          background: #ef4444;
          color: white;
        }
        
        .btn-danger:hover {
          background: #dc2626;
        }
        
        .btn-warning {
          background: #f59e0b;
          color: white;
        }
        
        .btn-warning:hover {
          background: #d97706;
        }
        
        .super-btn-success {
          background: #10b981;
          color: white;
        }
        
        .super-btn-success:hover {
          background: #059669;
        }
        
        .super-btn-danger {
          background: #ef4444;
          color: white;
        }
        
        .super-btn-danger:hover {
          background: #dc2626;
        }
        
        .btn-primary:disabled, .btn-secondary:disabled, .super-btn-success:disabled, .super-btn-danger:disabled, .btn-warning:disabled {
          opacity: 0.5;
          cursor: not-allowed;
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
        
        .user-actions {
          display: flex;
          gap: 12px;
          align-items: center;
        }
        
        .search-input {
          padding: 10px 16px;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          min-width: 250px;
          font-size: 14px;
          transition: all 0.3s ease;
        }
        
        .search-input:focus {
          outline: none;
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }
        
        .users-table-container {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          min-height: 300px;
          position: relative;
        }
        
        .loading-spinner {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 200px;
          color: #6b7280;
          font-size: 16px;
        }
        
        .users-table {
          width: 100%;
          border-collapse: collapse;
        }
        
        .users-table th {
          padding: 16px;
          text-align: left;
          background: #f9fafb;
          color: #374151;
          font-weight: 600;
          border-bottom: 1px solid #e5e7eb;
        }
        
        .users-table td {
          padding: 16px;
          border-bottom: 1px solid #e5e7eb;
        }
        
        .users-table tbody tr:hover {
          background: #f9fafb;
        }
        
        .user-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .user-avatar {
          width: 40px;
          height: 40px;
          background: #3b82f6;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
        }
        
        .user-name {
          font-weight: 600;
          color: #111827;
        }
        
        .user-id {
          font-size: 12px;
          color: #6b7280;
        }
        
        .role-badge {
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 500;
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }
        
        .role-trainee { background: #dbeafe; color: #1e40af; }
        .role-teamlead { background: #fef3c7; color: #92400e; }
        .role-manager { background: #d1fae5; color: #065f46; }
        .role-hr { background: #ede9fe; color: #5b21b6; }
        .role-admin { background: #fce7f3; color: #9d174d; }
        
        .status-badge {
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 500;
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }
        
        .status-active { background: #d1fae5; color: #065f46; }
        .status-inactive { background: #fee2e2; color: #991b1b; }
        
        .action-buttons {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        
        .btn-edit, .btn-delete, .btn-status, .btn-reset {
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          border: none;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }
        
        .btn-edit {
          background: #dbeafe;
          color: #1e40af;
        }
        
        .btn-edit:hover {
          background: #bfdbfe;
        }
        
        .btn-reset {
          background: #fef3c7;
          color: #92400e;
        }
        
        .btn-reset:hover {
          background: #fde68a;
        }
        
        .btn-delete {
          background: #fee2e2;
          color: #991b1b;
        }
        
        .btn-delete:hover {
          background: #fecaca;
        }
        
        .btn-status {
          background: #fef3c7;
          color: #92400e;
        }
        
        .btn-status:hover {
          background: #fde68a;
        }
        
        .btn-activate { background: #d1fae5; color: #065f46; }
        .btn-activate:hover { background: #a7f3d0; }
        .btn-deactivate { background: #fee2e2; color: #991b1b; }
        .btn-deactivate:hover { background: #fecaca; }
        
        .users-summary {
          display: flex;
          gap: 20px;
          margin-top: 30px;
        }
        
        .summary-card {
          flex: 1;
          background: white;
          padding: 20px;
          border-radius: 12px;
          text-align: center;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease;
        }
        
        .summary-card:hover {
          transform: translateY(-2px);
        }
        
        .summary-value {
          font-size: 32px;
          font-weight: 700;
          color: #111827;
          margin-bottom: 8px;
        }
        
        .summary-label {
          color: #6b7280;
          font-size: 14px;
        }
        
        /* Statistics Tab */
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
          display: flex;
          align-items: center;
          gap: 20px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease;
        }
        
        .stat-card:hover {
          transform: translateY(-2px);
        }
        
        .stat-card.primary { border-left: 4px solid #3b82f6; }
        .stat-card.success { border-left: 4px solid #10b981; }
        .stat-card.warning { border-left: 4px solid #f59e0b; }
        .stat-card.info { border-left: 4px solid #8b5cf6; }
        
        .stat-icon {
          font-size: 32px;
          width: 60px;
          height: 60px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .stat-card.primary .stat-icon { background: #dbeafe; color: #1e40af; }
        .stat-card.success .stat-icon { background: #d1fae5; color: #065f46; }
        .stat-card.warning .stat-icon { background: #fef3c7; color: #92400e; }
        .stat-card.info .stat-icon { background: #ede9fe; color: #5b21b6; }
        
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
        }
        
        .charts-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          margin-bottom: 30px;
        }
        
        @media (max-width: 1024px) {
          .charts-grid {
            grid-template-columns: 1fr;
          }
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
        
        .role-distribution {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        
        .role-dist-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 0;
          border-bottom: 1px solid #e5e7eb;
        }
        
        .role-dist-item:last-child {
          border-bottom: none;
        }
        
        .role-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .role-icon-small {
          font-size: 20px;
        }
        
        .role-name {
          font-weight: 500;
          color: #374151;
        }
        
        .role-stats {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        
        .role-count {
          font-weight: 600;
          color: #111827;
        }
        
        .role-percentage {
          color: #6b7280;
          font-size: 14px;
        }
        
        .activity-feed {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        
        .activity-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 12px;
          background: #f9fafb;
          border-radius: 8px;
        }
        
        .activity-icon {
          font-size: 20px;
        }
        
        .activity-content {
          flex: 1;
        }
        
        .activity-action {
          font-weight: 500;
          color: #111827;
          margin-bottom: 4px;
        }
        
        .activity-details {
          display: flex;
          gap: 12px;
          font-size: 12px;
          color: #6b7280;
        }
        
        .detailed-stats {
          background: white;
          padding: 24px;
          border-radius: 12px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .detailed-stats h3 {
          font-size: 18px;
          color: #111827;
          margin-bottom: 20px;
          font-weight: 600;
        }
        
        .detailed-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
        }
        
        @media (max-width: 768px) {
          .detailed-grid {
            grid-template-columns: 1fr;
          }
        }
        
        .detailed-card {
          padding: 20px;
          background: #f9fafb;
          border-radius: 8px;
        }
        
        .detailed-card h4 {
          font-size: 16px;
          color: #111827;
          margin-bottom: 16px;
          font-weight: 600;
        }
        
        .distribution-chart {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .distribution-item {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .dist-label {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          min-width: 120px;
        }
        
        .dist-bar {
          flex: 2;
          height: 8px;
          background: #e5e7eb;
          border-radius: 4px;
          overflow: hidden;
        }
        
        .dist-fill {
          height: 100%;
          background: #3b82f6;
          border-radius: 4px;
          transition: width 0.5s ease;
        }
        
        .dist-value {
          width: 80px;
          text-align: right;
          font-size: 12px;
          color: #6b7280;
        }
        
        .status-overview {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .status-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px;
          background: white;
          border-radius: 8px;
        }
        
        .status-label {
          font-weight: 500;
        }
        
        .status-label.active { color: #065f46; }
        .status-label.inactive { color: #991b1b; }
        .status-label.total { color: #1e40af; }
        
        .status-count {
          font-weight: 600;
          font-size: 18px;
        }
        
        /* Modals */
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
          animation: fadeIn 0.3s ease;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        .modal-content {
          background: white;
          border-radius: 16px;
          width: 90%;
          max-width: 800px;
          max-height: 90vh;
          overflow-y: auto;
          animation: slideUp 0.3s ease;
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .modal-header {
          padding: 24px;
          border-bottom: 1px solid #e5e7eb;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: sticky;
          top: 0;
          background: white;
          z-index: 1;
        }
        
        .modal-header h2 {
          font-size: 24px;
          color: #111827;
          font-weight: 600;
          margin: 0;
        }
        
        .modal-close {
          background: none;
          border: none;
          font-size: 28px;
          color: #6b7280;
          cursor: pointer;
          line-height: 1;
          padding: 0;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          transition: all 0.3s ease;
        }
        
        .modal-close:hover {
          background: #f3f4f6;
          color: #111827;
        }
        
        .modal-body {
          padding: 24px;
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
        
        .form-group input, .form-group select {
          width: 100%;
          padding: 12px;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          font-size: 14px;
          transition: all 0.3s ease;
        }
        
        .form-group input:focus, .form-group select:focus {
          outline: none;
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }
        
        .form-group input.error {
          border-color: #ef4444;
        }
        
        .form-group input.error:focus {
          box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
        }
        
        .error-message {
          color: #ef4444;
          font-size: 12px;
          margin-top: 4px;
          display: block;
        }
        
        .modal-actions {
          padding: 24px;
          border-top: 1px solid #e5e7eb;
          display: flex;
          gap: 12px;
          justify-content: flex-end;
        }
        
        /* Password Requirements */
        .password-requirements {
          margin-top: 10px;
          padding: 10px;
          background: #f9fafb;
          border-radius: 6px;
        }
        
        .password-strength {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
        }
        
        .strength-label {
          font-size: 12px;
          color: #6b7280;
          white-space: nowrap;
        }
        
        .strength-meter {
          flex: 1;
          display: flex;
          gap: 2px;
          height: 4px;
          background: #e5e7eb;
          border-radius: 2px;
          overflow: hidden;
        }
        
        .strength-bar {
          height: 100%;
          background: #e5e7eb;
          transition: all 0.3s ease;
        }
        
        .strength-bar.active {
          background: #10b981;
        }
        
        .requirements-list {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        
        .requirement {
          font-size: 11px;
          color: #6b7280;
          display: flex;
          align-items: center;
          gap: 4px;
        }
        
        .requirement.met {
          color: #10b981;
        }
        
        .info-box {
          background: #e0f2fe;
          padding: 12px;
          border-radius: 6px;
          margin-top: 16px;
          font-size: 13px;
          color: #0369a1;
          line-height: 1.4;
        }
        
        .warning-box {
          background: #fef3c7;
          padding: 12px;
          border-radius: 6px;
          margin-bottom: 16px;
          font-size: 13px;
          color: #92400e;
          line-height: 1.4;
        }
        
        /* Bulk Upload Modal - Excel Grid */
        .upload-instructions {
          background: #f9fafb;
          padding: 16px;
          border-radius: 8px;
          margin-bottom: 20px;
        }
        
        .upload-instructions h4 {
          margin-bottom: 10px;
          color: #111827;
          font-size: 16px;
        }
        
        .upload-instructions ul {
          padding-left: 20px;
          color: #6b7280;
          font-size: 14px;
          margin: 0;
        }
        
        .upload-instructions li {
          margin-bottom: 6px;
          line-height: 1.4;
        }
        
        .upload-instructions li:last-child {
          margin-bottom: 0;
        }
        
        .file-upload-area {
          margin-bottom: 30px;
          text-align: center;
        }
        
        .file-upload-label {
          display: block;
          padding: 40px;
          border: 2px dashed #d1d5db;
          border-radius: 8px;
          text-align: center;
          cursor: pointer;
          color: #6b7280;
          transition: all 0.3s ease;
          font-size: 16px;
        }
        
        .file-upload-label:hover {
          border-color: #3b82f6;
          background: #f0f9ff;
        }
        
        .file-info {
          margin-top: 12px;
          color: #6b7280;
          font-size: 14px;
          text-align: center;
          padding: 10px;
          background: #f9fafb;
          border-radius: 8px;
        }
        
        .excel-upload-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-top: 20px;
        }
        
        @media (max-width: 768px) {
          .excel-upload-grid {
            grid-template-columns: 1fr;
          }
        }
        
        .excel-upload-card {
          background: #f9fafb;
          border-radius: 12px;
          padding: 20px;
          transition: all 0.3s ease;
          border: 1px solid #e5e7eb;
        }
        
        .excel-upload-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        
        .excel-card-content {
          text-align: center;
        }
        
        .excel-card-content h4 {
          font-size: 16px;
          color: #111827;
          margin-bottom: 10px;
          font-weight: 600;
        }
        
        .excel-card-content p {
          color: #6b7280;
          font-size: 13px;
          margin-bottom: 15px;
          line-height: 1.4;
        }
        
        /* Responsive */
        @media (max-width: 1024px) {
          .charts-grid, .detailed-grid, .excel-upload-grid {
            grid-template-columns: 1fr;
          }
          
          .users-summary {
            flex-direction: column;
          }
        }
        
        @media (max-width: 768px) {
          .dashboard {
            flex-direction: column;
          }
          
          .sidebar {
            width: 100%;
            padding: 20px;
          }
          
          .main-content {
            padding: 20px;
          }
          
          .section-header {
            flex-direction: column;
            gap: 16px;
            align-items: stretch;
          }
          
          .user-actions {
            flex-direction: column;
          }
          
          .search-input {
            min-width: auto;
            width: 100%;
          }
          
          .action-buttons {
            flex-direction: column;
          }
          
          .modal-content {
            width: 95%;
            margin: 10px;
          }
        }
        
        @media (max-width: 480px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
          
          .users-table {
            font-size: 12px;
          }
          
          .users-table th, .users-table td {
            padding: 8px;
          }
          
          .action-buttons button {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>

      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>Admin Panel</h2>
          <p>System Administration</p>
        </div>
        
        <div className="sidebar-nav">
          {sidebarItems.map(item => (
            <div
              key={item.id}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Main Content */}
      <div className="main-content">
        <div className="dashboard-header">
          <div className="header-title">
            <h1>Admin Dashboard</h1>
            <div className="header-subtitle">
              Welcome, {userData?.first_name} {userData?.last_name} | System Administration & User Management
            </div>
          </div>
          <div className="header-actions">
            <button className="btn-danger" onClick={onLogout}>
              Logout
            </button>
          </div>
        </div>
        
        {activeTab === 'users' && renderUsersTab()}
        {activeTab === 'statistics' && renderStatisticsTab()}
      </div>

      {/* Modals */}
      {showAddUserModal && renderAddUserModal()}
      {showResetPasswordModal && renderResetPasswordModal()}
      {showBulkUploadModal && renderBulkUploadModal()}
    </div>
  );
}

export default AdminDashboard;