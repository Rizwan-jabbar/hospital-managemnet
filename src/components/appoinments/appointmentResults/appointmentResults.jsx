import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { getAppointments, getDoctors, getPatients } from '../../../services/dataStore';

export default function AppointmentResults() {
  const { id } = useParams();
  const appt = getAppointments().find(a => String(a.id) === String(id)) || { id };
  const doctor = getDoctors().find(d => d.id === appt.doctorId) || {};
  const patient = getPatients().find(p => p.patientId === appt.patientId) || {};

  // Dummy records to display on the results page
  const dummyRecords = [
    { type: 'Medicine', text: 'Amoxicillin 500mg, 3 times a day for 7 days', createdAt: new Date().toISOString(), url: null },
    { type: 'X-Ray', text: 'Chest X-Ray shows clear lungs. No infiltrates.', createdAt: new Date().toISOString(), url: 'https://example.com/dummy-xray.jpg' },
    { type: 'Note', text: 'Follow-up after 2 weeks. Monitor symptoms.', createdAt: new Date().toISOString(), url: null }
  ];

  function handlePrint() {
    if (typeof window !== 'undefined') window.print();
  }

  return (
    <section className="page-section max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <span className="gradient-chip">Clinical Output</span>
          <h2 className="section-heading mb-0">Appointment Results</h2>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={handlePrint} className="gradient-button">Print</button>
          <Link to="/myAppointments" className="floating-badge">Back</Link>
        </div>
      </div>

      <div className="printable-area space-y-4">
        <div className="glass-card p-4">
          <div className="text-sm text-gray-600">Appointment ID: {appt.id}</div>
          <div className="mt-2">Patient: <strong>{patient.fullName || appt.patientId || 'Unknown'}</strong></div>
          <div>Doctor: <strong>{doctor.firstName ? `Dr. ${doctor.firstName} ${doctor.lastName}` : appt.doctorName || appt.doctorId || 'Unknown'}</strong></div>
          <div className="text-sm text-gray-600">When: {appt.date || '-'} {appt.time || ''}</div>
        </div>

        <div className="space-y-3">
          {dummyRecords.map((r, i) => (
            <div key={i} className="glass-card p-4">
              <div className="font-medium">{r.type}</div>
              <div className="text-sm text-gray-700 mt-1">{r.text}</div>
              {r.url && (
                <div className="mt-2">
                  <a href={r.url} target="_blank" rel="noreferrer" className="text-blue-600 underline">View Attachment</a>
                </div>
              )}
              <div className="text-xs text-gray-400 mt-2">{new Date(r.createdAt).toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
