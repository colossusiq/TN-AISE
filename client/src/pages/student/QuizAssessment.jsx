import React, { useState } from 'react';
import { FileQuestion, Sparkles, BookOpen, AlertCircle, Check, Award } from 'lucide-react';

export default function QuizAssessment() {
  const [subject, setSubject] = useState('Science');
  const [topic, setTopic] = useState('Cell Biology');
  const [loading, setLoading] = useState(false);
  const [quizData, setQuizData] = useState(null);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const mockQuizzes = {
    Science: {
      topic: 'Cell Biology',
      questions: [
        { id: 1, q: "Which organelle synthesizes proteins?", options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi"], correct: 1 },
        { id: 2, q: "What is the primary barrier controlling entry and exit to cells?", options: ["Cell Membrane", "Cell Wall", "Cytoplasm", "Vacuole"], correct: 0 },
        { id: 3, q: "Animal cells lack which structure?", options: ["Mitochondria", "Nucleus", "Chloroplast", "Ribosome"], correct: 2 }
      ]
    },
    Mathematics: {
      topic: 'Trigonometry',
      questions: [
        { id: 1, q: "What is cos(0)?", options: ["0", "0.5", "1", "Undefined"], correct: 2 },
        { id: 2, q: "Which is equal to sin(x)/cos(x)?", options: ["sec(x)", "csc(x)", "cot(x)", "tan(x)"], correct: 3 },
        { id: 3, q: "What is the hypotenuse length in a 3-4 right-angled triangle?", options: ["5", "6", "7", "2.5"], correct: 0 }
      ]
    }
  };

  const handleGenerate = () => {
    setLoading(true);
    setQuizData(null);
    setAnswers({});
    setScore(null);
    
    // Simulate generation delay
    setTimeout(() => {
      const data = mockQuizzes[subject] || mockQuizzes.Science;
      setQuizData(data);
      setLoading(false);
    }, 1500);
  };

  const handleSelectOption = (qId, optionIdx) => {
    setAnswers({ ...answers, [qId]: optionIdx });
  };

  const handleSubmitQuiz = () => {
    let correctCount = 0;
    quizData.questions.forEach((q) => {
      if (answers[q.id] === q.correct) {
        correctCount++;
      }
    });

    const scorePct = Math.round((correctCount / quizData.questions.length) * 100);
    setScore({
      pct: scorePct,
      correct: correctCount,
      total: quizData.questions.length
    });
  };

  return (
    <div style={{ maxWidth: '750px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }} className="animate-fade-in">
      
      {/* Configuration Card */}
      <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-md)' }}>
        <h3 style={{ fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <FileQuestion size={22} color="var(--accent-primary)" />
          AI Quiz & Assessment Generator
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
              SUBJECT
            </label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="input-glass"
              style={{ backgroundColor: 'var(--bg-primary)' }}
            >
              <option value="Science">Science (Cell Biology)</option>
              <option value="Mathematics">Mathematics (Trigonometry)</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
              DIFFICULTY LEVEL
            </label>
            <select className="input-glass" style={{ backgroundColor: 'var(--bg-primary)' }}>
              <option value="easy">Easy (Foundations)</option>
              <option value="medium">Medium (Standard syllabus)</option>
              <option value="hard">Hard (Advanced challenges)</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="btn btn-primary"
          style={{ width: '100%', display: 'flex', gap: '8px', justifyContent: 'center' }}
        >
          {loading ? 'Assembling AI Questions...' : 'Generate Customized Quiz'}
          <Sparkles size={16} />
        </button>
      </div>

      {/* Loading Placeholder */}
      {loading && (
        <div className="glass" style={{ padding: '40px', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
          <div className="spinner" style={{
            width: '32px',
            height: '32px',
            margin: '0 auto 16px',
            border: '3px solid rgba(255, 255, 255, 0.1)',
            borderTopColor: 'var(--accent-primary)',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
          <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Compiling study history and drafting questions...</span>
        </div>
      )}

      {/* Render Generated Quiz */}
      {quizData && !score && (
        <div style={{ padding: '24px', borderRadius: 'var(--radius-md)' }} className=" glass animate-fade-in">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 'bold' }}>
              Generated Quiz on {quizData.topic}
            </span>
            <span className="badge badge-primary">3 Questions</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '24px' }}>
            {quizData.questions.map((q) => (
              <div key={q.id}>
                <p style={{ fontSize: '0.95rem', fontWeight: '600', marginBottom: '10px' }}>
                  Q{q.id}. {q.q}
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  {q.options.map((opt, optIdx) => {
                    const isSelected = answers[q.id] === optIdx;
                    return (
                      <button
                        key={optIdx}
                        onClick={() => handleSelectOption(q.id, optIdx)}
                        style={{
                          textAlign: 'left',
                          padding: '12px',
                          borderRadius: '8px',
                          border: '1px solid var(--border-color)',
                          background: isSelected ? 'rgba(99, 102, 241, 0.1)' : 'rgba(255, 255, 255, 0.02)',
                          borderColor: isSelected ? 'var(--accent-primary)' : 'var(--border-color)',
                          color: 'var(--text-primary)',
                          cursor: 'pointer',
                          fontSize: '0.85rem',
                          transition: 'var(--transition-smooth)'
                        }}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={handleSubmitQuiz}
            disabled={Object.keys(answers).length < quizData.questions.length}
            className="btn btn-accent"
            style={{ width: '100%', padding: '12px' }}
          >
            Submit Quiz
          </button>
        </div>
      )}

      {/* Render Score Result */}
      {score && (
        <div style={{ padding: '30px', borderRadius: 'var(--radius-md)', textAlign: 'center' }} className=" glass animate-fade-in">
          <div style={{
            display: 'inline-flex',
            backgroundColor: 'rgba(20, 184, 166, 0.15)',
            padding: '16px',
            borderRadius: '50%',
            color: 'var(--accent-secondary)',
            marginBottom: '16px'
          }}>
            <Award size={36} />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '800' }}>Quiz Evaluated</h2>
          <span style={{ fontSize: '2.5rem', fontWeight: '850', color: 'var(--accent-secondary)', display: 'block', marginTop: '10px' }}>
            {score.pct}%
          </span>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px', marginBottom: '24px' }}>
            You scored {score.correct} out of {score.total} correctly. This has been added to your Weekly Learning metrics.
          </p>

          <button
            onClick={() => setScore(null)}
            className="btn btn-primary"
            style={{ padding: '10px 20px' }}
          >
            Attempt Another Topic
          </button>
        </div>
      )}

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
