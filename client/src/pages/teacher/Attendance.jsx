import React from 'react';
import { ClipboardList, Users, UserCheck, UserX } from 'lucide-react';

export default function Attendance() {
  const students = [
    { id: "student123", name: "Rahul Sharma", emis: "student123", rate: 92.5, status: "Present" },
    { id: "student124", name: "Aarav Patel", emis: "emis_aarav", rate: 94.0, status: "Present" },
    { id: "student125", name: "Priya Singh", emis: "emis_priya", rate: 81.2, status: "Absent" },
    { id: "student126", name: "Ananya Das", emis: "emis_ananya", rate: 89.5, status: "Present" },
    { id: "student127", name: "Kabir Mehta", emis: "emis_kabir", rate: 95.0, status: "Leave" },
    { id: "student128", name: "Riya Verma", emis: "emis_riya", rate: 91.8, status: "Present" },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }} className="animate-fade-in">
      {/* Title */}
      <div>
        <h2 style={{ fontSize: '1.75rem', fontWeight: '800', fontFamily: 'var(--font-display)', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <ClipboardList size={28} color="var(--accent-secondary)" />
          Class Attendance Tracker
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
          Monitor daily attendance trends and identify students below critical thresholds.
        </p>
      </div>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
        <div className="glass" style={{ padding: '20px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ backgroundColor: 'rgba(20, 184, 166, 0.15)', padding: '12px', borderRadius: '12px' }}>
            <Users size={24} color="var(--accent-secondary)" />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', textTransform: 'uppercase' }}>Average Attendance</span>
            <span style={{ fontSize: '1.5rem', fontWeight: '800' }}>92.5%</span>
          </div>
        </div>

        <div className="glass" style={{ padding: '20px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.15)', padding: '12px', borderRadius: '12px' }}>
            <UserCheck size={24} color="var(--accent-emerald)" />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', textTransform: 'uppercase' }}>Present Today</span>
            <span style={{ fontSize: '1.5rem', fontWeight: '800' }}>38 / 42</span>
          </div>
        </div>

        <div className="glass" style={{ padding: '20px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ backgroundColor: 'rgba(244, 63, 94, 0.15)', padding: '12px', borderRadius: '12px' }}>
            <UserX size={24} color="var(--accent-coral)" />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', textTransform: 'uppercase' }}>Critical Alert (&lt;85%)</span>
            <span style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--accent-coral)' }}>1 Student</span>
          </div>
        </div>
      </div>

      {/* Student List Table */}
      <div className="glass" style={{ padding: '24px', borderRadius: 'var(--radius-md)' }}>
        <h3 style={{ fontSize: '1.1rem', marginBottom: '20px', fontWeight: '700' }}>Today's Student Roster</h3>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '500px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontSize: '0.82rem' }}>
                <th style={{ padding: '12px 16px' }}>Student Name</th>
                <th style={{ padding: '12px 16px' }}>EMIS ID</th>
                <th style={{ padding: '12px 16px' }}>Attendance Rate</th>
                <th style={{ padding: '12px 16px' }}>Today's Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id} style={{ borderBottom: '1px solid var(--border-color)', fontSize: '0.9rem', transition: 'var(--transition-smooth)' }} className="table-row-hover">
                  <td style={{ padding: '14px 16px', fontWeight: '600' }}>{student.name}</td>
                  <td style={{ padding: '14px 16px', color: 'var(--text-secondary)' }}>{student.emis}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontWeight: '700', color: student.rate < 85 ? 'var(--accent-coral)' : 'var(--text-primary)' }}>{student.rate}%</span>
                      <div style={{ width: '60px', height: '6px', backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '3px', overflow: 'hidden' }}>
                        <div style={{ width: `${student.rate}%`, height: '100%', backgroundColor: student.rate < 85 ? 'var(--accent-coral)' : 'var(--accent-secondary)' }} />
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    {student.status === "Present" && <span className="badge badge-success">Present</span>}
                    {student.status === "Absent" && <span className="badge badge-danger">Absent</span>}
                    {student.status === "Leave" && <span className="badge badge-warning">On Leave</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        .table-row-hover:hover {
          background-color: rgba(255, 255, 255, 0.02);
        }
      `}</style>
    </div>
  );
}
