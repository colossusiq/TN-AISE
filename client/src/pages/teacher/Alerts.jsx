import React, { useState } from 'react';
import { AlertTriangle, ShieldCheck, Mail, CheckCircle, Info } from 'lucide-react';

export default function Alerts() {
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      student: "Priya Singh",
      title: 'Critical Attendance Drop',
      description: 'Attendance rate dropped to 81.2% (requires min 85% for standard board evaluation).',
      severity: 'high',
      created: "2 days ago"
    },
    {
      id: 2,
      student: "Kabir Mehta",
      title: 'Homework Overdue Backlog',
      description: 'Accumulated 3 consecutive overdue assignments in Science and Mathematics.',
      severity: 'medium',
      created: "3 days ago"
    },
    {
      id: 3,
      student: "Ananya Das",
      title: 'Sudden Academic Performance Dip',
      description: 'Quiz score dropped from average 90% to 54% on the latest Algebraic Equations assessment.',
      severity: 'medium',
      created: "1 day ago"
    },
  ]);

  const handleResolve = (id) => {
    setAlerts(alerts.filter(alert => alert.id !== id));
  };

  const severityBadge = (severity) => {
    switch (severity) {
      case 'high':
        return <span className="badge badge-danger">High Severity</span>;
      case 'medium':
        return <span className="badge badge-warning">Medium Severity</span>;
      default:
        return <span className="badge badge-primary">Low Severity</span>;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }} className="animate-fade-in">
      
      {/* Header */}
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: '800', fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <AlertTriangle size={28} color="var(--accent-coral)" />
          Student Risk Alerts
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
          Real-time cognitive and non-cognitive warning flags generated for students at risk of academic failure or low attendance.
        </p>
      </div>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
        <div className="glass" style={{ padding: '20px', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block', textTransform: 'uppercase' }}>Active Alerts</span>
          <span style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--accent-coral)' }}>{alerts.length} Warnings</span>
        </div>
        <div className="glass" style={{ padding: '20px', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block', textTransform: 'uppercase' }}>Critical Levels</span>
          <span style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--accent-amber)' }}>
            {alerts.filter(a => a.severity === 'high').length} High Priority
          </span>
        </div>
        <div className="glass" style={{ padding: '20px', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
          <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block', textTransform: 'uppercase' }}>Resolved (This Term)</span>
          <span style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--accent-emerald)' }}>14 Solved</span>
        </div>
      </div>

      {/* Active Alerts List */}
      <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-md)' }}>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '20px', fontWeight: '700' }}>Active Danger Flags</h3>

        {alerts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-secondary)' }}>
            <CheckCircle size={48} color="var(--accent-emerald)" style={{ marginBottom: '12px' }} />
            <p style={{ fontWeight: '600' }}>All clear! No pending student risk alerts.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {alerts.map((alert) => (
              <div 
                key={alert.id} 
                className="glass-interactive" 
                style={{ 
                  padding: '20px', 
                  borderRadius: '12px', 
                  borderLeft: `4px solid ${alert.severity === 'high' ? 'var(--accent-coral)' : 'var(--accent-amber)'}`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '16px'
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '70%' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontWeight: '800', fontSize: '1.05rem' }}>{alert.student}</span>
                    {severityBadge(alert.severity)}
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Raised {alert.created}</span>
                  </div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: 'var(--text-primary)' }}>
                    {alert.title}
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                    {alert.description}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button 
                    onClick={() => handleResolve(alert.id)}
                    className="btn btn-secondary" 
                    style={{ padding: '8px 16px', fontSize: '0.82rem', display: 'flex', gap: '6px', borderRadius: '8px' }}
                  >
                    <CheckCircle size={14} />
                    Resolve
                  </button>
                  <button 
                    className="btn btn-primary" 
                    style={{ padding: '8px 16px', fontSize: '0.82rem', display: 'flex', gap: '6px', borderRadius: '8px' }}
                  >
                    <Mail size={14} />
                    Contact Parent
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
