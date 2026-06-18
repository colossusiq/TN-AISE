import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
// Public pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
// Student pages
import StudentDashboard from './pages/student/Dashboard';
import QuizAssessment from './pages/student/QuizAssessment';
import Subjects from './pages/student/Subjects';
import Homework from './pages/student/Homework';
import Practice from './pages/student/Practice';
import Career from './pages/student/Career';
import AITutor from './pages/student/AITutor';
import SmartLearning from './pages/student/SmartLearning';
// Teacher pages
import TeacherDashboard from './pages/teacher/Dashboard';
import Attendance from './pages/teacher/Attendance';
import HomeworkCompletion from './pages/teacher/HomeworkCompletion';
import LearningGapAnalysis from './pages/teacher/LearningGapAnalysis';
import Planner from './pages/teacher/Planner';
import QuestionGenerator from './pages/teacher/QuestionGenerator';
import WorksheetGenerator from './pages/teacher/WorksheetGenerator';
import Evaluation from './pages/teacher/Evaluation';
import Alerts from './pages/teacher/Alerts';

function getUser() {
  try {
    return JSON.parse(localStorage.getItem('user')) || null;
  } catch {
    return null;
  }
}

const ComingSoon = ({ title }) => (
  <div className="glass" style={{ padding: '40px', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
    <h2 style={{ fontSize: '2rem', marginBottom: '10px' }} className="gradient-text">{title}</h2>
    <p style={{ color: 'var(--text-secondary)' }}>This AI-powered educational module is currently under development. Stay tuned!</p>
  </div>
);

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState(getUser());

  useEffect(() => {
    const handler = () => setUser(getUser());
    window.addEventListener('authChange', handler);
    return () => window.removeEventListener('authChange', handler);
  }, []);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.dispatchEvent(new Event('authChange'));
  };

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={user ? <Navigate to="/dashboard" replace /> : <Landing />} />
        <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Login />} />
        <Route path="/signup" element={user ? <Navigate to="/dashboard" replace /> : <SignUp />} />

        {/* Protected Routes Wrapper */}
        <Route 
          path="/*" 
          element={
            user ? (
              <div className="app-layout">
                <Sidebar user={user} isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
                <div className="content-wrapper">
                  <Navbar user={user} toggleSidebar={toggleSidebar} logout={handleLogout} />
                  <main className="main-content">
                    <Routes>
                      {/* Dashboards */}
                      <Route path="/dashboard" element={user.role === 'teacher' ? <TeacherDashboard /> : <StudentDashboard />} />
                      
                      {/* Student Routes */}
                      <Route path="/quiz-assessment" element={<QuizAssessment />} />
                      <Route path="/subjects" element={<Subjects />} />
                      <Route path="/homework" element={<Homework />} />
                      <Route path="/practice-tests" element={<Practice />} />
                      <Route path="/career-guidance" element={<Career />} />
                      <Route path="/ai-tutor" element={<AITutor />} />
                      <Route path="/smart-learning" element={<SmartLearning />} />
                      <Route path="/communication-coach" element={<ComingSoon title="AI Communication Coach" />} />
                      <Route path="/digital-portfolio" element={<ComingSoon title="Digital Portfolio & Student ID" />} />
                      <Route path="/skill-development" element={<ComingSoon title="Skill Development Hub" />} />

                      {/* Teacher Routes */}
                      <Route path="/attendance" element={<Attendance />} />
                      <Route path="/homework-completion" element={<HomeworkCompletion />} />
                      <Route path="/learning-gap" element={<LearningGapAnalysis />} />
                      <Route path="/ai-lesson-planner" element={<Planner />} />
                      <Route path="/ai-question-generator" element={<QuestionGenerator />} />
                      <Route path="/ai-worksheet-generator" element={<WorksheetGenerator />} />
                      <Route path="/ai-evaluation" element={<Evaluation />} />
                      <Route path="/student-risk-alerts" element={<Alerts />} />
                      
                      {/* Fallback */}
                      <Route path="*" element={<Navigate to="/dashboard" replace />} />
                    </Routes>
                  </main>
                </div>
              </div>
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
      </Routes>
    </Router>
  );
}

