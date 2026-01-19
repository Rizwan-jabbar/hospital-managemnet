import React, { useState, useMemo, useEffect } from 'react';
import { addAppointment, getDoctors, getPatients, nextAppointmentId } from '../../../services/dataStore';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUser, FaCalendarAlt, FaClock, FaStethoscope, FaPaperPlane } from 'react-icons/fa';
import loginUser from '../../../assets/data/loginUser';

export default function BookAppointment(){
  const [form, setForm] = useState({ patientId: '', doctorId: '', date: '', time: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(null);
  const doctors = getDoctors();
  const patients = getPatients();
  const role = loginUser?.role || "user";

  useEffect(() => {
    if (role === "user" && loginUser?.patientId) {
      setForm((prev) => ({ ...prev, patientId: loginUser.patientId }));
    }
    if ((role === "doctor" || role === "assistant") && loginUser?.doctorId) {
      setForm((prev) => ({ ...prev, doctorId: loginUser.doctorId }));
    }
  }, [role]);

  const sampleTimes = useMemo(() => ['09:00','09:30','10:00','10:30','11:00','11:30','13:00','13:30','14:00','15:00'], []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors(prev => ({ ...prev, [e.target.name]: null }));
  };

  const validate = () => {
    const err = {};
    if (!form.patientId || form.patientId.trim().length < 3) err.patientId = 'Enter a valid Patient ID';
    if (!form.doctorId) err.doctorId = 'Please select a doctor';
    if (!form.date) err.date = 'Choose a date';
    if (!form.time) err.time = 'Choose a time';
    return err;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (Object.keys(err).length) { setErrors(err); return; }
    setSubmitting(true);

    // simulate network request
    await new Promise(r => setTimeout(r, 700));

    setSubmitting(false);
    const doctorName = doctors.find(d => d.id.toString() === form.doctorId.toString())?.firstName || 'Doctor';
    const newAppointment = {
      id: nextAppointmentId(),
      patientId: form.patientId,
      doctorId: Number(form.doctorId),
      date: form.date,
      time: form.time,
      status: "Pending",
      fee: doctors.find(d => d.id.toString() === form.doctorId.toString())?.consultationFee || 0,
      paymentStatus: "Unpaid",
      createdByRole: role,
    };
    addAppointment(newAppointment);
    setSuccess({ ...newAppointment, doctorName });
    setForm({ patientId: role === "user" ? loginUser?.patientId || "" : '', doctorId: (role === "doctor" || role === "assistant") ? loginUser?.doctorId || "" : '', date: '', time: '' });
  };

  return (
    <section className="page-section max-w-4xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <span className="gradient-chip">Appointment Desk</span>
          <h1 className="section-heading">Book New Appointment</h1>
          <p className="section-subtext">Smart routing ensures each request reaches the right doctor. Dummy data persists locally so you can iterate freely.</p>
        </div>
        <motion.div whileHover={{ scale: 1.05 }} className="floating-badge">
          <FaStethoscope /> <span className="hidden sm:inline">Request</span>
        </motion.div>
      </motion.div>

      <motion.form onSubmit={handleSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-6 space-y-4">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="relative block">
            <span className="absolute left-3 top-3 text-gray-400"><FaUser /></span>
            <input name="patientId" value={form.patientId} onChange={handleChange} placeholder="Patient ID (e.g. P-1001)" className="pl-10 w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-200" disabled={role === "user"} />
            {errors.patientId && <p className="text-red-500 text-sm mt-1">{errors.patientId}</p>}
          </label>

          <label className="relative block">
            <span className="absolute left-3 top-3 text-gray-400"><FaStethoscope /></span>
            <select name="doctorId" value={form.doctorId} onChange={handleChange} className="pl-10 w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-200" disabled={role === "doctor" || role === "assistant"}>
              <option value="">Select doctor</option>
              {doctors.map(d => <option key={d.id} value={d.id}>Dr. {d.firstName} {d.lastName} — {d.specialization}</option>)}
            </select>
            {errors.doctorId && <p className="text-red-500 text-sm mt-1">{errors.doctorId}</p>}
          </label>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <label className="relative block">
            <span className="absolute left-3 top-3 text-gray-400"><FaCalendarAlt /></span>
            <input type="date" name="date" value={form.date} onChange={handleChange} className="pl-10 w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-200" />
            {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date}</p>}
          </label>

          <label className="relative block">
            <span className="absolute left-3 top-3 text-gray-400"><FaClock /></span>
            <input type="time" name="time" value={form.time} onChange={handleChange} className="pl-10 w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-200" />
            {errors.time && <p className="text-red-500 text-sm mt-1">{errors.time}</p>}
          </label>
        </div>

        {/* Suggested times */}
        <div className="mb-2">
          <div className="text-sm text-gray-600 mb-2">Suggested times</div>
          <div className="flex flex-wrap gap-2">
            {sampleTimes.map(t => (
              <motion.button key={t} type="button" onClick={() => setForm(prev => ({ ...prev, time: t }))} whileHover={{ scale: 1.03 }} className={`px-3 py-1 rounded-full border ${form.time === t ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
                {t}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row items-start justify-between gap-4">
          <div className="flex-1">
            <div className="text-sm text-gray-500">Available doctors shown from demo data.</div>
          </div>
          <div>
            <button type="submit" disabled={submitting} className={`gradient-button inline-flex items-center gap-2 ${submitting ? 'opacity-70 pointer-events-none' : ''}`}>
              <FaPaperPlane /> {submitting ? 'Requesting...' : 'Request Appointment'}
            </button>
          </div>
        </div>
        
        {/* Live preview */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 bg-gray-50 p-4 rounded-lg border">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold">P</div>
            <div>
              <div className="text-xs text-gray-500">Patient</div>
              <div className="font-semibold">{form.patientId || '—'}</div>
            </div>
            <div className="ml-auto text-right">
              <div className="text-xs text-gray-500">When</div>
              <div className="font-semibold">{form.date || '—'} {form.time || ''}</div>
            </div>
          </div>
          <div className="mt-3 border-t pt-3 text-sm text-gray-600">
            Doctor: {doctors.find(d => d.id.toString() === form.doctorId?.toString()) ? `Dr. ${doctors.find(d => d.id.toString() === form.doctorId?.toString()).firstName} ${doctors.find(d => d.id.toString() === form.doctorId?.toString()).lastName}` : '—'}
          </div>
        </motion.div>
      </motion.form>

      <AnimatePresence>
        {success && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mt-6 bg-green-50 border border-green-200 rounded-2xl p-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold">✓</div>
              <div>
                <div className="font-semibold">Appointment Requested</div>
                <div className="text-sm text-gray-600">{`Patient ${success.patientId} — with Dr. ${success.doctorName} on ${success.date} at ${success.time}`}</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
