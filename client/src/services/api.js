const API_BASE = 'http://localhost:5000/api';

const getHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
};

export const api = {
  // Auth endpoints
  register: async (userData) => {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Registration failed');
    return data;
  },

  loginEmis: async (emis, password) => {
    const res = await fetch(`${API_BASE}/auth/login-emis`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ emis, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Login failed');
    return data;
  },

  loginAadhaarRequest: async (aadhaar) => {
    const res = await fetch(`${API_BASE}/auth/login-aadhaar-request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ aadhaar }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Aadhaar lookup failed');
    return data;
  },

  loginAadhaarVerify: async (aadhaar, otp) => {
    const res = await fetch(`${API_BASE}/auth/login-aadhaar-verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ aadhaar, otp }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Verification failed');
    return data;
  },

  loginMobileRequest: async (mobile) => {
    const res = await fetch(`${API_BASE}/auth/login-mobile-request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mobile }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Mobile lookup failed');
    return data;
  },

  loginMobileVerify: async (mobile, otp) => {
    const res = await fetch(`${API_BASE}/auth/login-mobile-verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mobile, otp }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Verification failed');
    return data;
  },

  loginQr: async (qrPayload) => {
    const res = await fetch(`${API_BASE}/auth/login-qr`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ qrPayload }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'QR Verification failed');
    return data;
  },

  getMe: async () => {
    const res = await fetch(`${API_BASE}/auth/me`, {
      method: 'GET',
      headers: getHeaders(),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Session validation failed');
    return data;
  },

  // AI Tool Endpoints
  generateLessonPlan: async (planData) => {
    const res = await fetch(`${API_BASE}/ai/lesson-planner`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(planData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to generate lesson plan');
    return data;
  },

  generateQuestionPaper: async (paperData) => {
    const res = await fetch(`${API_BASE}/ai/question-paper`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(paperData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to generate question paper');
    return data;
  },

  generateWorksheet: async (sheetData) => {
    const res = await fetch(`${API_BASE}/ai/worksheet`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(sheetData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to generate worksheet');
    return data;
  },

  evaluateWork: async (evalData) => {
    const res = await fetch(`${API_BASE}/ai/evaluate`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(evalData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to evaluate answer');
    return data;
  },

  tutorChat: async (chatMessages, category) => {
    const res = await fetch(`${API_BASE}/ai/tutor-chat`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ messages: chatMessages, category }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Tutor response error');
    return data;
  }
};
