import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  GraduationCap, 
  ArrowRight, 
  Sparkles, 
  BookOpen, 
  Users, 
  BrainCircuit, 
  Activity,
  FileSpreadsheet,
  Award
} from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <BrainCircuit size={24} className="text-glow-indigo" color="var(--accent-primary)" />,
      title: "AI Lesson Planner",
      description: "Craft comprehensive, curriculum-aligned lesson plans in seconds. Tailor teaching strategies to different student cohorts."
    },
    {
      icon: <Activity size={24} className="text-glow-teal" color="var(--accent-secondary)" />,
      title: "Learning Gap Analysis & Alerts",
      description: "Identify concept retention gaps and receive automated alerts for students requiring immediate pedagogical support."
    },
    {
      icon: <FileSpreadsheet size={24} className="text-glow-indigo" color="var(--accent-primary)" />,
      title: "Worksheet & Quiz Generator",
      description: "Instantly create dynamic worksheets and quiz assessments. Automatically grade student answers using LLMs."
    },
    {
      icon: <Users size={24} className="text-glow-teal" color="var(--accent-secondary)" />,
      title: "Unified Portal Accounts",
      description: "Separate interactive dashboards for students, teachers, and admins with EMIS, Aadhaar, and Mobile SMS integrations."
    }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'radial-gradient(circle at 15% 15%, rgba(99, 102, 241, 0.12) 0%, transparent 50%), radial-gradient(circle at 85% 85%, rgba(20, 184, 166, 0.08) 0%, transparent 50%), var(--bg-primary)',
      color: 'var(--text-primary)',
      fontFamily: 'var(--font-body)',
      display: 'flex',
      flexDirection: 'column',
      overflowX: 'hidden'
    }}>
      {/* Top Navbar */}
      <header className="glass" style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        padding: '16px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid var(--border-color)',
        backdropFilter: 'blur(20px)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            backgroundColor: 'rgba(99, 102, 241, 0.15)',
            padding: '8px',
            borderRadius: '12px',
            border: '1px solid rgba(99, 102, 241, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <GraduationCap size={24} color="var(--accent-primary)" />
          </div>
          <span style={{ 
            fontSize: '1.4rem', 
            fontWeight: '800', 
            fontFamily: 'var(--font-display)', 
            letterSpacing: '-0.02em' 
          }}>
            EduVision
          </span>
        </div>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <a href="#features" style={{ 
            color: 'var(--text-secondary)', 
            textDecoration: 'none', 
            fontSize: '0.9rem',
            fontWeight: '500',
            transition: 'var(--transition-smooth)'
          }} onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'}
             onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}>
            Features
          </a>
          <a href="#statistics" style={{ 
            color: 'var(--text-secondary)', 
            textDecoration: 'none', 
            fontSize: '0.9rem',
            fontWeight: '500',
            transition: 'var(--transition-smooth)'
          }} onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'}
             onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}>
            Stats
          </a>
          <button 
            onClick={() => navigate('/login')}
            className="btn btn-secondary"
            style={{ fontSize: '0.85rem', padding: '8px 16px', borderRadius: '10px' }}
          >
            Sign In
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section style={{
        padding: '100px 40px 80px 40px',
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1.2fr 1fr',
        gap: '40px',
        alignItems: 'center'
      }}>
        <div className="animate-slide-in-left" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ display: 'inline-flex', alignSelf: 'flex-start' }}>
            <span className="badge badge-primary" style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <Sparkles size={12} />
              AI-Powered School Ecosystem
            </span>
          </div>

          <h1 style={{
            fontSize: '3.5rem',
            lineHeight: '1.15',
            fontWeight: '800',
            fontFamily: 'var(--font-display)',
          }}>
            Shape the Future of <span className="gradient-text">Learning</span> & Teaching
          </h1>

          <p style={{
            fontSize: '1.15rem',
            lineHeight: '1.6',
            color: 'var(--text-secondary)',
            maxWidth: '540px'
          }}>
            EduVision is a state-of-the-art educational suite that assists teachers with automated worksheet generation, quiz grading, gap analysis, and provides students with immersive self-assessments.
          </p>

          <div style={{ display: 'flex', gap: '16px', marginTop: '8px' }}>
            <button
              onClick={() => navigate('/login')}
              className="btn btn-primary"
              style={{
                padding: '14px 28px',
                fontSize: '1rem',
                fontWeight: '600',
                borderRadius: '12px',
                display: 'flex',
                gap: '8px'
              }}
            >
              Enter Portal
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() => navigate('/signup')}
              className="btn btn-secondary"
              style={{
                padding: '14px 28px',
                fontSize: '1rem',
                fontWeight: '600',
                borderRadius: '12px'
              }}
            >
              Sign Up
            </button>
          </div>
        </div>

        {/* Hero Visual Mockup */}
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'relative' }}>
          {/* Glass Card 1: Teacher Insight */}
          <div className="glass-interactive" style={{
            padding: '24px',
            borderRadius: 'var(--radius-md)',
            borderLeft: '4px solid var(--accent-primary)',
            maxWidth: '420px',
            alignSelf: 'flex-start'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
              <div style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)', padding: '6px', borderRadius: '8px' }}>
                <Award size={18} color="var(--accent-primary)" />
              </div>
              <span style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-primary)' }}>Teacher AI Assistant</span>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
              "Lesson Plan for Grade 8 Mathematics on Algebraic Expressions successfully generated. 5 interactive worksheets prepared."
            </p>
          </div>

          {/* Glass Card 2: Student Progress */}
          <div className="glass-interactive" style={{
            padding: '24px',
            borderRadius: 'var(--radius-md)',
            borderLeft: '4px solid var(--accent-secondary)',
            maxWidth: '420px',
            alignSelf: 'flex-end',
            marginTop: '-10px',
            boxShadow: 'var(--shadow-teal)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
              <div style={{ backgroundColor: 'rgba(20, 184, 166, 0.1)', padding: '6px', borderRadius: '8px' }}>
                <BookOpen size={18} color="var(--accent-secondary)" />
              </div>
              <span style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-primary)' }}>Student Assessment</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Algebra quiz score:</span>
              <span className="badge badge-success" style={{ fontSize: '0.75rem' }}>92% Pass</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" style={{
        padding: '80px 40px',
        backgroundColor: 'rgba(255, 255, 255, 0.01)',
        borderTop: '1px solid var(--border-color)',
        borderBottom: '1px solid var(--border-color)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 style={{ fontSize: '2.2rem', marginBottom: '12px', fontWeight: '800' }}>
              Intelligent Educational Platform
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontSize: '1rem' }}>
              Modernizing educational tools with integrated modules crafted specifically for school learning, planning, and predictive student risk alerts.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '24px'
          }}>
            {features.map((feature, idx) => (
              <div key={idx} className="glass-interactive" style={{
                padding: '30px',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px'
              }}>
                <div style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1px solid var(--border-color)'
                }}>
                  {feature.icon}
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '700' }}>
                  {feature.title}
                </h3>
                <p style={{ 
                  fontSize: '0.88rem', 
                  color: 'var(--text-secondary)', 
                  lineHeight: '1.5',
                  flexGrow: 1
                }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="statistics" style={{
        padding: '80px 40px',
        maxWidth: '1200px',
        margin: '0 auto',
        width: '100%'
      }}>
        <div className="glass" style={{
          padding: '50px',
          borderRadius: 'var(--radius-lg)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '30px',
          textAlign: 'center'
        }}>
          <div>
            <h3 style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--accent-primary)', marginBottom: '8px' }} className="text-glow-indigo">
              100%
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontWeight: '600', fontSize: '0.9rem' }}>EMIS & Aadhaar Aligned</p>
          </div>
          <div>
            <h3 style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--accent-secondary)', marginBottom: '8px' }} className="text-glow-teal">
              10x
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontWeight: '600', fontSize: '0.9rem' }}>Faster Worksheet Prep</p>
          </div>
          <div>
            <h3 style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--accent-primary)', marginBottom: '8px' }} className="text-glow-indigo">
              95%
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontWeight: '600', fontSize: '0.9rem' }}>Accuracy in Gap Analysis</p>
          </div>
          <div>
            <h3 style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--accent-emerald)', marginBottom: '8px' }}>
              Real-Time
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontWeight: '600', fontSize: '0.9rem' }}>Student Retention Alerts</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        marginTop: 'auto',
        borderTop: '1px solid var(--border-color)',
        padding: '30px 40px',
        textAlign: 'center',
        color: 'var(--text-muted)',
        fontSize: '0.85rem'
      }}>
        <p>&copy; {new Date().getFullYear()} EduVision Educational AI Platform. All rights reserved.</p>
      </footer>
    </div>
  );
}
