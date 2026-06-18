import React, { useState } from 'react';
import { api } from '../../services/api';
import { Award, Sparkles, AlertCircle, RefreshCw, FileText, CheckCircle } from 'lucide-react';

export default function Evaluation() {
  const [subject, setSubject] = useState('Mathematics');
  const [studentAnswer, setStudentAnswer] = useState('');
  const [rubric, setRubric] = useState('Concept Understanding Scale');
  
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!studentAnswer) return;

    setLoading(true);
    setError('');
    setResult(null);
    
    try {
      const response = await api.evaluateWork({ subject, studentAnswer, rubric });
      setResult(response);
    } catch (err) {
      setError(err.message || 'Failed to evaluate student answer. Please check backend connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }} className="animate-fade-in">
      
      {/* Title */}
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: '800', fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Award size={28} color="var(--accent-primary)" />
          AI Answer Evaluation Portal
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
          Instantly evaluate student answers against specific rubrics. Obtain granular score metrics and recommended points of academic growth.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '24px' }} className="dashboard-row-2">
        {/* Input Form */}
        <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-md)', height: 'fit-content' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '20px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={18} color="var(--accent-primary)" />
            Evaluation Criteria
          </h3>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                Subject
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
                Evaluation Rubric
              </label>
              <input
                type="text"
                value={rubric}
                onChange={(e) => setRubric(e.target.value)}
                className="input-glass"
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                Paste Student Answer Text
              </label>
              <textarea
                placeholder="Paste student submission text here... (try short answers vs detailed ones to test AI dynamic grading)"
                value={studentAnswer}
                onChange={(e) => setStudentAnswer(e.target.value)}
                className="input-glass"
                style={{ minHeight: '160px', resize: 'vertical', fontFamily: 'var(--font-body)', fontSize: '0.9rem' }}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading || !studentAnswer}
              className="btn btn-primary"
              style={{ padding: '12px', fontSize: '0.9rem', width: '100%', display: 'flex', gap: '8px', marginTop: '10px' }}
            >
              {loading ? (
                <>
                  <RefreshCw size={16} className="animate-spin" />
                  Analyzing Text...
                </>
              ) : (
                <>
                  <Award size={16} />
                  Evaluate Answer
                </>
              )}
            </button>
          </form>
        </div>

        {/* Output Area */}
        <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', minHeight: '400px' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '20px', fontWeight: '700' }}>Evaluation Result</h3>

          {error && (
            <div style={{ backgroundColor: 'rgba(244, 63, 94, 0.15)', color: 'var(--accent-coral)', padding: '14px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem' }}>
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          {loading && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexGrow: 1, gap: '12px', color: 'var(--text-secondary)' }}>
              <RefreshCw size={36} color="var(--accent-primary)" className="animate-spin" />
              <span>EduVision AI is parsing answer syntax and conceptual rubrics...</span>
            </div>
          )}

          {!result && !loading && !error && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexGrow: 1, color: 'var(--text-muted)', textAlign: 'center', padding: '40px 0' }}>
              <FileText size={48} style={{ marginBottom: '12px', opacity: 0.5 }} />
              <p>Paste a student's answer draft on the left to review automated AI feedback scorecards.</p>
            </div>
          )}

          {result && (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px', flexGrow: 1 }}>
              {/* Score Display */}
              <div style={{ 
                padding: '20px', 
                borderRadius: '12px', 
                backgroundColor: 'rgba(255,255,255,0.02)', 
                border: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', textTransform: 'uppercase' }}>Assigned Score</span>
                  <span style={{ fontSize: '1.75rem', fontWeight: '800', color: result.score >= 80 ? 'var(--accent-emerald)' : result.score >= 60 ? 'var(--accent-amber)' : 'var(--accent-coral)' }}>
                    {result.score} / 100
                  </span>
                </div>
                <div>
                  {result.score >= 80 && <span className="badge badge-success">High Grade</span>}
                  {result.score < 80 && result.score >= 60 && <span className="badge badge-warning">Passing</span>}
                  {result.score < 60 && <span className="badge badge-danger">Needs Review</span>}
                </div>
              </div>

              {/* Feedback */}
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px' }}>Feedback Summary</h4>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: '1.5', paddingLeft: '4px' }}>
                  "{result.feedback}"
                </p>
              </div>

              {/* Growth Areas */}
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px' }}>Recommended Points of Growth</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {result.growth && result.growth.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      <CheckCircle size={14} color="var(--accent-secondary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rubric Info */}
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border-color)', paddingTop: '12px', marginTop: 'auto' }}>
                Evaluation conducted based on: <strong>{result.rubricUsed}</strong>
              </div>
            </div>
          )}
        </div>
      </div>
      
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </div>
  );
}
