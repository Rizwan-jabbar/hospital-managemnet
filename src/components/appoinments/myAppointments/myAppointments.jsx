import React, { useState } from 'react';
import { getAppointments, getDoctors, getPatients, updateAppointment } from '../../../services/dataStore';
import loginUser from '../../../assets/data/loginUser';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import sampleAppointments from '../../../assets/data/appoinmentsData';

export default function MyAppointments() {
  const [filter, setFilter] = useState('All');
  const [timeFilter, setTimeFilter] = useState('All');

  // local appointments state so we can mark cancelled client-side
  const [appointments, setAppointments] = useState(getAppointments());
  const doctors = getDoctors();
  const patients = getPatients();

  // determine current user scope (read fresh from localStorage to stay up-to-date)
  const raw = typeof window !== 'undefined' ? localStorage.getItem('loginUser') : null;
  const user = raw ? JSON.parse(raw) : loginUser || null;

  const getPatientIdentifier = (u) => u?.patientId || u?.patientID || u?.userId || u?.id || null;
  const getDoctorIdentifier = (u) => u?.doctorId || u?.id || null;

  // show sample appointments for everyone (no user-scoped filtering)
  let filtered = appointments;
  const role = user?.role || "user";
  const doctorId = user?.doctorId || user?.id;
  const patientId = user?.patientId || user?.id;

  if (role === "doctor" || role === "assistant") {
    filtered = filtered.filter((a) => String(a.doctorId) === String(doctorId));
  } else if (role === "user") {
    filtered = filtered.filter((a) => String(a.patientId) === String(patientId));
  }

  // helper to normalize date string -> Date at midnight
  const toDate = (dateStr) => {
    const d = new Date(dateStr);
    d.setHours(0,0,0,0);
    return d;
  };

  const now = new Date();
  const today = toDate(now.toISOString().slice(0,10));

  // apply status filter first
  const statusFiltered = filtered
    .filter(app => app.status !== 'Cancelled')
    .filter(app => (filter === 'All' ? true : app.status === filter));

  // then apply time filter
  const displayed = statusFiltered.filter((app) => {
    if (timeFilter === 'All') return true;
    const ad = toDate(app.date);
    if (timeFilter === 'Today') {
      return ad.getTime() === today.getTime();
    }
    if (timeFilter === 'Week') {
      const weekAgo = new Date(today);
      weekAgo.setDate(weekAgo.getDate() - 7);
      return ad >= weekAgo && ad <= today;
    }
    if (timeFilter === 'Month') {
      const monthAgo = new Date(today);
      monthAgo.setDate(monthAgo.getDate() - 30);
      return ad >= monthAgo && ad <= today;
    }
    return true;
  });

  // cancel modal state
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [cancelOption, setCancelOption] = useState('Not needed');
  const [cancelMessage, setCancelMessage] = useState('');

  // prevent body scroll when modal is open; allow modal inner scrolling
  React.useEffect(() => {
    if (showCancelModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [showCancelModal]);

  // results navigation uses a dedicated page now

  function openCancelModal(a) {
    setSelectedAppointment(a);
    setCancelOption('Not needed');
    setCancelMessage('');
    setShowCancelModal(true);
  }

  function closeCancelModal() {
    setSelectedAppointment(null);
    setShowCancelModal(false);
  }

  function confirmCancel() {
    if (!selectedAppointment) return;
    const updated = updateAppointment(selectedAppointment.id, {
      status: 'Cancelled',
      cancelledAt: new Date().toISOString(),
      cancelledReason: cancelOption,
      cancelledMessage: cancelMessage,
    });
    setAppointments(updated);
    closeCancelModal();
  }

  function handlePay(a) {
    const updated = updateAppointment(a.id, { paymentStatus: "Paid" });
    setAppointments(updated);
  }

  return (
    <section className="page-section space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <span className="gradient-chip">Appointments</span>
        <h1 className="section-heading mb-2">My Appointments</h1>
        <p className="section-subtext">Timeline of every booking plus instant payment and cancellation controls. Filters stack to narrow results quickly.</p>
      </motion.div>

      <div className="mb-6 space-y-4 lg:space-y-0">
        {/* Desktop filter pill bar */}
        <div className="hidden lg:flex gap-3 items-center">
          <div className="flex gap-3">
            {['All','Pending','Booked','Completed'].map(s => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`px-4 py-2 rounded-lg transition ${filter===s? 'bg-blue-600 text-white shadow-md':'bg-gray-100 text-gray-700'}`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-3">
            <label className="sr-only" htmlFor="timeFilterDesktop">Time filter</label>
            <select
              id="timeFilterDesktop"
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value)}
              className="px-3 py-2 border rounded-md bg-white text-sm"
            >
              <option value="All">All</option>
              <option value="Today">Today</option>
              <option value="Week">Last 7 Days</option>
              <option value="Month">Last 30 Days</option>
            </select>
            <button
              onClick={() => { setFilter('All'); setTimeFilter('All'); }}
              className="px-4 py-2 bg-gray-100 text-sm rounded-md border"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Mobile condensed dropdown */}
        <div className="lg:hidden grid gap-3 sm:grid-cols-2">
          <label className="text-sm font-medium text-gray-700">
            Status
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="mt-1 w-full px-3 py-2 border rounded-md bg-white"
            >
              {['All','Pending','Booked','Completed'].map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium text-gray-700">
            Time
            <select
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value)}
              className="mt-1 w-full px-3 py-2 border rounded-md bg-white"
            >
              <option value="All">All</option>
              <option value="Today">Today</option>
              <option value="Week">Last 7 Days</option>
              <option value="Month">Last 30 Days</option>
            </select>
          </label>
          <button
            onClick={() => { setFilter('All'); setTimeFilter('All'); }}
            className="sm:col-span-2 px-4 py-2 bg-gray-900 text-white rounded-md"
          >
            Reset Filters
          </button>
        </div>
      </div>

      <div className="hidden md:block">
        <div className="glass-card overflow-x-auto frosted-table">
          <table className="w-full min-w-[720px]">
            <thead>
              <tr>
                <th className="p-4 text-left">Patient</th>
                <th className="p-4 text-left">Doctor</th>
                <th className="p-4 text-left">Date</th>
                <th className="p-4 text-left">Time</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-left">Payment</th>
                <th className="p-4 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {displayed.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-6 text-center text-gray-500">No appointments found</td>
                </tr>
              ) : (
                displayed.map(a => {
                  const doctor = doctors.find(d => d.id === a.doctorId);
                  const patient = patients.find(p => p.patientId === a.patientId);
                  return (
                    <tr key={a.id} className="border-t">
                      <td className="p-4">{patient ? patient.fullName : a.patientId}</td>
                      <td className="p-4">{doctor ? `Dr. ${doctor.firstName} ${doctor.lastName}` : a.doctorId}</td>
                      <td className="p-4">{a.date}</td>
                      <td className="p-4">{a.time}</td>
                      <td className="p-4">{a.status}</td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded text-xs ${a.paymentStatus === "Paid" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                          {a.paymentStatus || "Unpaid"}
                        </span>
                      </td>
                      <td className="p-4">
                        <Link to={`/appoinmentsList/${a.id}`} className="text-blue-600 hover:underline mr-3">View</Link>
                        <Link to={`/appointmentResults/${a.id}`} className="px-3 py-1 bg-green-600 text-white rounded-md text-sm mr-2 inline-block text-center">Results</Link>
                        {role === "user" && a.paymentStatus !== "Paid" && (
                          <button onClick={() => handlePay(a)} className="px-3 py-1 bg-indigo-600 text-white rounded-md text-sm mr-2">Pay Now</button>
                        )}
                        {a.status !== 'Cancelled' && a.status !== 'Completed' && (
                          <button onClick={() => openCancelModal(a)} className="px-3 py-1 bg-red-600 text-white rounded-md text-sm">Cancel</button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile list view */}
      <div className="md:hidden space-y-4">
        {displayed.length === 0 ? (
          <p className="text-center text-gray-500 bg-white rounded-2xl p-5 shadow">No appointments found</p>
        ) : (
          displayed.map((a) => {
            const doctor = doctors.find((d) => d.id === a.doctorId);
            const patient = patients.find((p) => p.patientId === a.patientId);
            return (
              <div key={a.id} className="bg-white rounded-2xl shadow p-4 border border-gray-100 space-y-3">
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>#{a.id}</span>
                  <span>{a.date} • {a.time}</span>
                </div>
                <div>
                  <p className="text-base font-semibold text-gray-900">{patient ? patient.fullName : a.patientId}</p>
                  <p className="text-sm text-gray-500">{doctor ? `Dr. ${doctor.firstName} ${doctor.lastName}` : a.doctorId}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${a.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : a.status === 'Pending' ? 'bg-amber-100 text-amber-700' : a.status === 'Booked' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}>
                    {a.status}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${a.paymentStatus === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {a.paymentStatus || 'Unpaid'}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link to={`/appoinmentsList/${a.id}`} className="flex-1 min-w-[120px] text-center px-3 py-2 border border-gray-200 rounded-lg text-blue-600">View</Link>
                  <Link to={`/appointmentResults/${a.id}`} className="flex-1 min-w-[120px] text-center px-3 py-2 bg-green-600 text-white rounded-lg">Results</Link>
                </div>
                <div className="flex flex-wrap gap-2">
                  {role === "user" && a.paymentStatus !== "Paid" && (
                    <button onClick={() => handlePay(a)} className="flex-1 min-w-[120px] px-3 py-2 bg-indigo-600 text-white rounded-lg text-sm">Pay Now</button>
                  )}
                  {a.status !== 'Cancelled' && a.status !== 'Completed' && (
                    <button onClick={() => openCancelModal(a)} className="flex-1 min-w-[120px] px-3 py-2 bg-red-600 text-white rounded-lg text-sm">Cancel</button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {showCancelModal && (
        <div className="fixed inset-0 bg-black/40 flex items-start justify-center z-50 overflow-y-auto">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6 mt-20 max-h-[80vh] overflow-auto">
            <h3 className="text-lg font-semibold mb-2">Cancel Appointment</h3>
            <p className="text-sm text-gray-600 mb-4">Select a reason and optionally add a short message explaining why you're cancelling.</p>

            <div className="mb-3">
              <label className="block text-sm font-medium mb-1">Reason</label>
              <div className="flex gap-2 flex-wrap">
                {['Not needed','Scheduling conflict','Medical emergency','Other'].map(opt => (
                  <label key={opt} className={`px-3 py-1 border rounded cursor-pointer ${cancelOption === opt ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700'}`}>
                    <input type="radio" name="cancelReason" checked={cancelOption === opt} onChange={() => setCancelOption(opt)} className="mr-2" />
                    {opt}
                  </label>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Message (optional)</label>
              <textarea value={cancelMessage} onChange={e => setCancelMessage(e.target.value)} placeholder="Describe briefly (optional)" className="w-full border rounded-md p-2 h-28" />
            </div>

            <div className="flex justify-end gap-3">
              <button onClick={closeCancelModal} className="px-4 py-2 border rounded-md">Close</button>
              <button onClick={confirmCancel} className="px-4 py-2 bg-red-600 text-white rounded-md">Confirm Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Results moved to a dedicated page: /appointmentResults/:id */}
    </section>
  );
}
