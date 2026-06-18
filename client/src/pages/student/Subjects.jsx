import React, { useState } from 'react';
import { Book, CheckCircle, Circle, Play, FileText, Bookmark } from 'lucide-react';

export default function Subjects({ user }) {
  const [selectedSubject, setSelectedSubject] = useState('Mathematics');

  const subjectDetails = {
    "Mathematics": {
      teacher: "Mr. K. Sharma",
      chapters: [
        { id: 1, title: "Quadratic Equations", status: "completed", resources: 4 },
        { id: 2, title: "Arithmetic Progressions", status: "completed", resources: 3 },
        { id: 3, title: "Trigonometric Identities", status: "completed", resources: 5 },
        { id: 4, title: "Coordinate Geometry", status: "in-progress", resources: 3 },
        { id: 5, title: "Surface Areas and Volumes", status: "locked", resources: 2 }
      ],
      description: "Covers algebraic foundations, trigonometry, analytic geometry, and basic calculus outlines."
    },
    "Science": {
      teacher: "Mrs. S. Gupta",
      chapters: [
        { id: 1, title: "Chemical Reactions and Equations", status: "completed", resources: 4 },
        { id: 2, title: "Acids, Bases and Salts", status: "completed", resources: 3 },
        { id: 3, title: "Life Processes", status: "completed", resources: 6 },
        { id: 4, title: "Light - Reflection and Refraction", status: "in-progress", resources: 4 },
        { id: 5, title: "Carbon and its Compounds", status: "locked", resources: 5 }
      ],
      description: "Introductory studies in organic chemistry, cell biology, optics, and metabolic mechanisms."
    },
    "English": {
      teacher: "Miss L. D'Souza",
      chapters: [
        { id: 1, title: "Active and Passive Voice", status: "completed", resources: 2 },
        { id: 2, title: "Reading Comprehension Analysis", status: "completed", resources: 5 },
        { id: 3, title: "Creative Writing Foundations", status: "completed", resources: 3 },
        { id: 4, title: "Literature: The Merchant of Venice", status: "in-progress", resources: 6 },
        { id: 5, title: "Grammar & Vocabulary Mastery", status: "locked", resources: 2 }
      ],
      description: "Advanced literary analysis, vocabulary development, and essay composition skills."
    },
    "Computer Science": {
      teacher: "Mr. P. Verma",
      chapters: [
        { id: 1, title: "Introduction to HTML & CSS", status: "completed", resources: 5 },
        { id: 2, title: "JavaScript Control Structures", status: "completed", resources: 6 },
        { id: 3, title: "Relational Database Basics & SQL", status: "completed", resources: 4 },
        { id: 4, title: "Python Basics and Operations", status: "in-progress", resources: 5 },
        { id: 5, title: "Networking & Security Outlines", status: "locked", resources: 3 }
      ],
      description: "Introductory computer logic, web page construction, programming paradigms, and datasets."
    }
  };

  const progress = user?.subjectProgress || [
    { subject: "Mathematics", progress: 82 },
    { subject: "Science", progress: 78 },
    { subject: "English", progress: 85 },
    { subject: "Computer Science", progress: 95 }
  ];

  const activeSubData = subjectDetails[selectedSubject] || subjectDetails["Mathematics"];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 2fr', gap: '24px' }} className="animate-fade-in subjects-layout">
      
      {/* Left Column: Subjects list card */}
      <div className="glass" style={{ padding: '20px', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 'bold', marginBottom: '4px' }}>Course Directory</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Choose a course to check chapters status.</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {progress.map((sub) => (
            <button
              key={sub.subject}
              onClick={() => setSelectedSubject(sub.subject)}
              style={{
                background: selectedSubject === sub.subject ? 'rgba(99,102,241,0.08)' : 'rgba(255,255,255,0.01)',
                border: '1px solid var(--border-color)',
                borderColor: selectedSubject === sub.subject ? 'var(--accent-primary)' : 'var(--border-color)',
                borderRadius: '12px',
                padding: '16px',
                cursor: 'pointer',
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transition: 'var(--transition-smooth)'
              }}
              className="sub-select-btn"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  padding: '8px',
                  borderRadius: '8px',
                  backgroundColor: 'rgba(255,255,255,0.03)',
                  color: selectedSubject === sub.subject ? 'var(--accent-primary)' : 'var(--text-secondary)'
                }}>
                  <Book size={18} />
                </div>
                <div>
                  <span style={{ fontSize: '0.92rem', fontWeight: '600', display: 'block', color: 'var(--text-primary)' }}>
                    {sub.subject}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    Progress: {sub.progress}%
                  </span>
                </div>
              </div>
              <div style={{
                height: '24px',
                width: '24px',
                borderRadius: '50%',
                border: '2px solid rgba(255,255,255,0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.7rem',
                fontWeight: 'bold',
                backgroundColor: 'rgba(0,0,0,0.1)'
              }}>
                {sub.progress >= 100 ? '✓' : ''}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right Column: Chapter list details */}
      <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* Detail Header */}
        <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: '800' }}>{selectedSubject}</h2>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Instructor: <strong style={{ color: 'var(--text-primary)' }}>{activeSubData.teacher}</strong>
            </span>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '8px' }}>
            {activeSubData.description}
          </p>
        </div>

        {/* Chapters Section */}
        <div>
          <h3 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '14px', color: 'var(--text-primary)' }}>
            Course Chapter Checklist
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {activeSubData.chapters.map((ch) => (
              <div
                key={ch.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '14px 18px',
                  borderRadius: '10px',
                  border: '1px solid var(--border-color)',
                  backgroundColor: ch.status === 'in-progress' ? 'rgba(99,102,241,0.03)' : 'rgba(255,255,255,0.01)',
                  borderColor: ch.status === 'in-progress' ? 'rgba(99,102,241,0.2)' : 'var(--border-color)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  {ch.status === 'completed' ? (
                    <CheckCircle size={20} color="var(--accent-secondary)" />
                  ) : ch.status === 'in-progress' ? (
                    <Bookmark size={20} color="var(--accent-amber)" />
                  ) : (
                    <Circle size={20} color="var(--text-muted)" />
                  )}
                  <div>
                    <span style={{
                      fontSize: '0.92rem',
                      fontWeight: '600',
                      color: ch.status === 'locked' ? 'var(--text-secondary)' : 'var(--text-primary)',
                      textDecoration: ch.status === 'completed' ? 'line-through' : 'none',
                      opacity: ch.status === 'locked' ? 0.6 : 1
                    }}>
                      Chapter {ch.id}: {ch.title}
                    </span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', marginTop: '2px' }}>
                      {ch.resources} Interactive resources & study guides loaded.
                    </span>
                  </div>
                </div>

                <div>
                  {ch.status === 'completed' ? (
                    <button className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.75rem' }}>
                      Review Notes
                    </button>
                  ) : ch.status === 'in-progress' ? (
                    <button className="btn btn-accent" style={{ padding: '6px 12px', fontSize: '0.75rem', display: 'flex', gap: '4px' }}>
                      <Play size={12} fill="white" />
                      Resume
                    </button>
                  ) : (
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Locked</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .sub-select-btn:hover {
          background-color: rgba(99, 102, 241, 0.04) !important;
          border-color: rgba(99, 102, 241, 0.2) !important;
        }
        @media (max-width: 900px) {
          .subjects-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
