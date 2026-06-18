import React from 'react';
import { 
  Award, Calendar, CheckSquare, BookOpen, 
  TrendingUp, Compass, ArrowUpRight, Clock 
} from 'lucide-react';

export default function StudentDashboard({ user }) {
  const progress = user?.subjectProgress || [];
  const weeklyScores = user?.weeklyScores || [80, 85, 83, 90, 88, 92];
  const summary = user?.academicSummary || { cgpa: '8.5', rank: '5th', completedCredits: '20/24' };
  const homework = user?.homeworkStatus || { pending: 3, completed: 10, overdue: 0 };
  
  // Calculate attendance circle parameters
  const attPct = user?.attendance || 90.0;
  const radius = 50;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (attPct / 100) * circumference;

  // Calculate exam readiness circle parameters
  const readyPct = user?.examReadiness || 85;
  const readyOffset = circumference - (readyPct / 100) * circumference;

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
            Welcome back, {user?.name}! 👋
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            You are enrolled in <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>Grade {user?.grade || '10-A'}</span>. Your overall performance is trending upwards.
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
            <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block', textTransform: 'uppercase' }}>Rank</span>
            <span style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--accent-amber)' }}>{summary.rank}</span>
          </div>
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            padding: '10px 16px',
            borderRadius: '10px',
            border: '1px solid var(--border-color)',
            textAlign: 'center'
          }}>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block', textTransform: 'uppercase' }}>CGPA</span>
            <span style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--accent-secondary)' }}>{summary.cgpa} / 10</span>
          </div>
        </div>
      </div>

      {/* Main KPI Stats Grid */}
      <div className="dashboard-grid">
        
        {/* Stat 1: Attendance Meter */}
        <div className="glass glass-interactive" style={{ padding: '24px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '20px' }}>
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
                strokeDashoffset={strokeDashoffset}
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
            <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>Attendance</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
              Target: 85% required to qualify for exams.
            </p>
            <span className="badge badge-success">On Track</span>
          </div>
        </div>

        {/* Stat 2: Exam Readiness */}
        <div className="glass glass-interactive" style={{ padding: '24px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '20px' }}>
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
                strokeDashoffset={readyOffset}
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
              <span style={{ fontSize: '1.25rem', fontWeight: '800' }}>{readyPct}%</span>
              <span style={{ display: 'block', fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Ready</span>
            </div>
          </div>
          <div>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>Exam Readiness</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
              AI predicted score based on quiz scores.
            </p>
            <span className="badge badge-primary">High Mastery</span>
          </div>
        </div>

        {/* Stat 3: Homework Status */}
        <div className="glass glass-interactive" style={{ padding: '24px', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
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

      {/* Row 2: Subject Progress & Weekly Scores */}
      <div className="dashboard-row-2">
        
        {/* Subject Progress Card */}
        <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-md)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BookOpen size={20} color="var(--accent-primary)" />
              Subject Progress & Syllabus
            </h3>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Term 1</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {progress.map((item) => (
              <div key={item.subject}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '6px' }}>
                  <span style={{ fontWeight: '600' }}>{item.subject}</span>
                  <span style={{ color: 'var(--text-secondary)' }}>
                    {item.progress}% • Grade: <strong style={{ color: 'var(--text-primary)' }}>{item.grade}</strong>
                  </span>
                </div>
                <div style={{
                  height: '8px',
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  borderRadius: '999px',
                  overflow: 'hidden',
                  border: '1px solid var(--border-color)'
                }}>
                  <div style={{
                    width: `${item.progress}%`,
                    height: '100%',
                    borderRadius: '999px',
                    background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))',
                    transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)'
                  }} />
                </div>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px', display: 'block' }}>
                  Teacher: {item.teacher}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Learning Score */}
        <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
            <TrendingUp size={20} color="var(--accent-secondary)" />
            Weekly Learning Score
          </h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
            Overall score index calculated from quizzes and study path engagements.
          </p>

          {/* Simple custom SVG Line Chart */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '180px' }}>
            <div style={{ height: '140px', position: 'relative', width: '100%' }}>
              <svg viewBox="0 0 100 50" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
                {/* Horizontal Guide Lines */}
                <line x1="0" y1="10" x2="100" y2="10" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
                <line x1="0" y1="25" x2="100" y2="25" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
                <line x1="0" y1="40" x2="100" y2="40" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
                
                {/* Score Line Path */}
                {/* Map scores: e.g. weeklyScores: [85, 88, 87, 92, 90, 94] to points on 100x50 canvas */}
                {/* coordinates: x: 0 to 100, y: mapped where score 100 -> y=5, score 50 -> y=45 */}
                <path
                  d={`M 0,${50 - (weeklyScores[0] - 50) * 0.8} 
                      L 20,${50 - (weeklyScores[1] - 50) * 0.8} 
                      L 40,${50 - (weeklyScores[2] - 50) * 0.8} 
                      L 60,${50 - (weeklyScores[3] - 50) * 0.8} 
                      L 80,${50 - (weeklyScores[4] - 50) * 0.8} 
                      L 100,${50 - (weeklyScores[5] - 50) * 0.8}`}
                  fill="none"
                  stroke="var(--accent-secondary)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-glow-teal"
                />

                {/* Score Markers */}
                {weeklyScores.map((score, idx) => {
                  const x = idx * 20;
                  const y = 50 - (score - 50) * 0.8;
                  return (
                    <g key={idx}>
                      <circle
                        cx={x}
                        cy={y}
                        r="3"
                        fill="var(--bg-secondary)"
                        stroke="var(--accent-primary)"
                        strokeWidth="1.5"
                      />
                      <text
                        x={x}
                        y={y - 5}
                        fill="var(--text-primary)"
                        fontSize="3"
                        fontWeight="bold"
                        textAnchor="middle"
                      >
                        {score}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
            
            {/* X Axis Labels */}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '8px' }}>
              <span>Wk 1</span>
              <span>Wk 2</span>
              <span>Wk 3</span>
              <span>Wk 4</span>
              <span>Wk 5</span>
              <span>Wk 6</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
