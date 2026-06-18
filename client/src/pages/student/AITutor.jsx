import React, { useState, useRef, useEffect } from 'react';
import { api } from '../../services/api';
import { Brain, Send, Book, Sparkles, AlertCircle, HelpCircle } from 'lucide-react';

export default function AITutor() {
  const [subject, setSubject] = useState('Mathematics');
  const [category, setCategory] = useState('concept'); // 'concept' | 'homework' | 'quiz' | 'skills'
  const [messages, setMessages] = useState([
    { 
      role: 'assistant', 
      content: 'Hello! I am your AI Smart Tutor. Select a subject and ask me any question. We can review lessons, check homework, or take a quick quiz together!' 
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    setError('');
    const userMsg = { role: 'user', content: input };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput('');
    setLoading(true);

    try {
      const response = await api.tutorChat(updatedMessages, category);
      setMessages([...updatedMessages, { role: 'assistant', content: response.reply }]);
    } catch (err) {
      setError('Failed to get response from AI. Make sure the server is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePredefinedPrompt = (promptText) => {
    setInput(promptText);
  };

  const prompts = {
    Mathematics: [
      "Explain how to solve quadratic equations.",
      "Explain the Pythagorean theorem with examples.",
      "Give me a quick math quiz question."
    ],
    Science: [
      "What is photosynthesis? Write the equation.",
      "Explain the difference between animal and plant cells.",
      "Help me understand chemical equations."
    ]
  };

  const activePrompts = prompts[subject] || ["Can you explain the main concept of this chapter?", "Give me a practice test question.", "Analyze my learning gaps."];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 2.5fr',
      gap: '24px',
      height: 'calc(100vh - 120px)',
      minHeight: '450px'
    }} className="animate-fade-in tutor-layout">

      {/* Left Column: Config Panel */}
      <div className="glass" style={{
        padding: '20px',
        borderRadius: 'var(--radius-md)',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        overflowY: 'auto'
      }}>
        <div>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Brain size={18} color="var(--accent-primary)" />
            AI Tutor Config
          </h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Configure your AI assistant focus topic.
          </p>
        </div>

        {/* Subject Selection */}
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
            ACTIVE SUBJECT
          </label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {['Mathematics', 'Science', 'English', 'Computer Science'].map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSubject(sub)}
                style={{
                  padding: '10px 12px',
                  borderRadius: '8px',
                  border: '1px solid var(--border-color)',
                  background: subject === sub ? 'rgba(99, 102, 241, 0.1)' : 'rgba(255, 255, 255, 0.02)',
                  color: subject === sub ? 'var(--text-primary)' : 'var(--text-secondary)',
                  fontWeight: '600',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'var(--transition-smooth)',
                  borderColor: subject === sub ? 'var(--accent-primary)' : 'var(--border-color)'
                }}
              >
                {sub}
              </button>
            ))}
          </div>
        </div>

        {/* Learning Focus / Category */}
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
            LEARNING ASSISTANT MODE
          </label>
          <select 
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
            className="input-glass"
            style={{ fontSize: '0.85rem', backgroundColor: 'var(--bg-primary)' }}
          >
            <option value="concept">Concept Clarifier</option>
            <option value="homework">Homework Solver helper</option>
            <option value="quiz">Interactive Quizzer</option>
            <option value="skills">Communication & Speech Coach</option>
          </select>
        </div>

        {/* Predefined prompts */}
        <div style={{ marginTop: 'auto' }}>
          <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: 'bold' }}>
            QUICK PROMPTS
          </label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {activePrompts.map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handlePredefinedPrompt(p)}
                style={{
                  fontSize: '0.78rem',
                  padding: '8px 10px',
                  borderRadius: '6px',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  backgroundColor: 'rgba(255, 255, 255, 0.01)',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  lineHeight: '1.3',
                  transition: 'var(--transition-smooth)'
                }}
                className="prompt-btn"
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Chat Box */}
      <div className="glass" style={{
        borderRadius: 'var(--radius-md)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        height: '100%'
      }}>
        {/* Chat Header */}
        <div style={{
          padding: '16px 24px',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: 'rgba(255,255,255,0.01)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--accent-secondary)' }} />
            <h4 style={{ fontSize: '0.95rem', fontWeight: '600' }}>
              AI Tutor - {subject} Mode
            </h4>
          </div>
          <span style={{ fontSize: '0.78rem', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Sparkles size={12} />
            Powered by EduAI
          </span>
        </div>

        {/* Message Feeds */}
        <div style={{
          flex: 1,
          padding: '24px',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}>
          {messages.map((msg, index) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={index}
                style={{
                  alignSelf: isUser ? 'flex-end' : 'flex-start',
                  maxWidth: '75%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: isUser ? 'flex-end' : 'flex-start'
                }}
              >
                <div style={{
                  padding: '12px 18px',
                  borderRadius: '14px',
                  borderTopRightRadius: isUser ? '2px' : '14px',
                  borderTopLeftRadius: isUser ? '14px' : '2px',
                  fontSize: '0.92rem',
                  lineHeight: '1.5',
                  backgroundColor: isUser ? 'var(--accent-primary)' : 'rgba(255, 255, 255, 0.03)',
                  border: isUser ? 'none' : '1px solid var(--border-color)',
                  color: isUser ? 'white' : 'var(--text-primary)',
                  whiteSpace: 'pre-line'
                }}>
                  {msg.content}
                </div>
                <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {isUser ? 'You' : 'AI Assistant'}
                </span>
              </div>
            );
          })}

          {loading && (
            <div style={{ alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div className="spinner" style={{
                width: '18px',
                height: '18px',
                border: '2px solid rgba(255, 255, 255, 0.1)',
                borderTopColor: 'var(--accent-secondary)',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }} />
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Thinking...</span>
            </div>
          )}

          {error && (
            <div style={{
              alignSelf: 'center',
              backgroundColor: 'rgba(244, 63, 94, 0.1)',
              border: '1px solid rgba(244, 63, 94, 0.2)',
              borderRadius: '8px',
              padding: '10px 14px',
              color: 'var(--accent-coral)',
              fontSize: '0.82rem',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              margin: '12px 0'
            }}>
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} style={{
          padding: '16px 24px',
          borderTop: '1px solid var(--border-color)',
          backgroundColor: 'rgba(255,255,255,0.01)',
          display: 'flex',
          gap: '12px'
        }}>
          <input
            type="text"
            placeholder={`Ask a question about ${subject} or select focus mode...`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            className="input-glass"
            style={{ flex: 1 }}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="btn btn-primary"
            style={{ width: '48px', height: '48px', padding: 0, borderRadius: '8px' }}
          >
            <Send size={18} />
          </button>
        </form>

      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .prompt-btn:hover {
          background-color: rgba(99, 102, 241, 0.08) !important;
          border-color: rgba(99, 102, 241, 0.2) !important;
          color: var(--text-primary) !important;
        }
        @media (max-width: 900px) {
          .tutor-layout {
            grid-template-columns: 1fr !important;
            height: auto !important;
          }
          .tutor-layout > div {
            height: 400px !important;
          }
        }
      `}</style>
    </div>
  );
}
