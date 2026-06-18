import React, { useState } from 'react';
import { Compass, GraduationCap, ArrowRight, Code, Shield, Cpu, BookOpen, Star } from 'lucide-react';

export default function Career() {
  const [stage, setStage] = useState(1); // 1: Welcome, 2: Interest Form, 3: Recommendations
  const [answers, setAnswers] = useState({
    interest: 'tech', // 'tech' | 'science' | 'humanities' | 'creative'
    workstyle: 'coding', // 'coding' | 'experimenting' | 'writing' | 'drawing'
    environment: 'office' // 'office' | 'lab' | 'anywhere'
  });

  const careerData = {
    tech: {
      title: "AI & Software Engineer",
      match: "98% Match",
      icon: Code,
      desc: "Develop advanced algorithms, scale microservices, and design machine learning systems that automate processes globally.",
      subjects: ["Advanced Mathematics", "Computer Science", "Physics"],
      roadmap: [
        { step: "1", title: "Learn Programming Foundations", detail: "Master Python, JavaScript, and data structures." },
        { step: "2", title: "Earn a Computer Science Degree", detail: "Focus on algorithms, databases, and operating systems." },
        { step: "3", title: "Specialize in AI / Cloud Systems", detail: "Take certifications in Kubernetes, TensorFlow, and backend architectures." }
      ]
    },
    science: {
      title: "Biotechnology Researcher",
      match: "95% Match",
      icon: Cpu,
      desc: "Conduct biochemical molecular analysis, study genomic datasets, and engineer medical vaccine technologies.",
      subjects: ["Chemistry", "Biology", "Bio-Mathematics"],
      roadmap: [
        { step: "1", title: "Master Laboratory Core Skills", detail: "Understand organic chemistry processes and DNA isolation." },
        { step: "2", title: "Earn a Degree in Biotech / Genetics", detail: "Study structural genomics, bioinformatics, and immunology." },
        { step: "3", title: "Conduct Post-Grad Lab Research", detail: "Author research papers and intern at clinical trial institutions." }
      ]
    },
    creative: {
      title: "UI/UX & Product Architect",
      match: "90% Match",
      icon: Star,
      desc: "Design aesthetic interfaces, direct product brand strategies, and optimize human-computer user interfaces.",
      subjects: ["English", "Creative Arts", "Web Development"],
      roadmap: [
        { step: "1", title: "Learn Design Foundations", detail: "Master typography, color theory, and Figma design layouts." },
        { step: "2", title: "Build an Visual Design Portfolio", detail: "Case studies of web page and mobile application redesigns." },
        { step: "3", title: "Graduate in Digital Design / HCI", detail: "Study human factors engineering and cognitive psychology." }
      ]
    }
  };

  const handleInterestSelect = (interest) => {
    setAnswers({ ...answers, interest });
  };

  const activeCareer = careerData[answers.interest] || careerData.tech;

  return (
    <div style={{ maxWidth: '850px', margin: '0 auto' }} className="animate-fade-in">
      
      {/* Stage 1: Welcome Screen */}
      {stage === 1 && (
        <div className="glass" style={{ padding: '40px', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
          <div style={{
            display: 'inline-flex',
            backgroundColor: 'rgba(99, 102, 241, 0.15)',
            padding: '16px',
            borderRadius: '50%',
            color: 'var(--accent-primary)',
            marginBottom: '20px'
          }}>
            <Compass size={42} />
          </div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '8px' }}>Career Hub & Guidance Counselor</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', maxWidth: '520px', margin: '0 auto 30px' }}>
            Map your academic profile, strengths, and personal interests to discover custom career roadmaps and subject focus paths.
          </p>
          <button
            onClick={() => setStage(2)}
            className="btn btn-primary"
            style={{ padding: '14px 28px', fontSize: '1rem', fontWeight: '600', display: 'flex', gap: '8px', margin: '0 auto' }}
          >
            Start Career Discovery Assessment
            <ArrowRight size={18} />
          </button>
        </div>
      )}

      {/* Stage 2: Assessment Questionnaire */}
      {stage === 2 && (
        <div className="glass" style={{ padding: '30px', borderRadius: 'var(--radius-md)' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '20px' }}>Discovery Questionnaire</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '30px' }}>
            
            {/* Question 1 */}
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '8px', fontWeight: '600' }}>
                1. WHICH CORE AREA EXCITES YOU THE MOST?
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '10px' }}>
                {[
                  { key: 'tech', label: 'Tech & Software' },
                  { key: 'science', label: 'Biotech & Science' },
                  { key: 'creative', label: 'Creative & UI Design' }
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleInterestSelect(item.key)}
                    style={{
                      padding: '14px',
                      borderRadius: '8px',
                      border: '1px solid var(--border-color)',
                      background: answers.interest === item.key ? 'rgba(99, 102, 241, 0.1)' : 'rgba(255, 255, 255, 0.02)',
                      borderColor: answers.interest === item.key ? 'var(--accent-primary)' : 'var(--border-color)',
                      color: 'var(--text-primary)',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'var(--transition-smooth)'
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Question 2 */}
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '8px', fontWeight: '600' }}>
                2. WHAT ACTIVITY CAN YOU SPEND HOURS DOING HAPPILY?
              </label>
              <select
                value={answers.workstyle}
                onChange={(e) => setAnswers({ ...answers, workstyle: e.target.value })}
                className="input-glass"
                style={{ backgroundColor: 'var(--bg-primary)' }}
              >
                <option value="coding">Writing computer code or logic equations</option>
                <option value="experimenting">Analyzing lab tests or solving chemistry riddles</option>
                <option value="drawing">Sketching digital layouts or wireframing designs</option>
              </select>
            </div>

            {/* Question 3 */}
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '8px', fontWeight: '600' }}>
                3. WHERE DO YOU PREFER TO WORK?
              </label>
              <select
                value={answers.environment}
                onChange={(e) => setAnswers({ ...answers, environment: e.target.value })}
                className="input-glass"
                style={{ backgroundColor: 'var(--bg-primary)' }}
              >
                <option value="office">High-tech corporate workspaces</option>
                <option value="lab">Research laboratories or university centers</option>
                <option value="anywhere">Remote / Cafe workspace flexibility</option>
              </select>
            </div>

          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <button onClick={() => setStage(1)} className="btn btn-secondary">
              Back
            </button>
            <button
              onClick={() => setStage(3)}
              className="btn btn-primary"
              style={{ display: 'flex', gap: '6px' }}
            >
              Analyze Answers
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Stage 3: Recommendation Results */}
      {stage === 3 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }} className="animate-fade-in">
          
          {/* Top Recommendation Summary */}
          <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  padding: '10px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(99, 102, 241, 0.15)',
                  color: 'var(--accent-primary)'
                }}>
                  <activeCareer.icon size={24} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: '800' }}>{activeCareer.title}</h3>
                  <span style={{ fontSize: '0.8rem', color: 'var(--accent-secondary)', fontWeight: '600' }}>
                    {activeCareer.match} Compatibility
                  </span>
                </div>
              </div>
              <span className="badge badge-success">Top Recommendation</span>
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.5', marginBottom: '18px' }}>
              {activeCareer.desc}
            </p>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {activeCareer.subjects.map((sub, idx) => (
                <span key={idx} className="badge badge-primary" style={{ textTransform: 'none', fontSize: '0.75rem' }}>
                  Recommended: {sub}
                </span>
              ))}
            </div>
          </div>

          {/* Development Roadmap Timeline */}
          <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-md)' }}>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '20px' }}>Professional Roadmap Path</h4>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'relative' }}>
              
              {/* Vertical line connector */}
              <div style={{
                position: 'absolute',
                left: '19px',
                top: '20px',
                bottom: '20px',
                width: '2px',
                backgroundColor: 'rgba(255,255,255,0.05)',
                zIndex: 1
              }} />

              {activeCareer.roadmap.map((step) => (
                <div key={step.step} style={{ display: 'flex', gap: '16px', position: 'relative', zIndex: 10 }}>
                  {/* Circular step badge */}
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--bg-tertiary)',
                    border: '2px solid var(--accent-primary)',
                    color: 'var(--text-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    flexShrink: 0
                  }}>
                    {step.step}
                  </div>
                  <div>
                    <h5 style={{ fontSize: '0.95rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                      {step.title}
                    </h5>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: '1.4' }}>
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}

            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <button onClick={() => setStage(2)} className="btn btn-secondary" style={{ padding: '12px 24px' }}>
              Re-take Assessment
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
