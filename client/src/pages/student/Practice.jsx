import React, { useState, useEffect } from 'react';
import { FileText, Clock, AlertCircle, Award, CheckCircle2, XCircle } from 'lucide-react';

export default function Practice() {
  const [testActive, setTestActive] = useState(false);
  const [subject, setSubject] = useState('Mathematics');
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(300); // 5 mins
  const [testResult, setTestResult] = useState(null);

  const mockQuestions = {
    Mathematics: [
      {
        q: "What are the roots of the quadratic equation: x^2 - 5x + 6 = 0?",
        options: ["x = 2, x = 3", "x = -2, x = -3", "x = 1, x = 5", "x = 0, x = 6"],
        correct: 0
      },
      {
        q: "Find the 10th term of the arithmetic progression: 2, 5, 8, 11...",
        options: ["27", "29", "31", "33"],
        correct: 1
      },
      {
        q: "What is the value of sin^2(θ) + cos^2(θ)?",
        options: ["0", "0.5", "1", "2"],
        correct: 2
      }
    ],
    Science: [
      {
        q: "Which cell organelle is responsible for generating cellular energy (ATP)?",
        options: ["Ribosome", "Nucleus", "Lysosome", "Mitochondria"],
        correct: 3
      },
      {
        q: "What is the pH level of pure distilled water at 25°C?",
        options: ["5.5", "7.0", "8.5", "1.0"],
        correct: 1
      },
      {
        q: "Which law states that force equals mass times acceleration (F = ma)?",
        options: ["Newton's First Law", "Newton's Second Law", "Newton's Third Law", "Law of Gravity"],
        correct: 1
      }
    ]
  };

  const activeQuestions = mockQuestions[subject] || mockQuestions.Mathematics;

  useEffect(() => {
    let timer;
    if (testActive && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && testActive) {
      handleTestSubmit();
    }
    return () => clearInterval(timer);
  }, [testActive, timeLeft]);

  const handleStartTest = () => {
    setTestActive(true);
    setSelectedAnswers({});
    setCurrentQ(0);
    setTimeLeft(300);
    setTestResult(null);
  };

  const handleOptionSelect = (optionIdx) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQ]: optionIdx
    });
  };

  const handleTestSubmit = () => {
    setTestActive(false);
    
    // Evaluate answers
    let correctCount = 0;
    activeQuestions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correct) {
        correctCount++;
      }
    });

    const scorePct = Math.round((correctCount / activeQuestions.length) * 100);
    setTestResult({
      score: scorePct,
      correct: correctCount,
      total: activeQuestions.length
    });
  };

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remaining = secs % 60;
    return `${mins}:${remaining < 10 ? '0' : ''}${remaining}`;
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }} className="animate-fade-in">
      
      {/* 1. Start Test Screen */}
      {!testActive && !testResult && (
        <div className="glass" style={{ padding: '40px', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
          <div style={{
            display: 'inline-flex',
            backgroundColor: 'rgba(20, 184, 166, 0.15)',
            padding: '16px',
            borderRadius: '50%',
            color: 'var(--accent-secondary)',
            marginBottom: '20px'
          }}>
            <FileText size={40} />
          </div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '8px' }}>Practice Assessment Engine</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', maxWidth: '500px', margin: '0 auto 30px' }}>
            Boost your exam readiness scores by attempting curated mock test papers with instant feedback.
          </p>

          <div style={{
            maxWidth: '300px',
            margin: '0 auto 24px',
            textAlign: 'left'
          }}>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
              CHOOSE SUBJECT
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {['Mathematics', 'Science'].map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setSubject(sub)}
                  style={{
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    background: subject === sub ? 'rgba(99, 102, 241, 0.1)' : 'rgba(255, 255, 255, 0.02)',
                    borderColor: subject === sub ? 'var(--accent-primary)' : 'var(--border-color)',
                    color: 'var(--text-primary)',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'var(--transition-smooth)'
                  }}
                >
                  {sub}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleStartTest}
            className="btn btn-primary"
            style={{ padding: '14px 28px', fontSize: '1rem', fontWeight: '600' }}
          >
            Start Practice Test
          </button>
        </div>
      )}

      {/* 2. Active Test Screen */}
      {testActive && (
        <div className="glass" style={{ padding: '30px', borderRadius: 'var(--radius-md)' }}>
          {/* Active Test Header */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid var(--border-color)',
            paddingBottom: '16px',
            marginBottom: '24px'
          }}>
            <div>
              <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--accent-primary)', textTransform: 'uppercase' }}>
                {subject} Practice Exam
              </span>
              <h3 style={{ fontSize: '1.1rem', marginTop: '2px' }}>
                Question {currentQ + 1} of {activeQuestions.length}
              </h3>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'rgba(244, 63, 94, 0.1)',
              border: '1px solid rgba(244, 63, 94, 0.2)',
              borderRadius: '8px',
              padding: '8px 12px',
              color: 'var(--accent-coral)'
            }}>
              <Clock size={16} />
              <span style={{ fontFamily: 'monospace', fontWeight: 'bold' }}>{formatTime(timeLeft)}</span>
            </div>
          </div>

          {/* Question Text */}
          <div style={{ marginBottom: '24px' }}>
            <p style={{ fontSize: '1.1rem', fontWeight: '600', lineHeight: '1.4' }}>
              {activeQuestions[currentQ].q}
            </p>
          </div>

          {/* Options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '30px' }}>
            {activeQuestions[currentQ].options.map((option, idx) => {
              const isSelected = selectedAnswers[currentQ] === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleOptionSelect(idx)}
                  style={{
                    textAlign: 'left',
                    padding: '16px',
                    borderRadius: '10px',
                    border: '1px solid var(--border-color)',
                    background: isSelected ? 'rgba(99, 102, 241, 0.1)' : 'rgba(255, 255, 255, 0.02)',
                    borderColor: isSelected ? 'var(--accent-primary)' : 'var(--border-color)',
                    color: 'var(--text-primary)',
                    fontSize: '0.95rem',
                    cursor: 'pointer',
                    transition: 'var(--transition-smooth)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                  className="option-btn"
                >
                  <div style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    border: '2px solid var(--text-secondary)',
                    borderColor: isSelected ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    backgroundColor: isSelected ? 'var(--accent-primary)' : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '0.65rem',
                    fontWeight: 'bold'
                  }}>
                    {isSelected ? '✓' : ''}
                  </div>
                  <span>{option}</span>
                </button>
              );
            })}
          </div>

          {/* Nav Buttons */}
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <button
              disabled={currentQ === 0}
              onClick={() => setCurrentQ((prev) => prev - 1)}
              className="btn btn-secondary"
              style={{ padding: '10px 20px' }}
            >
              Previous
            </button>
            {currentQ < activeQuestions.length - 1 ? (
              <button
                disabled={selectedAnswers[currentQ] === undefined}
                onClick={() => setCurrentQ((prev) => prev + 1)}
                className="btn btn-secondary"
                style={{ padding: '10px 20px' }}
              >
                Next Question
              </button>
            ) : (
              <button
                disabled={selectedAnswers[currentQ] === undefined}
                onClick={handleTestSubmit}
                className="btn btn-primary"
                style={{ padding: '10px 20px' }}
              >
                Submit Test
              </button>
            )}
          </div>
        </div>
      )}

      {/* 3. Test Result Review Screen */}
      {testResult && (
        <div className="glass" style={{ padding: '30px', borderRadius: 'var(--radius-md)' }}>
          {/* Result Summary */}
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <div style={{
              display: 'inline-flex',
              backgroundColor: testResult.score >= 70 ? 'rgba(16, 185, 129, 0.15)' : 'rgba(244, 63, 94, 0.15)',
              padding: '16px',
              borderRadius: '50%',
              color: testResult.score >= 70 ? 'var(--accent-emerald)' : 'var(--accent-coral)',
              marginBottom: '16px'
            }}>
              <Award size={40} />
            </div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: '800' }}>Practice Test Completed</h2>
            <span style={{ fontSize: '2.5rem', fontWeight: '850', color: 'var(--accent-primary)', display: 'block', marginTop: '10px' }}>
              {testResult.score}%
            </span>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
              You answered {testResult.correct} out of {testResult.total} questions correctly.
            </p>
          </div>

          {/* Question Breakdown Details */}
          <div style={{ marginBottom: '30px' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '14px', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
              Question Review Sheet
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {activeQuestions.map((q, idx) => {
                const selected = selectedAnswers[idx];
                const isCorrect = selected === q.correct;
                return (
                  <div
                    key={idx}
                    style={{
                      padding: '16px',
                      borderRadius: '8px',
                      border: '1px solid var(--border-color)',
                      backgroundColor: 'rgba(255,255,255,0.01)',
                      borderColor: isCorrect ? 'rgba(16, 185, 129, 0.2)' : 'rgba(244, 63, 94, 0.2)'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <span style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>Question {idx + 1}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem' }}>
                        {isCorrect ? (
                          <>
                            <CheckCircle2 size={14} color="var(--accent-emerald)" />
                            <span style={{ color: 'var(--accent-emerald)', fontWeight: '600' }}>Correct</span>
                          </>
                        ) : (
                          <>
                            <XCircle size={14} color="var(--accent-coral)" />
                            <span style={{ color: 'var(--accent-coral)', fontWeight: '600' }}>Incorrect</span>
                          </>
                        )}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.92rem', marginBottom: '10px', color: 'var(--text-primary)' }}>{q.q}</p>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <div>Your Answer: <strong style={{ color: isCorrect ? 'var(--text-primary)' : 'var(--accent-coral)' }}>{q.options[selected]}</strong></div>
                      {!isCorrect && <div>Correct Answer: <strong style={{ color: 'var(--accent-emerald)' }}>{q.options[q.correct]}</strong></div>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <button
              onClick={handleStartTest}
              className="btn btn-primary"
              style={{ padding: '12px 24px', fontSize: '0.95rem' }}
            >
              Try Again
            </button>
          </div>
        </div>
      )}

      <style>{`
        .option-btn:hover {
          background-color: rgba(99, 102, 241, 0.04) !important;
          border-color: rgba(99, 102, 241, 0.2) !important;
        }
      `}</style>
    </div>
  );
}
