import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../services/api';
import { 
  GraduationCap, Info, Lock, KeyRound, Smartphone, 
  QrCode, ArrowRight, ShieldCheck, RefreshCw, Camera 
} from 'lucide-react';

export default function Login() {
  const [activeTab, setActiveTab] = useState('emis'); // 'emis' | 'aadhaar' | 'mobile' | 'qr'
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // EMIS Form State
  const [emisId, setEmisId] = useState('');
  const [password, setPassword] = useState('');

  // Aadhaar State
  const [aadhaar, setAadhaar] = useState('');
  const [aadhaarOtp, setAadhaarOtp] = useState('');
  const [aadhaarStep, setAadhaarStep] = useState(1); // 1: Aadhaar Input, 2: OTP Input
  const [aadhaarChallenge, setAadhaarChallenge] = useState('');
  const [countdown, setCountdown] = useState(60);

  // Mobile State
  const [mobile, setMobile] = useState('');
  const [mobileOtp, setMobileOtp] = useState('');
  const [mobileStep, setMobileStep] = useState(1); // 1: Number Input, 2: OTP Input
  const [mobileChallenge, setMobileChallenge] = useState('');

  // QR Code State
  const [scanning, setScanning] = useState(false);
  const [qrSuccess, setQrSuccess] = useState(false);

  // Countdown timer for OTP
  useEffect(() => {
    let timer;
    if ((aadhaarStep === 2 || mobileStep === 2) && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [aadhaarStep, mobileStep, countdown]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setError('');
    // Reset secondary states
    setAadhaarStep(1);
    setMobileStep(1);
    setScanning(false);
    setQrSuccess(false);
  };

  const handleLoginSuccess = (response) => {
    localStorage.setItem('token', response.token);
    localStorage.setItem('user', JSON.stringify(response.user));
    
    // Dispatch auth state event
    window.dispatchEvent(new Event('authChange'));
    navigate('/dashboard');
  };

  // 1. EMIS Login Submission
  const handleEmisSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await api.loginEmis(emisId, password);
      handleLoginSuccess(response);
    } catch (err) {
      setError(err.message || 'Login failed. Check credentials.');
    } finally {
      setLoading(false);
    }
  };

  // 2. Aadhaar Request & Verify
  const handleAadhaarRequest = async (e) => {
    e.preventDefault();
    setError('');
    if (aadhaar.length !== 12) {
      setError('Please enter a valid 12-digit Aadhaar number');
      return;
    }
    setLoading(true);
    try {
      const response = await api.loginAadhaarRequest(aadhaar);
      setAadhaarChallenge(response.challengeId);
      setAadhaarStep(2);
      setCountdown(60);
    } catch (err) {
      setError(err.message || 'Aadhaar login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleAadhaarVerify = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await api.loginAadhaarVerify(aadhaar, aadhaarOtp);
      handleLoginSuccess(response);
    } catch (err) {
      setError(err.message || 'OTP Verification failed');
    } finally {
      setLoading(false);
    }
  };

  // 3. Mobile Request & Verify
  const handleMobileRequest = async (e) => {
    e.preventDefault();
    setError('');
    if (mobile.length !== 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    setLoading(true);
    try {
      const response = await api.loginMobileRequest(mobile);
      setMobileChallenge(response.challengeId);
      setMobileStep(2);
      setCountdown(60);
    } catch (err) {
      setError(err.message || 'Mobile OTP request failed');
    } finally {
      setLoading(false);
    }
  };

  const handleMobileVerify = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await api.loginMobileVerify(mobile, mobileOtp);
      handleLoginSuccess(response);
    } catch (err) {
      setError(err.message || 'OTP Verification failed');
    } finally {
      setLoading(false);
    }
  };

  // 4. QR Student Card Simulation
  const handleQrMockScan = async (role) => {
    setError('');
    setScanning(true);
    setQrSuccess(false);

    // Simulate standard camera scan delay
    setTimeout(async () => {
      try {
        const payload = role === 'student' ? 'student123' : 'teacher123';
        const response = await api.loginQr(payload);
        setQrSuccess(true);
        setScanning(false);
        setTimeout(() => {
          handleLoginSuccess(response);
        }, 800);
      } catch (err) {
        setScanning(false);
        setError(err.message || 'QR code scan failed');
      }
    }, 1500);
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
            EduVision
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '4px' }}>
            Smart Unified Login Portal
          </p>
        </div>

        {/* Auth Tab Switching */}
        <div className="auth-tabs">
          <button 
            type="button" 
            onClick={() => handleTabChange('emis')}
            className={`auth-tab-btn ${activeTab === 'emis' ? 'active' : ''}`}
          >
            EMIS ID
          </button>
          <button 
            type="button" 
            onClick={() => handleTabChange('aadhaar')}
            className={`auth-tab-btn ${activeTab === 'aadhaar' ? 'active' : ''}`}
          >
            Aadhaar
          </button>
          <button 
            type="button" 
            onClick={() => handleTabChange('mobile')}
            className={`auth-tab-btn ${activeTab === 'mobile' ? 'active' : ''}`}
          >
            Mobile OTP
          </button>
          <button 
            type="button" 
            onClick={() => handleTabChange('qr')}
            className={`auth-tab-btn ${activeTab === 'qr' ? 'active' : ''}`}
          >
            QR Card
          </button>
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

        {/* Tab CONTENT 1: EMIS ID */}
        {activeTab === 'emis' && (
          <form onSubmit={handleEmisSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                EMIS ID / Email Address
              </label>
              <input
                type="text"
                placeholder="e.g. student123 or student@gmail.com"
                value={emisId}
                onChange={(e) => setEmisId(e.target.value)}
                className="input-glass"
                required
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-glass"
                  required
                />
              </div>
            </div>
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
              {loading ? 'Authenticating...' : 'Sign In with EMIS'}
              <ArrowRight size={18} />
            </button>
          </form>
        )}

        {/* Tab CONTENT 2: Aadhaar */}
        {activeTab === 'aadhaar' && (
          <div>
            {aadhaarStep === 1 ? (
              <form onSubmit={handleAadhaarRequest} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                    12-Digit Aadhaar Card Number
                  </label>
                  <input
                    type="text"
                    maxLength={12}
                    placeholder="Enter Aadhaar ID (demo: 123456789012)"
                    value={aadhaar}
                    onChange={(e) => setAadhaar(e.target.value.replace(/\D/g, ''))}
                    className="input-glass"
                    required
                  />
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px', display: 'block' }}>
                    A verification link will verify biometric registers.
                  </span>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary"
                  style={{ padding: '14px', fontSize: '1rem', fontWeight: '600' }}
                >
                  {loading ? 'Requesting OTP...' : 'Send Aadhaar OTP'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleAadhaarVerify} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Enter Aadhaar OTP
                    </label>
                    <span style={{ fontSize: '0.8rem', color: 'var(--accent-primary)', fontWeight: '600' }}>
                      {countdown > 0 ? `00:${countdown < 10 ? '0' : ''}${countdown}` : 'Expired'}
                    </span>
                  </div>
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="Enter 6-digit OTP (demo: 123456)"
                    value={aadhaarOtp}
                    onChange={(e) => setAadhaarOtp(e.target.value.replace(/\D/g, ''))}
                    className="input-glass"
                    required
                  />
                  <div style={{
                    marginTop: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.78rem',
                    color: 'var(--accent-secondary)'
                  }}>
                    <ShieldCheck size={14} />
                    <span>Demo Hint: Enter 123456 to bypass SMS code check</span>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '10px' }}>
                  <button
                    type="button"
                    onClick={() => setAadhaarStep(1)}
                    className="btn btn-secondary"
                    style={{ padding: '12px' }}
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary"
                    style={{ padding: '12px' }}
                  >
                    {loading ? 'Verifying...' : 'Verify & Sign In'}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Tab CONTENT 3: Mobile OTP */}
        {activeTab === 'mobile' && (
          <div>
            {mobileStep === 1 ? (
              <form onSubmit={handleMobileRequest} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                    Registered Mobile Number
                  </label>
                  <input
                    type="tel"
                    maxLength={10}
                    placeholder="Enter 10-digit number (demo: 9876543210 or 9988776655)"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                    className="input-glass"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary"
                  style={{ padding: '14px', fontSize: '1rem', fontWeight: '600' }}
                >
                  {loading ? 'Sending OTP...' : 'Send Mobile OTP'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleMobileVerify} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      Enter 6-Digit OTP
                    </label>
                    <span style={{ fontSize: '0.8rem', color: 'var(--accent-primary)', fontWeight: '600' }}>
                      {countdown > 0 ? `00:${countdown < 10 ? '0' : ''}${countdown}` : 'Expired'}
                    </span>
                  </div>
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="Enter 6-digit OTP (demo: 123456)"
                    value={mobileOtp}
                    onChange={(e) => setMobileOtp(e.target.value.replace(/\D/g, ''))}
                    className="input-glass"
                    required
                  />
                  <div style={{
                    marginTop: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.78rem',
                    color: 'var(--accent-secondary)'
                  }}>
                    <ShieldCheck size={14} />
                    <span>Demo Hint: Enter 123456 to bypass SMS code check</span>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '10px' }}>
                  <button
                    type="button"
                    onClick={() => setMobileStep(1)}
                    className="btn btn-secondary"
                    style={{ padding: '12px' }}
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary"
                    style={{ padding: '12px' }}
                  >
                    {loading ? 'Verifying...' : 'Verify & Sign In'}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Tab CONTENT 4: QR Card */}
        {activeTab === 'qr' && (
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{
              width: '200px',
              height: '200px',
              margin: '0 auto',
              borderRadius: '16px',
              border: '2px dashed var(--border-color)',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'rgba(0, 0, 0, 0.2)'
            }}>
              {/* Scan Line Animation */}
              {scanning && (
                <div style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  height: '4px',
                  backgroundColor: 'var(--accent-secondary)',
                  boxShadow: '0 0 10px var(--accent-secondary)',
                  zIndex: 10,
                  animation: 'scan 2s infinite linear'
                }} />
              )}

              {qrSuccess ? (
                <div style={{ color: 'var(--accent-secondary)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }} className="animate-fade-in">
                  <ShieldCheck size={48} />
                  <span style={{ fontSize: '0.85rem', fontWeight: '600' }}>QR Code Verified!</span>
                </div>
              ) : scanning ? (
                <div style={{ color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                  <Camera size={40} className="text-glow-teal" />
                  <span style={{ fontSize: '0.78rem' }}>Scanning for card QR...</span>
                </div>
              ) : (
                <div style={{ color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                  <QrCode size={48} />
                  <span style={{ fontSize: '0.75rem' }}>Align student card inside frame</span>
                </div>
              )}
            </div>

            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Scan the QR code printed on your EduVision Student ID card to sign in instantly.
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '10px'
            }}>
              <button
                type="button"
                onClick={() => handleQrMockScan('student')}
                disabled={scanning || qrSuccess}
                className="btn btn-secondary"
                style={{ fontSize: '0.8rem', display: 'flex', gap: '6px' }}
              >
                <QrCode size={14} />
                Scan Student QR
              </button>
              <button
                type="button"
                onClick={() => handleQrMockScan('teacher')}
                disabled={scanning || qrSuccess}
                className="btn btn-secondary"
                style={{ fontSize: '0.8rem', display: 'flex', gap: '6px' }}
              >
                <QrCode size={14} />
                Scan Teacher QR
              </button>
            </div>
          </div>
        )}

        {/* Bottom Switch Link */}
        <div style={{
          textAlign: 'center',
          marginTop: '30px',
          fontSize: '0.85rem',
          color: 'var(--text-secondary)'
        }}>
          Don't have an account?{' '}
          <Link to="/signup" style={{ color: 'var(--accent-primary)', fontWeight: '600', textDecoration: 'none' }}>
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}
