import React, { useState } from 'react';
import { api } from '../../services/api';
import { ClipboardList, Calendar, CheckCircle2, XCircle, ChevronRight, Award, Brain } from 'lucide-react';

export default function Homework() {
  const [tasks, setTasks] = useState([
    {
      id: 'hw1',
      subject: 'Mathematics',
      title: 'Quadratic Roots Practice',
      description: 'Solve the equation: 2x^2 - 7x + 3 = 0. Show all factored steps and list both roots.',
      dueDate: '2026-06-20',
      status: 'pending',
      submission: '',
      evaluation: null
    },
    {
      id: 'hw2',
      subject: 'Science',
      title: 'Photosynthesis Mechanism',
      description: 'Explain the light-dependent reactions of photosynthesis in your own words.',
      dueDate: '2026-06-22',
      status: 'pending',
      submission: '',
      evaluation: null
    },
    {
      id: 'hw3',
      subject: 'English',
      title: 'Merchant of Venice Essay Prep',
      description: 'Write a brief analysis of Shylock\'s "Hath not a Jew eyes?" speech from Act 3 Scene 1.',
      dueDate: '2026-06-16',
      status: 'graded',
      submission: 'Shylock is arguing that Jewish people share the same basic humanity as Christian people. He lists physical attributes like eyes, organs, dimensions, senses, and feelings. This speech is a powerful plea against discrimination.',
      evaluation: {
        score: 85,
        feedback: "Excellent thematic analysis. You successfully identified the core arguments of Shylock's defense of his common humanity.",
        growth: ["Provide direct quotations from the text to reinforce your statements.", "Contrast his speech with his actions later in the play."],
        rubricUsed: "Textual Analysis Rubric"
      }
    }
  ]);

  const [activeTask, setActiveTask] = useState(null);
  const [answer, setAnswer] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSelectTask = (task) => {
    setActiveTask(task);
    setAnswer(task.submission || '');
    setError('');
  };

  const handleHomeworkSubmit = async (e) => {
    e.preventDefault();
    if (!answer.trim()) {
      setError('Please write an answer before submitting');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      // Send to Express evaluation endpoint
      const result = await api.evaluateWork({
        subject: activeTask.subject,
        studentAnswer: answer,
        rubric: `${activeTask.subject} Concept Rubric`
      });

      // Update task in local state
      const updatedTasks = tasks.map((t) => {
        if (t.id === activeTask.id) {
          return {
            ...t,
            status: 'graded',
            submission: answer,
            evaluation: result
          };
        }
        return t;
      });

      setTasks(updatedTasks);
      // Update currently active task view
      setActiveTask({
        ...activeTask,
        status: 'graded',
        submission: answer,
        evaluation: result
      });
    } catch (err) {
      setError('Evaluation server unreachable. Check that the server is running.');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 2fr', gap: '24px' }} className="animate-fade-in homework-layout">
      
      {/* Left Column: Homework Task List */}
      <div className="glass" style={{ padding: '20px', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 'bold', marginBottom: '4px' }}>Assignments</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Select an assignment to view or submit details.</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {tasks.map((task) => (
            <button
              key={task.id}
              onClick={() => handleSelectTask(task)}
              style={{
                background: activeTask?.id === task.id ? 'rgba(99,102,241,0.08)' : 'rgba(255,255,255,0.01)',
                border: '1px solid var(--border-color)',
                borderColor: activeTask?.id === task.id ? 'var(--accent-primary)' : 'var(--border-color)',
                borderRadius: '12px',
                padding: '16px',
                cursor: 'pointer',
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transition: 'var(--transition-smooth)'
              }}
              className="hw-item-btn"
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--accent-primary)', textTransform: 'uppercase' }}>
                  {task.subject}
                </span>
                <span style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-primary)' }}>
                  {task.title}
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Calendar size={12} />
                  Due: {task.dueDate}
                </span>
              </div>
              <div>
                {task.status === 'graded' ? (
                  <span className="badge badge-success" style={{ fontSize: '0.65rem' }}>Graded</span>
                ) : (
                  <span className="badge badge-warning" style={{ fontSize: '0.65rem' }}>Pending</span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right Column: Submission Area & AI Feedback */}
      <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-md)' }}>
        {activeTask ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {/* Header info */}
            <div>
              <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--accent-secondary)', textTransform: 'uppercase' }}>
                {activeTask.subject} Assignment
              </span>
              <h2 style={{ fontSize: '1.4rem', fontWeight: '850', marginTop: '4px' }}>{activeTask.title}</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '8px', padding: '12px', backgroundColor: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-color)', borderRadius: '8px' }}>
                {activeTask.description}
              </p>
            </div>

            {/* If task is graded, show details and evaluation */}
            {activeTask.status === 'graded' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} className="animate-fade-in">
                
                {/* Submitted response */}
                <div>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                    YOUR SUBMISSION
                  </h4>
                  <p style={{
                    padding: '14px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    backgroundColor: 'rgba(255,255,255,0.02)',
                    fontSize: '0.92rem',
                    lineHeight: '1.5'
                  }}>
                    {activeTask.submission}
                  </p>
                </div>

                {/* AI evaluation results box */}
                <div style={{
                  padding: '20px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(20, 184, 166, 0.05)',
                  border: '1px solid rgba(20, 184, 166, 0.2)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Brain size={20} color="var(--accent-secondary)" />
                      AI Evaluation Report
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Award size={18} color="var(--accent-amber)" />
                      <span style={{ fontSize: '1.25rem', fontWeight: '850', color: 'var(--accent-amber)' }}>
                        {activeTask.evaluation?.score}%
                      </span>
                    </div>
                  </div>

                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
                      INSTRUCTOR FEEDBACK
                    </span>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: '1.4' }}>
                      {activeTask.evaluation?.feedback}
                    </p>
                  </div>

                  {activeTask.evaluation?.growth && activeTask.evaluation.growth.length > 0 && (
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>
                        AREAS FOR GROWTH
                      </span>
                      <ul style={{ paddingLeft: '18px', fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        {activeTask.evaluation.growth.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              // If task is pending, display submission form
              <form onSubmit={handleHomeworkSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {error && (
                  <div style={{
                    backgroundColor: 'rgba(244, 63, 94, 0.15)',
                    border: '1px solid var(--accent-coral)',
                    color: 'var(--accent-coral)',
                    borderRadius: '8px',
                    padding: '10px 14px',
                    fontSize: '0.82rem'
                  }}>
                    {error}
                  </div>
                )}
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '8px', fontWeight: '500' }}>
                    Type your answer/submission here:
                  </label>
                  <textarea
                    rows={6}
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    placeholder="Write detailed steps, descriptions, or essays..."
                    className="input-glass"
                    style={{ resize: 'vertical', fontFamily: 'var(--font-body)', lineHeight: '1.5' }}
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary"
                  style={{ alignSelf: 'flex-end', padding: '12px 24px', display: 'flex', gap: '8px' }}
                >
                  {submitting ? 'Submitting to AI Evaluation...' : 'Submit Assignment'}
                  <ChevronRight size={16} />
                </button>
              </form>
            )}

          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
            <ClipboardList size={48} style={{ marginBottom: '16px' }} />
            <h3 style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>No Assignment Selected</h3>
            <p style={{ fontSize: '0.85rem', marginTop: '4px' }}>Select an homework item from the left panel to begin.</p>
          </div>
        )}
      </div>

      <style>{`
        .hw-item-btn:hover {
          background-color: rgba(99, 102, 241, 0.04) !important;
          border-color: rgba(99, 102, 241, 0.2) !important;
        }
        @media (max-width: 900px) {
          .homework-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
