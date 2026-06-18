import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  Calendar, 
  CheckSquare, 
  FileSpreadsheet, 
  Brain, 
  TrendingUp, 
  ArrowUpRight, 
  Award, 
  AlertTriangle 
} from 'lucide-react';

export default function TeacherDashboard({ user }) {
  const navigate = useNavigate();
  
  // Class details
  const className = user?.class || '10-A';
  const schoolName = user?.school || "St. Xavier's Secondary School";
  const studentsCount = user?.studentsCount || 42;

  // Stats
  const attPct = 92.5;
  const currPct = 78;
  const homework = { completed: 35, pending: 5, overdue: 2 };
  const weeklyAverages = [74, 78, 77, 82, 80, 85]; // Mock weekly test averages

  const radius = 50;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  
  const attOffset = circumference - (attPct / 100) * circumference;
  const currOffset = circumference - (currPct / 100) * circumference;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }} className="animate-fade-in">
      
      {/* Top Banner Profile Summary */}
      <div className="glass" style={{
        padding: '24px',
        borderRadius: 'var(--radius-md)',
        background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(20, 184, 166, 0.05) 100%)',
        border: '1px solid rgba(99, 102, 241, 0.2)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '800', fontFamily: 'var(--font-display)', marginBottom: '6px' }}>
            Welcome back, {user?.name || 'Mrs. Sonia Sen'}! 🎓
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Managing Class <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>Grade {className}</span> at {schoolName}.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '16px' }}>
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            padding: '10px 16px',
            borderRadius: '10px',
            border: '1px solid var(--border-color)',
            textAlign: 'center'
          }}>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block', textTransform: 'uppercase' }}>Active Students</span>
            <span style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--accent-secondary)' }}>{studentsCount} enrolled</span>
          </div>
        </div>
      </div>

      {/* Main KPI Stats Grid */}
      <div className="dashboard-grid">
        
        {/* Stat 1: Class Attendance Meter */}
        <div 
          onClick={() => navigate('/attendance')}
          className="glass glass-interactive" 
          style={{ padding: '24px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '20px', cursor: 'pointer' }}
        >
          <div style={{ position: 'relative', width: '120px', height: '120px' }}>
            <svg style={{ transform: 'rotate(-90deg)', width: '120px', height: '120px' }}>
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="transparent"
                stroke="rgba(255, 255, 255, 0.03)"
                strokeWidth={strokeWidth}
              />
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="transparent"
                stroke="var(--accent-secondary)"
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={attOffset}
                strokeLinecap="round"
                style={{ transition: 'stroke-dashoffset 0.8s ease-in-out' }}
              />
            </svg>
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center'
            }}>
              <span style={{ fontSize: '1.25rem', fontWeight: '800' }}>{attPct}%</span>
              <span style={{ display: 'block', fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Present</span>
            </div>
          </div>
          <div>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>Class Attendance</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
              Average daily attendance of class grade {className}.
            </p>
            <span className="badge badge-success">On Track</span>
          </div>
        </div>

        {/* Stat 2: Curriculum Progress */}
        <div 
          onClick={() => navigate('/learning-gap')}
          className="glass glass-interactive" 
          style={{ padding: '24px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '20px', cursor: 'pointer' }}
        >
          <div style={{ position: 'relative', width: '120px', height: '120px' }}>
            <svg style={{ transform: 'rotate(-90deg)', width: '120px', height: '120px' }}>
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="transparent"
                stroke="rgba(255, 255, 255, 0.03)"
                strokeWidth={strokeWidth}
              />
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="transparent"
                stroke="var(--accent-primary)"
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={currOffset}
                strokeLinecap="round"
                style={{ transition: 'stroke-dashoffset 0.8s ease-in-out' }}
              />
            </svg>
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center'
            }}>
              <span style={{ fontSize: '1.25rem', fontWeight: '800' }}>{currPct}%</span>
              <span style={{ display: 'block', fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Covered</span>
            </div>
          </div>
          <div>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>Syllabus Coverage</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
              Completed learning paths for Term 1.
            </p>
            <span className="badge badge-primary">Steady progress</span>
          </div>
        </div>

        {/* Stat 3: Homework Backlog */}
        <div 
          onClick={() => navigate('/homework-completion')}
          className="glass glass-interactive" 
          style={{ padding: '24px', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', justifyContent: 'center', cursor: 'pointer' }}
        >
          <h3 style={{ fontSize: '1.1rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckSquare size={18} color="var(--accent-coral)" />
            Homework Status
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
            <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', padding: '10px', borderRadius: '8px', border: '1px solid rgba(16, 185, 129, 0.2)', textAlign: 'center' }}>
              <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--accent-emerald)', display: 'block' }}>{homework.completed}</span>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Done</span>
            </div>
            <div style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)', padding: '10px', borderRadius: '8px', border: '1px solid rgba(245, 158, 11, 0.2)', textAlign: 'center' }}>
              <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--accent-amber)', display: 'block' }}>{homework.pending}</span>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Pending</span>
            </div>
            <div style={{ backgroundColor: 'rgba(244, 63, 94, 0.1)', padding: '10px', borderRadius: '8px', border: '1px solid rgba(244, 63, 94, 0.2)', textAlign: 'center' }}>
              <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--accent-coral)', display: 'block' }}>{homework.overdue}</span>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Overdue</span>
            </div>
          </div>
        </div>

      </div>

      {/* Row 2: Performance Trend & Quick AI Tools */}
      <div className="dashboard-row-2">
        
        {/* Class Average Line Chart */}
        <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-md)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <h3 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrendingUp size={20} color="var(--accent-secondary)" />
              Class Average Test Scores
            </h3>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Term 1 History</span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
            Weekly average student test index.
          </p>

          <div style={{ height: '140px', position: 'relative', width: '100%' }}>
            <svg viewBox="0 0 100 50" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
              <line x1="0" y1="10" x2="100" y2="10" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
              <line x1="0" y1="25" x2="100" y2="25" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
              <line x1="0" y1="40" x2="100" y2="40" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
              
              <path
                d={`M 0,${50 - (weeklyAverages[0] - 50) * 0.8} 
                    L 20,${50 - (weeklyAverages[1] - 50) * 0.8} 
                    L 40,${50 - (weeklyAverages[2] - 50) * 0.8} 
                    L 60,${50 - (weeklyAverages[3] - 50) * 0.8} 
                    L 80,${50 - (weeklyAverages[4] - 50) * 0.8} 
                    L 100,${50 - (weeklyAverages[5] - 50) * 0.8}`}
                fill="none"
                stroke="var(--accent-primary)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-glow-indigo"
              />

              {weeklyAverages.map((score, idx) => {
                const x = idx * 20;
                const y = 50 - (score - 50) * 0.8;
                return (
                  <g key={idx}>
                    <circle
                      cx={x}
                      cy={y}
                      r="3"
                      fill="var(--bg-secondary)"
                      stroke="var(--accent-secondary)"
                      strokeWidth="1.5"
                    />
                    <text
                      x={x}
                      y={y - 5}
                      fill="var(--text-primary)"
                      fontSize="3.5"
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      {score}%
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '8px' }}>
            <span>Wk 1</span>
            <span>Wk 2</span>
            <span>Wk 3</span>
            <span>Wk 4</span>
            <span>Wk 5</span>
            <span>Wk 6</span>
          </div>
        </div>

        {/* AI Creator Quick Actions */}
        <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Brain size={20} color="var(--accent-primary)" />
            AI Creator Toolbox
          </h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Quickly trigger automated classroom preparation tools.
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flexGrow: 1, justifyContent: 'center' }}>
            <button 
              onClick={() => navigate('/ai-lesson-planner')}
              className="btn btn-secondary" 
              style={{ justifyContent: 'space-between', padding: '12px 16px', display: 'flex', width: '100%', fontSize: '0.85rem' }}
            >
              <span>Launch AI Lesson Planner</span>
              <ArrowUpRight size={16} />
            </button>
            <button 
              onClick={() => navigate('/ai-question-generator')}
              className="btn btn-secondary" 
              style={{ justifyContent: 'space-between', padding: '12px 16px', display: 'flex', width: '100%', fontSize: '0.85rem' }}
            >
              <span>Generate Exam Papers</span>
              <ArrowUpRight size={16} />
            </button>
            <button 
              onClick={() => navigate('/ai-worksheet-generator')}
              className="btn btn-secondary" 
              style={{ justifyContent: 'space-between', padding: '12px 16px', display: 'flex', width: '100%', fontSize: '0.85rem' }}
            >
              <span>Generate Worksheets</span>
              <ArrowUpRight size={16} />
            </button>
            <button 
              onClick={() => navigate('/ai-evaluation')}
              className="btn btn-secondary" 
              style={{ justifyContent: 'space-between', padding: '12px 16px', display: 'flex', width: '100%', fontSize: '0.85rem' }}
            >
              <span>Open Evaluation Portal</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
