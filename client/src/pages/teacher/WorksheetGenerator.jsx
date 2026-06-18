import React, { useState } from 'react';
import { api } from '../../services/api';
import { ClipboardList, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';

export default function WorksheetGenerator() {
  const [topic, setTopic] = useState('');
  const [grade, setGrade] = useState('10');
  const [difficulty, setDifficulty] = useState('Medium');
  
  const [worksheet, setWorksheet] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!topic) return;

    setLoading(true);
    setError('');
    setWorksheet('');
    
    try {
      const response = await api.generateWorksheet({ topic, grade, difficulty });
      setWorksheet(response.result);
    } catch (err) {
      setError(err.message || 'Failed to generate worksheet. Please check backend connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }} className="animate-fade-in">
      
      {/* Title */}
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: '800', fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <ClipboardList size={28} color="var(--accent-secondary)" />
          AI Worksheet Generator
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
          Instantly formulate learning assessment sheets, self-evaluation matrices, and topic review guides.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px' }} className="dashboard-row-2">
        {/* Input Form */}
        <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-md)', height: 'fit-content' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '20px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={18} color="var(--accent-secondary)" />
            Worksheet Settings
          </h3>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                Topic Focus
              </label>
              <input
                type="text"
                placeholder="e.g. Organic Chemistry or Statistics"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="input-glass"
                required
              />
            </div>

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
                Difficulty Level
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="input-glass"
                style={{ appearance: 'none', background: 'rgba(255,255,255,0.03)', color: 'var(--text-primary)' }}
              >
                <option value="Medium" style={{ background: 'var(--bg-secondary)' }}>Medium (Standard)</option>
                <option value="Easy" style={{ background: 'var(--bg-secondary)' }}>Easy (Scaffolded)</option>
                <option value="Hard" style={{ background: 'var(--bg-secondary)' }}>Hard (Challenge)</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading || !topic}
              className="btn btn-accent"
              style={{ padding: '12px', fontSize: '0.9rem', width: '100%', display: 'flex', gap: '8px', marginTop: '10px' }}
            >
              {loading ? (
                <>
                  <RefreshCw size={16} className="animate-spin" />
                  Generating Worksheet...
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  Generate Worksheet
                </>
              )}
            </button>
          </form>
        </div>

        {/* Output Area */}
        <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', minHeight: '400px' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '20px', fontWeight: '700' }}>Worksheet Output</h3>

          {error && (
            <div style={{ backgroundColor: 'rgba(244, 63, 94, 0.15)', color: 'var(--accent-coral)', padding: '14px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem' }}>
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          {loading && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexGrow: 1, gap: '12px', color: 'var(--text-secondary)' }}>
              <RefreshCw size={36} color="var(--accent-secondary)" className="animate-spin" />
              <span>EduVision AI is organizing practice question schemas...</span>
            </div>
          )}

          {!worksheet && !loading && !error && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexGrow: 1, color: 'var(--text-muted)', textAlign: 'center', padding: '40px 0' }}>
              <ClipboardList size={48} style={{ marginBottom: '12px', opacity: 0.5 }} />
              <p>State a topic focus on the left and generate a homework worksheet for your students.</p>
            </div>
          )}

          {worksheet && (
            <div className="animate-fade-in" style={{ flexGrow: 1, backgroundColor: 'rgba(0,0,0,0.15)', padding: '20px', borderRadius: '8px', border: '1px solid var(--border-color)', overflowY: 'auto', maxHeight: '500px' }}>
              <pre style={{ 
                fontFamily: 'var(--font-body)', 
                fontSize: '0.88rem', 
                lineHeight: '1.6', 
                color: 'var(--text-primary)', 
                whiteSpace: 'pre-wrap',
                margin: 0
              }}>
                {worksheet}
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
