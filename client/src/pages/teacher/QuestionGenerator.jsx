import React, { useState } from 'react';
import { api } from '../../services/api';
import { FileQuestion, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';

export default function QuestionGenerator() {
  const [subject, setSubject] = useState('Mathematics');
  const [grade, setGrade] = useState('10');
  const [testType, setTestType] = useState('Unit Test');
  const [chapterFocus, setChapterFocus] = useState('');
  const [questionsCount, setQuestionsCount] = useState('5');
  
  const [paper, setPaper] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!chapterFocus) return;

    setLoading(true);
    setError('');
    setPaper('');
    
    try {
      const response = await api.generateQuestionPaper({ subject, grade, testType, chapterFocus, questionsCount });
      setPaper(response.result);
    } catch (err) {
      setError(err.message || 'Failed to generate question paper. Please check backend connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }} className="animate-fade-in">
      
      {/* Title */}
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: '800', fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <FileQuestion size={28} color="var(--accent-coral)" />
          AI Question Paper Generator
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
          Auto-generate structured assessments, unit tests, and final exam papers based on grade and curriculum focus.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px' }} className="dashboard-row-2">
        {/* Input Form */}
        <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-md)', height: 'fit-content' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '20px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={18} color="var(--accent-coral)" />
            Assessment Details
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
                Chapter Focus / Concept
              </label>
              <input
                type="text"
                placeholder="e.g. Quadratic Equations or Cells"
                value={chapterFocus}
                onChange={(e) => setChapterFocus(e.target.value)}
                className="input-glass"
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  Target Grade
                </label>
                <input
                  type="text"
                  placeholder="e.g. 10"
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="input-glass"
                  required
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  Total Questions
                </label>
                <input
                  type="number"
                  min="1"
                  max="15"
                  value={questionsCount}
                  onChange={(e) => setQuestionsCount(e.target.value)}
                  className="input-glass"
                  required
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                Test Type
              </label>
              <select
                value={testType}
                onChange={(e) => setTestType(e.target.value)}
                className="input-glass"
                style={{ appearance: 'none', background: 'rgba(255,255,255,0.03)', color: 'var(--text-primary)' }}
              >
                <option value="Unit Test" style={{ background: 'var(--bg-secondary)' }}>Unit Test</option>
                <option value="Class Test" style={{ background: 'var(--bg-secondary)' }}>Class Test</option>
                <option value="Midterm Exam" style={{ background: 'var(--bg-secondary)' }}>Midterm Exam</option>
                <option value="Final Examination" style={{ background: 'var(--bg-secondary)' }}>Final Examination</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading || !chapterFocus}
              className="btn btn-accent"
              style={{ padding: '12px', fontSize: '0.9rem', width: '100%', display: 'flex', gap: '8px', marginTop: '10px' }}
            >
              {loading ? (
                <>
                  <RefreshCw size={16} className="animate-spin" />
                  Formulating Questions...
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  Generate Paper
                </>
              )}
            </button>
          </form>
        </div>

        {/* Output Area */}
        <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', minHeight: '400px' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '20px', fontWeight: '700' }}>Question Paper</h3>

          {error && (
            <div style={{ backgroundColor: 'rgba(244, 63, 94, 0.15)', color: 'var(--accent-coral)', padding: '14px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem' }}>
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          {loading && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexGrow: 1, gap: '12px', color: 'var(--text-secondary)' }}>
              <RefreshCw size={36} color="var(--accent-coral)" className="animate-spin" />
              <span>EduVision AI is calibrating test difficulties...</span>
            </div>
          )}

          {!paper && !loading && !error && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexGrow: 1, color: 'var(--text-muted)', textAlign: 'center', padding: '40px 0' }}>
              <FileQuestion size={48} style={{ marginBottom: '12px', opacity: 0.5 }} />
              <p>Select parameters on the left and click generate to build a printable student assessment booklet.</p>
            </div>
          )}

          {paper && (
            <div className="animate-fade-in" style={{ flexGrow: 1, backgroundColor: 'rgba(0,0,0,0.15)', padding: '20px', borderRadius: '8px', border: '1px solid var(--border-color)', overflowY: 'auto', maxHeight: '500px' }}>
              <pre style={{ 
                fontFamily: 'var(--font-body)', 
                fontSize: '0.88rem', 
                lineHeight: '1.6', 
                color: 'var(--text-primary)', 
                whiteSpace: 'pre-wrap',
                margin: 0
              }}>
                {paper}
              </pre>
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
