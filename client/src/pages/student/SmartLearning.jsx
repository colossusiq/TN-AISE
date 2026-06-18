import React, { useState } from 'react';
import { Cpu, CheckCircle, PlayCircle, Lock, BookOpen, ChevronRight, Award } from 'lucide-react';

export default function SmartLearning() {
  const [activeSubject, setActiveSubject] = useState('Mathematics');

  const roadmapData = {
    Mathematics: [
      { id: 1, title: "Foundation: Introduction to Quadratic Curves", type: "video", duration: "12 mins", status: "completed" },
      { id: 2, title: "Self-Review: Factoring Quadratic Polynomials", type: "reading", duration: "20 mins", status: "completed" },
      { id: 3, title: "AI Active Practice: Completing the Square", type: "exercise", duration: "15 mins", status: "active" },
      { id: 4, title: "Homework Evaluation: Vertex Formula Application", type: "homework", duration: "30 mins", status: "locked" },
      { id: 5, title: "Milestone: Unit 1 Equations Mastery Test", type: "assessment", duration: "45 mins", status: "locked" }
    ],
    Science: [
      { id: 1, title: "Foundation: Chloroplast Structure & Light Capture", type: "video", duration: "15 mins", status: "completed" },
      { id: 2, title: "Self-Review: Cellular Respiration Cycles", type: "reading", duration: "25 mins", status: "completed" },
      { id: 3, title: "AI Active Practice: Photosynthesis Equations", type: "exercise", duration: "15 mins", status: "active" },
      { id: 4, title: "Homework Evaluation: Plants vs Animal Cell Metabolic Rates", type: "homework", duration: "30 mins", status: "locked" },
      { id: 5, title: "Milestone: Biology Bio-Energy Mastery Test", type: "assessment", duration: "45 mins", status: "locked" }
    ]
  };

  const steps = roadmapData[activeSubject] || roadmapData.Mathematics;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }} className="animate-fade-in">
      
      {/* Configuration Header */}
      <div className="glass" style={{
        padding: '24px',
        borderRadius: 'var(--radius-md)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <h3 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Cpu size={20} color="var(--accent-primary)" />
            AI Smart Learning Path
          </h3>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
            Follow your personalized learning path generated dynamically based on performance gaps.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          {['Mathematics', 'Science'].map((sub) => (
            <button
              key={sub}
              onClick={() => setActiveSubject(sub)}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                border: '1px solid var(--border-color)',
                backgroundColor: activeSubject === sub ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                borderColor: activeSubject === sub ? 'var(--accent-primary)' : 'var(--border-color)',
                color: 'var(--text-primary)',
                fontWeight: '600',
                fontSize: '0.8rem',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)'
              }}
            >
              {sub}
            </button>
          ))}
        </div>
      </div>

      {/* Checklist Checkpoints Path */}
      <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-md)' }}>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative' }}>
          
          {/* Vertical path progress bar line */}
          <div style={{
            position: 'absolute',
            left: '23px',
            top: '20px',
            bottom: '20px',
            width: '2px',
            backgroundColor: 'rgba(255,255,255,0.04)',
            zIndex: 1
          }} />

          {steps.map((step) => {
            const isCompleted = step.status === 'completed';
            const isActive = step.status === 'active';
            const isLocked = step.status === 'locked';

            return (
              <div
                key={step.id}
                style={{
                  display: 'flex',
                  gap: '16px',
                  alignItems: 'flex-start',
                  position: 'relative',
                  zIndex: 10,
                  opacity: isLocked ? 0.6 : 1
                }}
              >
                {/* Checkpoint icon indicator */}
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  backgroundColor: isCompleted ? 'rgba(20, 184, 166, 0.1)' : isActive ? 'rgba(99, 102, 241, 0.15)' : 'var(--bg-tertiary)',
                  border: '2px solid',
                  borderColor: isCompleted ? 'var(--accent-secondary)' : isActive ? 'var(--accent-primary)' : 'var(--border-color)',
                  color: isCompleted ? 'var(--accent-secondary)' : isActive ? 'var(--accent-primary)' : 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  flexShrink: 0,
                  boxShadow: isActive ? 'var(--shadow-indigo)' : 'none'
                }}>
                  {isCompleted ? <CheckCircle size={20} /> : step.id}
                </div>

                {/* Info and action panel */}
                <div style={{
                  flex: 1,
                  padding: '14px 18px',
                  borderRadius: '12px',
                  border: '1px solid var(--border-color)',
                  backgroundColor: isActive ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.1)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '10px'
                }}>
                  <div>
                    <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', fontWeight: 'bold' }}>
                      {step.type} • {step.duration}
                    </span>
                    <h4 style={{
                      fontSize: '0.95rem',
                      fontWeight: '600',
                      color: isLocked ? 'var(--text-secondary)' : 'var(--text-primary)',
                      marginTop: '2px'
                    }}>
                      {step.title}
                    </h4>
                  </div>

                  <div>
                    {isCompleted ? (
                      <span className="badge badge-success" style={{ fontSize: '0.65rem' }}>Completed</span>
                    ) : isActive ? (
                      <button className="btn btn-accent" style={{
                        padding: '6px 12px',
                        fontSize: '0.75rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}>
                        <PlayCircle size={12} fill="white" />
                        Start Now
                      </button>
                    ) : (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)' }}>
                        <Lock size={12} />
                        <span style={{ fontSize: '0.72rem' }}>Locked</span>
                      </div>
                    )}
                  </div>
                </div>

              </div>
            );
          })}

        </div>
      </div>

    </div>
  );
}
