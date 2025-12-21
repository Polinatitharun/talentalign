import React, { useState } from 'react';
import api from '../api/axios';
import {jwtDecode} from 'jwt-decode';
function Login({ onLogin, onBack }) {
  const [credentials, setCredentials] = useState({
    email: '',
    password: '',
    // role: 'trainee'
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const roles = [
    { id: 'trainee', label: 'Trainee', icon: '🎓' },
    { id: 'ta', label: 'Team Lead', icon: '👨‍🏫' },
    { id: 'manager', label: 'Manager', icon: '👔' },
    { id: 'hr', label: 'HR Professional', icon: '👨‍💼' }
  ];

  // const handleSubmit = async(e) => {
  //   e.preventDefault();
  //   setIsLoading(true);
  //   try{
  //   const response=await api.post('/login/',{username:credentials.email,password:credentials.password});
  //   const dceodeddata=jwtDecode(response.data.access);
  //   console.log("Decoded JWT data:",dceodeddata);
  //   console.log("Login response:",response);
  //   }
  //   catch(error){
  //     console.log("Login error:",error);
  //   }
  //   // Simulate API call
  //   setTimeout(() => {
  //     const mockUserData = {
  //       id: 1,
  //       name: credentials.role === 'hr' ? 'Sarah Johnson' : 
  //              credentials.role === 'manager' ? 'Michael Chen' :
  //              credentials.role === 'teamlead' ? 'David Wilson' : 'Alex Taylor',
  //       email: credentials.email || 'user@example.com',
  //       role: credentials.role,
  //       department: credentials.role === 'hr' ? 'Human Resources' : 
  //                  credentials.role === 'manager' ? 'Operations' :
  //                  credentials.role === 'teamlead' ? 'Technology' : 'Engineering'
  //     };
      
  //     onLogin(credentials.role, mockUserData);
  //     setIsLoading(false);
  //   }, 800);
  // };


  // components/Login.js
// Update the handleSubmit function
const handleSubmit = async(e) => {
  e.preventDefault();
  setIsLoading(true);
  try {
    const response = await api.post('/login/', {
      username: credentials.email,
      password: credentials.password
    });
    
    const decodedData = jwtDecode(response.data.access);
    console.log("Decoded JWT data:", decodedData);
    
    // Get role from JWT token
    const role = decodedData.role;
    
    const userData = {
      id: decodedData.user_id || 7,
      name: decodedData.username || credentials.email.split('@')[0],
      email: credentials.email,
      role: role,
      token: response.data.access,
      refreshToken: response.data.refresh,
      exp: decodedData.exp,
      iat: decodedData.iat
    };
    
    // Store tokens
    localStorage.setItem('access', response.data.access);
    localStorage.setItem('refresh', response.data.refresh);
    localStorage.setItem('userData', JSON.stringify(userData));
    // Call onLogin with the role
    onLogin(role, userData);
    setIsLoading(false);
    
    // No need to redirect here - App.js will handle it automatically
    
  } catch(error) {
    console.log("Login error:", error);
    alert(error.response?.data?.detail || 'Login failed. Please check your credentials.');
    setIsLoading(false);
  }
};
  return (
    <div className="login-page">
      <style>{`
        .login-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        
        .login-container {
          background: white;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
          width: 100%;
          max-width: 450px;
          padding: 40px 30px;
        }
        
        .login-header {
          text-align: center;
          margin-bottom: 30px;
        }
        
        .login-title {
          font-size: 32px;
          color: #333;
          margin-bottom: 10px;
          font-weight: 600;
        }
        
        .login-subtitle {
          color: #666;
          font-size: 15px;
        }
        
        .login-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .form-group {
          display: flex;
          flex-direction: column;
        }
        
        .form-label {
          margin-bottom: 8px;
          font-weight: 500;
          color: #374151;
          font-size: 14px;
        }
        
        .form-input {
          padding: 14px 16px;
          border: 2px solid #e5e7eb;
          border-radius: 10px;
          font-size: 15px;
          transition: all 0.2s;
        }
        
        .form-input:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }
        
        .password-wrapper {
          position: relative;
        }
        
        .password-toggle {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: #666;
          cursor: pointer;
          padding: 4px;
          font-size: 18px;
        }
        
        .role-options {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          margin-top: 10px;
        }
        
        .role-option {
          padding: 16px;
          border: 2px solid #e5e7eb;
          border-radius: 10px;
          background: white;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }
        
        .role-option:hover {
          border-color: #c7d2fe;
          transform: translateY(-2px);
        }
        
        .role-option.selected {
          border-color: #667eea;
          background: #f5f7ff;
        }
        
        .role-icon {
          font-size: 28px;
          margin-bottom: 10px;
        }
        
        .role-label {
          font-size: 14px;
          font-weight: 600;
          color: #374151;
        }
        
        .login-button {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 16px;
          border: none;
          border-radius: 10px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          margin-top: 10px;
        }
        
        .login-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
        }
        
        .login-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }
        
        .back-button {
          width: 100%;
          background: transparent;
          color: #666;
          border: 2px solid #e5e7eb;
          padding: 14px;
          border-radius: 10px;
          font-size: 15px;
          cursor: pointer;
          transition: all 0.2s;
          margin-top: 16px;
        }
        
        .back-button:hover {
          background: #f9fafb;
        }
        
        .demo-section {
          margin-top: 25px;
          padding-top: 25px;
          border-top: 1px solid #e5e7eb;
          text-align: center;
        }
        
        .demo-title {
          font-size: 14px;
          color: #666;
          margin-bottom: 12px;
          font-weight: 500;
        }
        
        .demo-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: center;
        }
        
        .demo-button {
          padding: 10px 14px;
          background: #f3f4f6;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          font-size: 13px;
          color: #4b5563;
          cursor: pointer;
          transition: all 0.2s;
        }
        
        .demo-button:hover {
          background: #e5e7eb;
        }
        
        .loading-spinner {
          display: inline-block;
          width: 18px;
          height: 18px;
          border: 3px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          border-top-color: white;
          animation: spin 1s linear infinite;
          margin-right: 8px;
        }
        
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        
        @media (max-width: 480px) {
          .login-container {
            padding: 30px 20px;
          }
          
          .login-title {
            font-size: 28px;
          }
          
          .role-options {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .demo-buttons {
            flex-direction: column;
          }
          
          .demo-button {
            width: 100%;
          }
        }
      `}</style>

      <div className="login-container">
        <div className="login-header">
          <h1 className="login-title">Sign In</h1>
          <p className="login-subtitle">Enter your credentials to continue</p>
        </div>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="text"
              name="email"
              value={credentials.email}
              onChange={(e) => setCredentials({...credentials, email: e.target.value})}
              className="form-input"
              placeholder="you@example.com"
              disabled={isLoading}
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Password</label>
            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={credentials.password}
                onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                className="form-input"
                placeholder="••••••••"
                style={{ width: '100%' }}
                disabled={isLoading}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex="-1"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>
          
          {/* <div className="form-group">
            <label className="form-label">Select Your Role</label>
            <div className="role-options">
              {roles.map((role) => (
                <div
                  key={role.id}
                  className={`role-option ${credentials.role === role.id ? 'selected' : ''}`}
                  onClick={() => !isLoading && setCredentials({...credentials, role: role.id})}
                >
                  <div className="role-icon">{role.icon}</div>
                  <div className="role-label">{role.label}</div>
                </div>
              ))}
            </div>
          </div> */}
          
          <button 
            type="submit" 
            className="login-button"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="loading-spinner"></span>
                Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </button>
          
          <button 
            type="button" 
            className="back-button" 
            onClick={onBack}
            disabled={isLoading}
          >
            ← Back to Home
          </button>
        </form>
        
        <div className="demo-section">
          <div className="demo-title">Quick Demo Login</div>
          <div className="demo-buttons">
            <button 
              className="demo-button"
              onClick={() => {
                setCredentials({
                  email: 'demo@example.com',
                  password: 'password123',
                  role: 'trainee'
                });
                setTimeout(() => handleSubmit({ preventDefault: () => {} }), 100);
              }}
              disabled={isLoading}
            >
              🎓 Trainee Demo
            </button>
            <button 
              className="demo-button"
              onClick={() => {
                setCredentials({
                  email: 'demo@example.com',
                  password: 'password123',
                  role: 'teamlead'
                });
                setTimeout(() => handleSubmit({ preventDefault: () => {} }), 100);
              }}
              disabled={isLoading}
            >
              👨‍🏫 Team Lead Demo
            </button>
            <button 
              className="demo-button"
              onClick={() => {
                setCredentials({
                  email: 'demo@example.com',
                  password: 'password123',
                  role: 'manager'
                });
                setTimeout(() => handleSubmit({ preventDefault: () => {} }), 100);
              }}
              disabled={isLoading}
            >
              👔 Manager Demo
            </button>
            <button 
              className="demo-button"
              onClick={() => {
                setCredentials({
                  email: 'demo@example.com',
                  password: 'password123',
                  role: 'hr'
                });
                setTimeout(() => handleSubmit({ preventDefault: () => {} }), 100);
              }}
              disabled={isLoading}
            >
              👨‍💼 HR Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;