import React from 'react';
import Navbar from './Navbar';

function Sidebar({ items, activeTab, onTabChange, userData, onLogout }) {
  return (
    <div className="sidebar-layout">
      <style>{`
        .sidebar-layout {
          display: flex;
          min-height: 100vh;
        }
        
        .sidebar {
          width: 250px;
          background: white;
          border-right: 1px solid #e5e7eb;
          display: flex;
          flex-direction: column;
          box-shadow: 1px 0 3px rgba(0, 0, 0, 0.1);
        }
        
        .sidebar-header {
          padding: 30px 20px;
          border-bottom: 1px solid #e5e7eb;
        }
        
        .user-profile {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 20px;
        }
        
        .profile-avatar {
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 20px;
          font-weight: 600;
        }
        
        .profile-info h3 {
          font-size: 16px;
          color: #111827;
          margin-bottom: 4px;
          font-weight: 600;
        }
        
        .profile-info p {
          font-size: 12px;
          color: #6b7280;
        }
        
        .sidebar-nav {
          flex: 1;
          padding: 20px 0;
          overflow-y: auto;
        }
        
        .nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 20px;
          color: #6b7280;
          cursor: pointer;
          transition: all 0.3s ease;
          border-left: 4px solid transparent;
        }
        
        .nav-item:hover {
          background: #f9fafb;
          color: #374151;
        }
        
        .nav-item.active {
          background: #f3f4f6;
          color: #111827;
          border-left-color: #667eea;
          font-weight: 600;
        }
        
        .nav-icon {
          font-size: 18px;
          width: 24px;
        }
        
        .nav-label {
          font-size: 14px;
        }
        
        .sidebar-footer {
          padding: 20px;
          border-top: 1px solid #e5e7eb;
        }
        
        .logout-btn {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          padding: 12px;
          background: #fef2f2;
          color: #ef4444;
          border: none;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .logout-btn:hover {
          background: #fee2e2;
        }
        
        .main-content-wrapper {
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        
        @media (max-width: 768px) {
          .sidebar {
            width: 70px;
          }
          
          .sidebar-header {
            padding: 20px 10px;
          }
          
          .user-profile {
            justify-content: center;
          }
          
          .profile-info {
            display: none;
          }
          
          .nav-label {
            display: none;
          }
          
          .nav-item {
            justify-content: center;
            padding: 14px 10px;
          }
          
          .sidebar-footer {
            padding: 10px;
          }
          
          .logout-btn span {
            display: none;
          }
        }
      `}</style>
      
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="user-profile">
            <div className="profile-avatar">
              {userData?.name?.charAt(0) || 'U'}
            </div>
            <div className="profile-info">
              <h3>{userData?.name || 'User'}</h3>
              <p>{userData?.role?.toUpperCase() || 'USER'}</p>
            </div>
          </div>
        </div>
        
        <div className="sidebar-nav">
          {items.map(item => (
            <div
              key={item.id}
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => onTabChange(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </div>
          ))}
        </div>
        
        <div className="sidebar-footer">
          <button className="logout-btn" onClick={onLogout}>
            <span>🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </div>
      
      {/* <div className="main-content-wrapper">
        <Navbar userData={userData} onLogout={onLogout} />
      </div> */}
    </div>
  );
}

export default Sidebar;