import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../services/api';
import { GraduationCap, ArrowRight, UserPlus, Info } from 'lucide-react';

export default function SignUp() {
  const [formData, setFormData] = useState({
    name: '',
    role: 'student',
    emis: '',
    password: '',
    confirmPassword: '',
    aadhaar: '',
    mobile: '',
    classLevel: '10-A'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRoleChange = (role) => {
    setFormData({ ...formData, role });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.emis.trim().length === 0) {
      setError('EMIS / Registration ID is required');
      return;
    }

    if (formData.aadhaar && formData.aadhaar.length !== 12) {
      setError('Aadhaar must be exactly 12 digits');
      return;
    }

    if (formData.mobile && formData.mobile.length < 10) {
      setError('Mobile number must be at least 10 digits');
      return;
    }

    setLoading(true);
    try {
      const response = await api.register(formData);
      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));
      
      // Notify custom event to refresh application state
      window.dispatchEvent(new Event('authChange'));
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'An error occurred during registration');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="glass auth-container animate-fade-in-up">
        {/* Header Logo */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{
            display: 'inline-flex',
            backgroundColor: 'rgba(99, 102, 241, 0.15)',
            padding: '12px',
            borderRadius: '16px',
            border: '1px solid rgba(99, 102, 241, 0.3)',
            marginBottom: '12px'
          }}>
            <GraduationCap size={32} color="var(--accent-primary)" />
          </div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: '800', fontFamily: 'var(--font-display)' }}>
            Create Account
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '4px' }}>
            Join the EduVision Smart Learning Network
          </p>
        </div>

        {error && (
          <div style={{
            backgroundColor: 'rgba(244, 63, 94, 0.15)',
            border: '1px solid var(--accent-coral)',
            borderRadius: '8px',
            color: 'var(--accent-coral)',
            padding: '10px 14px',
            fontSize: '0.82rem',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <Info size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Role selector */}
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: '500' }}>
              I AM REGISTERING AS A
            </label>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '10px',
              backgroundColor: 'rgba(255, 255, 255, 0.02)',
              padding: '4px',
              borderRadius: '8px',
              border: '1px solid var(--border-color)'
            }}>
              <button
                type="button"
                onClick={() => handleRoleChange('student')}
                style={{
                  padding: '10px',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '0.85rem',
                  fontFamily: 'var(--font-display)',
                  backgroundColor: formData.role === 'student' ? 'var(--bg-tertiary)' : 'transparent',
                  color: formData.role === 'student' ? 'var(--text-primary)' : 'var(--text-secondary)',
                  transition: 'var(--transition-smooth)',
                  border: formData.role === 'student' ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid transparent'
                }}
              >
                Student
              </button>
              <button
                type="button"
                onClick={() => handleRoleChange('teacher')}
                style={{
                  padding: '10px',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '0.85rem',
                  fontFamily: 'var(--font-display)',
                  backgroundColor: formData.role === 'teacher' ? 'var(--bg-tertiary)' : 'transparent',
                  color: formData.role === 'teacher' ? 'var(--text-primary)' : 'var(--text-secondary)',
                  transition: 'var(--transition-smooth)',
                  border: formData.role === 'teacher' ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid transparent'
                }}
              >
                Teacher
              </button>
            </div>
          </div>

          {/* Full Name */}
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
              Full Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="e.g. Rahul Sharma"
              value={formData.name}
              onChange={handleChange}
              className="input-glass"
              required
            />
          </div>

          {/* EMIS / Register ID */}
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
              {formData.role === 'student' ? 'EMIS Student ID' : 'Teacher ID / EMIS ID'}
            </label>
            <input
              type="text"
              name="emis"
              placeholder={formData.role === 'student' ? "e.g. student123" : "e.g. teacher123"}
              value={formData.emis}
              onChange={handleChange}
              className="input-glass"
              required
            />
          </div>

          {/* Class Grade */}
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
              {formData.role === 'student' ? 'Grade / Standard' : 'Assigned Class Section'}
            </label>
            <input
              type="text"
              name="classLevel"
              placeholder="e.g. 10-A"
              value={formData.classLevel}
              onChange={handleChange}
              className="input-glass"
              required
            />
          </div>

          {/* Aadhaar (12-digit) */}
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
              Aadhaar Card Number (12 digits)
            </label>
            <input
              type="text"
              name="aadhaar"
              maxLength={12}
              placeholder="e.g. 123456789012"
              value={formData.aadhaar}
              onChange={handleChange}
              className="input-glass"
            />
          </div>

          {/* Mobile (10-digit) */}
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
              Mobile Number (10 digits)
            </label>
            <input
              type="tel"
              name="mobile"
              maxLength={10}
              placeholder="e.g. 9876543210"
              value={formData.mobile}
              onChange={handleChange}
              className="input-glass"
            />
          </div>

          {/* Passwords */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                Password
              </label>
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                className="input-glass"
                required
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                Confirm
              </label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="input-glass"
                required
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
            style={{
              padding: '14px',
              fontSize: '1rem',
              fontWeight: '600',
              display: 'flex',
              gap: '8px',
              marginTop: '10px'
            }}
          >
            {loading ? 'Registering...' : 'Sign Up'}
            <ArrowRight size={18} />
          </button>
        </form>

        <div style={{
          textAlign: 'center',
          marginTop: '24px',
          fontSize: '0.85rem',
          color: 'var(--text-secondary)'
        }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--accent-primary)', fontWeight: '600', textDecoration: 'none' }}>
            Log In
          </Link>
        </div>
      </div>
    </div>
  );
}
