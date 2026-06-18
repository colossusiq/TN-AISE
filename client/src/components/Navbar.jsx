import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, LogOut, User, Bell } from 'lucide-react';

export default function Navbar({ user, logout, toggleSidebar }) {
  const location = useLocation();
  const navigate = useNavigate();

  // Map route paths to page titles
  const getPageTitle = (path) => {
    switch (path) {
      case '/dashboard':
        return user?.role === 'student' ? 'Academic Summary' : 'Class Overview';
      case '/subjects':
        return 'My Subjects & Progress';
      case '/homework':
        return 'Homework & Tasks';
      case '/practice-tests':
        return 'Practice Tests & Exams';
      case '/career-guidance':
        return 'Career Hub & Roadmap';
      case '/ai-tutor':
        return 'AI Intelligent Tutor';
      case '/smart-learning':
        return 'Smart Learning Path';
      case '/quiz-assessment':
        return 'Quiz & Evaluation';
      case '/communication-coach':
        return 'Communication Coach';
      case '/digital-portfolio':
        return 'Digital Portfolio & ID';
      case '/skill-development':
        return 'Skill Development Center';
      case '/student-risk-alerts':
        return 'Student Risk Warnings';
      case '/ai-lesson-planner':
        return 'AI Lesson Planner';
      case '/ai-question-generator':
        return 'AI Question Paper Generator';
      case '/ai-worksheet-generator':
        return 'AI Worksheet Generator';
      case '/ai-evaluation':
        return 'AI Answer Evaluation';
      default:
        return 'EduVision Portal';
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header style={{
      height: '70px',
      borderBottom: '1px solid var(--border-color)',
      backgroundColor: 'var(--bg-secondary)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      position: 'sticky',
      top: 0,
      zIndex: 30,
    }}>
      {/* Left section: Toggle and Page Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button 
          onClick={toggleSidebar}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--text-primary)',
            cursor: 'pointer',
            padding: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          className="menu-toggle-btn"
        >
          <Menu size={22} />
        </button>
        <h1 style={{
          fontSize: '1.25rem',
          fontWeight: '600',
          fontFamily: 'var(--font-display)',
          margin: 0
        }}>
          {getPageTitle(location.pathname)}
        </h1>
      </div>

      {/* Right section: User info & logout */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        
        {/* Notifications Mock Icon */}
        <button style={{
          background: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid var(--border-color)',
          borderRadius: '50%',
          width: '36px',
          height: '36px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: 'var(--text-secondary)'
        }}>
          <Bell size={18} />
        </button>

        {/* User Card */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          borderLeft: '1px solid var(--border-color)',
          paddingLeft: '20px'
        }} className="user-nav-card">
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: user?.role === 'student' ? 'rgba(20, 184, 166, 0.15)' : 'rgba(245, 158, 11, 0.15)',
            border: user?.role === 'student' ? '1px solid rgba(20, 184, 166, 0.3)' : '1px solid rgba(245, 158, 11, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: user?.role === 'student' ? 'var(--accent-secondary)' : 'var(--accent-amber)'
          }}>
            <User size={18} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }} className="user-details-hide">
            <span style={{ fontSize: '0.85rem', fontWeight: '600' }}>{user?.name || 'User'}</span>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', textTransform: 'capitalize' }}>
              {user?.role} {user?.grade && `• Grade ${user.grade}`}
            </span>
          </div>
        </div>

        {/* Logout Button */}
        <button 
          onClick={handleLogout}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 12px',
            fontSize: '0.82rem',
            fontWeight: '500',
            backgroundColor: 'rgba(244, 63, 94, 0.1)',
            border: '1px solid rgba(244, 63, 94, 0.2)',
            borderRadius: '8px',
            color: 'var(--accent-coral)',
            cursor: 'pointer',
            fontFamily: 'var(--font-display)',
            transition: 'var(--transition-smooth)'
          }}
          className="logout-btn"
        >
          <LogOut size={14} />
          <span className="logout-text-hide">Log Out</span>
        </button>
      </div>

      <style>{`
        .menu-toggle-btn {
          display: none !important;
        }
        @media (max-width: 767px) {
          .menu-toggle-btn {
            display: flex !important;
          }
          .user-details-hide {
            display: none !important;
          }
          .logout-text-hide {
            display: none !important;
          }
          .user-nav-card {
            border: none !important;
            padding-left: 0 !important;
          }
        }
        .logout-btn:hover {
          background-color: var(--accent-coral) !important;
          color: white !important;
          box-shadow: 0 4px 12px rgba(244, 63, 94, 0.3);
        }
      `}</style>
    </header>
  );
}
