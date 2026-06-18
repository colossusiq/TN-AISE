import React, { useState } from 'react';
import { CheckSquare, Plus, FileText, ArrowRight, BookOpen } from 'lucide-react';

export default function HomeworkCompletion() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Algebraic Equations Practice", subject: "Mathematics", due: "2026-06-20", submissions: 38, total: 42, rate: 90 },
    { id: 2, title: "Cell Respiration Lab Report", subject: "Science", due: "2026-06-22", submissions: 32, total: 42, rate: 76 },
    { id: 3, title: "French Revolution Essay", subject: "Social Studies", due: "2026-06-15", submissions: 42, total: 42, rate: 100 },
  ]);

  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Mathematics');
  const [due, setDue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !due) return;
    
    const newTask = {
      id: Date.now(),
      title,
      subject,
      due,
      submissions: 0,
      total: 42,
      rate: 0
    };
    
    setTasks([newTask, ...tasks]);
    setTitle('');
    setDue('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }} className="animate-fade-in">
      
      {/* Title Header */}
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: '800', fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <CheckSquare size={28} color="var(--accent-coral)" />
          Homework & Assignment Portal
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
          Track homework submission rates, review student uploads, and distribute new assignments.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }} className="dashboard-row-2">
        {/* Assignments List */}
        <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-md)' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '20px', fontWeight: '700' }}>Active Assignments</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {tasks.map((task) => (
              <div key={task.id} className="glass-interactive" style={{ padding: '18px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div style={{ backgroundColor: 'rgba(244, 63, 94, 0.1)', padding: '10px', borderRadius: '10px' }}>
                    <FileText size={20} color="var(--accent-coral)" />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: '700' }}>{task.title}</h4>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Subject: {task.subject} • Due: {task.due}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '0.9rem', fontWeight: '700', display: 'block' }}>
                      {task.submissions} / {task.total} Submitted
                    </span>
                    <div style={{ width: '100px', height: '6px', backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '3px', overflow: 'hidden', marginTop: '4px', float: 'right' }}>
                      <div style={{ width: `${task.rate}%`, height: '100%', backgroundColor: task.rate === 100 ? 'var(--accent-emerald)' : 'var(--accent-primary)' }} />
                    </div>
                  </div>
                  <button className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem', borderRadius: '8px' }}>
                    Review
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Assign New Task Card */}
        <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-md)', height: 'fit-content' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '20px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Plus size={18} color="var(--accent-secondary)" />
            Assign Homework
          </h3>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                Assignment Title
              </label>
              <input
                type="text"
                placeholder="e.g. Chapter 4 Practice Problems"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="input-glass"
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                Subject Category
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="input-glass"
                style={{ appearance: 'none', background: 'rgba(255,255,255,0.03)', color: 'var(--text-primary)' }}
              >
                <option value="Mathematics" style={{ background: 'var(--bg-secondary)' }}>Mathematics</option>
                <option value="Science" style={{ background: 'var(--bg-secondary)' }}>Science</option>
                <option value="Social Studies" style={{ background: 'var(--bg-secondary)' }}>Social Studies</option>
                <option value="English" style={{ background: 'var(--bg-secondary)' }}>English</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                Due Date
              </label>
              <input
                type="date"
                value={due}
                onChange={(e) => setDue(e.target.value)}
                className="input-glass"
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ padding: '12px', fontSize: '0.9rem', width: '100%', display: 'flex', gap: '6px', marginTop: '10px' }}
            >
              Distribute Task
              <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
