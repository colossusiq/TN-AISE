import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, BookOpen, CheckSquare, FileText, Compass, 
  Brain, MessageSquare, Award, Cpu, FileSpreadsheet, FileQuestion, 
  ClipboardList, AlertTriangle, Menu, X, GraduationCap 
} from 'lucide-react';

export default function Sidebar({ user, isOpen, toggleSidebar }) {
  const isStudent = user?.role === 'student';

  const studentLinks = [
    { type: 'header', label: 'Core Dashboard' },
    { to: '/dashboard', label: 'Academic Dashboard', icon: LayoutDashboard },
    
    { type: 'header', label: 'Quick Access' },
    { to: '/subjects', label: 'My Subjects', icon: BookOpen },
    { to: '/homework', label: 'Homework Tracker', icon: CheckSquare },
    { to: '/practice-tests', label: 'Practice Tests', icon: FileText },
    { to: '/career-guidance', label: 'Career Guidance', icon: Compass },

    { type: 'header', label: 'AI Learning Tools' },
    { to: '/ai-tutor', label: 'AI Tutor Hub', icon: Brain },
    { to: '/smart-learning', label: 'Smart Learning Path', icon: Cpu },
    { to: '/quiz-assessment', label: 'Quiz & Assessment', icon: FileQuestion },
    { to: '/communication-coach', label: 'Communication Coach', icon: MessageSquare },
    { to: '/digital-portfolio', label: 'Digital Portfolio', icon: Award },
    { to: '/skill-development', label: 'Skill Development', icon: Cpu }
  ];

  const teacherLinks = [
    { type: 'header', label: 'Class Analytics' },
    { to: '/dashboard', label: 'Class Overview', icon: LayoutDashboard },
    { to: '/attendance', label: 'Class Attendance', icon: ClipboardList },
    { to: '/homework-completion', label: 'Homework Completion', icon: CheckSquare },
    { to: '/learning-gap', label: 'Learning Gap Analysis', icon: Brain },
    { to: '/student-risk-alerts', label: 'Student Risk Alerts', icon: AlertTriangle },
    
    { type: 'header', label: 'AI Creator Tools' },
    { to: '/ai-lesson-planner', label: 'AI Lesson Planner', icon: FileSpreadsheet },
    { to: '/ai-question-generator', label: 'AI Question Gen', icon: FileQuestion },
    { to: '/ai-worksheet-generator', label: 'AI Worksheet Gen', icon: ClipboardList },
    { to: '/ai-evaluation', label: 'AI Evaluation Portal', icon: Award }
  ];

  const links = isStudent ? studentLinks : teacherLinks;

  const sidebarClass = `
    glass sidebar-container
    fixed top-0 bottom-0 left-0 z-40
    w-[280px] p-6 flex flex-col
    border-r border-[var(--border-color)]
    transition-transform duration-300 ease-in-out
    ${isOpen ? 'translate-x-0' : '-translate-x-full'}
    md:translate-x-0 md:static md:h-screen
  `;

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div 
          onClick={toggleSidebar}
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm md:hidden"
        />
      )}

      <aside className={sidebarClass} style={{
        width: '280px',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        position: isOpen ? 'fixed' : 'absolute',
        zIndex: 50,
        left: 0,
        top: 0,
        bottom: 0,
        backgroundColor: 'var(--bg-secondary)',
        borderRight: '1px solid var(--border-color)',
        padding: '24px',
        transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
        transition: 'transform 0.3s ease-in-out',
        // On desktop (min-width: 768px), override absolute/fixed positioning
      }}>
        {/* Sidebar Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '28px',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}>
            <div style={{
              backgroundColor: 'rgba(99, 102, 241, 0.15)',
              padding: '8px',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid rgba(99, 102, 241, 0.3)'
            }}>
              <GraduationCap size={24} color="var(--accent-primary)" />
            </div>
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', fontFamily: 'var(--font-display)' }}>
                Edu<span color="var(--accent-primary)" style={{ color: 'var(--accent-primary)' }}>Vision</span>
              </h2>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase', tracking: '0.05em' }}>
                {user?.role === 'student' ? 'Student Workspace' : 'Teacher Portal'}
              </span>
            </div>
          </div>
          <button 
            onClick={toggleSidebar} 
            className="md-hide"
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-primary)',
              display: 'none' // will be customized in CSS for responsive
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation List */}
        <nav style={{
          flex: 1,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
          paddingRight: '4px'
        }}>
          {links.map((link, idx) => {
            if (link.type === 'header') {
              return (
                <div key={idx} style={{
                  fontSize: '0.72rem',
                  fontWeight: '700',
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginTop: '16px',
                  marginBottom: '6px',
                  paddingLeft: '12px'
                }}>
                  {link.label}
                </div>
              );
            }

            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => {
                  if (window.innerWidth < 768) {
                    toggleSidebar();
                  }
                }}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  fontSize: '0.92rem',
                  fontWeight: '500',
                  textDecoration: 'none',
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                  backgroundColor: isActive ? 'rgba(99, 102, 241, 0.12)' : 'transparent',
                  border: isActive ? '1px solid rgba(99, 102, 241, 0.2)' : '1px solid transparent',
                  transition: 'var(--transition-smooth)',
                })}
                className="nav-link"
              >
                <Icon size={18} />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>

      {/* CSS overrides for sidebar layout logic in screen resolutions */}
      <style>{`
        @media (min-width: 768px) {
          aside {
            position: relative !important;
            transform: none !important;
            height: 100vh !important;
          }
          .md-hide {
            display: none !important;
          }
        }
        @media (max-width: 767px) {
          .md-hide {
            display: block !important;
          }
        }
        .nav-link:hover {
          background-color: rgba(255, 255, 255, 0.03);
          color: var(--text-primary) !important;
          border-color: rgba(255, 255, 255, 0.05);
        }
      `}</style>
    </>
  );
}
