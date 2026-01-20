import React, { useMemo } from "react";
import { motion } from "framer-motion";
import {
    FaPhone,
    FaEnvelope,
    FaUser,
    FaCalendarAlt,
    FaNotesMedical,
    FaMapMarkerAlt,
    FaHeartbeat,
    FaTint,
    FaClipboardList,
    FaUserMd,
} from "react-icons/fa";
import MyAppointments from "../../appoinments/myAppointments/myAppointments.jsx";
import { useParams } from "react-router-dom";

// Dummy data used until dynamic data wiring is available
const patients = [
    {
        patientId: "PT-001",
        fullName: "Amaan Khan",
        photo: "https://picsum.photos/200?patient",
        doctor: "DR-001",
        age: 29,
        bloodGroup: "O+",
        recordStatus: "Active",
        visitStatus: "Follow-up",
        fatherName: "Imran Khan",
        gender: "Male",
        dob: "12 Jan 1997",
        cnic: "35202-1234567-8",
        maritalStatus: "Married",
        mobile: "+92 300 1234567",
        email: "amaan.khan@example.com",
        address: "34 Garden Street",
        city: "Lahore",
        emergencyName: "Sara Khan",
        emergencyRelation: "Wife",
        emergencyNumber: "+92 321 9876543",
        alternateMobile: "+92 300 7654321",
        admitted: "No",
        insurance: "Alpha Health",
        paymentStatus: "Cleared",
        bp: "120/80",
        weight: "78 kg",
        height: "178 cm",
        allergies: "Peanuts",
        chronicDiseases: "Hypertension",
        pastHistory: "Asthma",
        surgeryHistory: "Appendectomy (2018)",
        familyHistory: "Diabetes",
        medicines: "Amlodipine",
        dosage: "5mg daily",
        visitId: "VIS-9082",
        visitDate: "10 Jan 2026",
        department: "Cardiology",
        reason: "Routine Checkup",
        totalBill: "PKR 5,000",
    },
];

const doctors = [
    { id: "DR-001", firstName: "Sana", lastName: "Rashid" },
    { id: "DR-002", firstName: "Omar", lastName: "Farooq" },
];

const appointments = [
    {
        id: "APT-2001",
        patientId: "PT-001",
        doctorId: "DR-001",
        date: "05 Jan 2026",
        time: "09:30 AM",
        status: "Completed",
    },
    {
        id: "APT-2007",
        patientId: "PT-001",
        doctorId: "DR-002",
        date: "15 Jan 2026",
        time: "01:15 PM",
        status: "Pending",
    },
    {
        id: "APT-2010",
        patientId: "PT-001",
        doctorId: "DR-001",
        date: "28 Jan 2026",
        time: "11:00 AM",
        status: "Booked",
    },
];

const SectionCard = ({ title, icon: Icon, badge, children, className = "" }) => (
    <section className={`bg-white rounded-3xl shadow-lg p-4 sm:p-6 border border-slate-100 w-full ${className}`}>
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <h3 className="text-xl font-semibold text-slate-900 flex items-center gap-2">
                {Icon ? <Icon className="text-indigo-500" /> : null}
                {title}
            </h3>
            {badge}
        </div>
        <div className="mt-5">{children}</div>
    </section>
);

function UserProfile({ patientId: propPatientId }) {
    const { id: paramId } = useParams() || {};
    const resolvedPatientId = propPatientId || paramId || patients[0]?.patientId;

    const patient = useMemo(
        () => patients.find((p) => p.patientId === resolvedPatientId) || patients[0],
        [resolvedPatientId]
    );

    const patientAppointments = useMemo(
        () => appointments.filter((a) => a.patientId === patient.patientId),
        [patient.patientId]
    );

    const patientDoctor = useMemo(
        () => doctors.find((d) => d.id === patient.doctor) || null,
        [patient.doctor]
    );

    const totalAppointments = patientAppointments.length + 1;
    const quickStats = useMemo(
        () => [
            { label: "Age", value: patient.age ? `${patient.age} yrs` : "—", icon: FaCalendarAlt },
            { label: "Blood", value: patient.bloodGroup || "—", icon: FaTint },
            { label: "Visits", value: totalAppointments, icon: FaClipboardList },
            { label: "Status", value: patient.recordStatus || patient.visitStatus || "On File", icon: FaHeartbeat },
        ],
        [patient.age, patient.bloodGroup, patient.recordStatus, patient.visitStatus, totalAppointments]
    );

    const personalInfo = [
        { label: "Father / Husband", value: patient.fatherName },
        { label: "Gender", value: patient.gender },
        { label: "Age / DOB", value: `${patient.age || "—"} / ${patient.dob || "—"}` },
        { label: "CNIC", value: patient.cnic },
        { label: "Blood Group", value: patient.bloodGroup },
        { label: "Marital Status", value: patient.maritalStatus },
    ];

    const emergencyInfo = [
        { label: "Emergency Contact", value: `${patient.emergencyName || "—"} (${patient.emergencyRelation || "—"})` },
        { label: "Emergency Number", value: patient.emergencyNumber },
        { label: "Alternate Mobile", value: patient.alternateMobile },
        { label: "Admitted", value: patient.admitted },
        { label: "Insurance", value: patient.insurance },
        { label: "Payment Status", value: patient.paymentStatus },
    ];

    const medicalVitals = [
        { label: "BP", value: patient.bp },
        { label: "Weight", value: patient.weight },
        { label: "Height", value: patient.height },
        { label: "Allergies", value: patient.allergies },
        { label: "Chronic Diseases", value: patient.chronicDiseases },
        { label: "Past History", value: patient.pastHistory },
        { label: "Surgery History", value: patient.surgeryHistory },
        { label: "Family History", value: patient.familyHistory },
        { label: "Current Medicines", value: patient.medicines },
        { label: "Dosage", value: patient.dosage },
    ];

    const statusBadge = patient.visitStatus || patient.recordStatus || "Active";
    const fullAddress = patient.address ? `${patient.address}${patient.city ? `, ${patient.city}` : ""}` : null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 py-6 sm:py-8 px-4 sm:px-6"
        >
            <div className="max-w-6xl mx-auto space-y-8">
                <motion.div
                    className="grid gap-6 xl:gap-8 lg:grid-cols-[320px,1fr] xl:grid-cols-[360px,1fr]"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <div className="space-y-6">
                        <motion.div
                            className="relative bg-white/90 backdrop-blur rounded-3xl shadow-xl p-6 flex flex-col items-center text-center"
                            whileHover={{ translateY: -4 }}
                        >
                            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl" />
                            <div className="relative mt-6">
                                <img
                                    src={patient.photo}
                                    alt={patient.fullName}
                                    className="w-36 h-36 rounded-3xl object-cover border-4 border-white shadow-lg"
                                />
                            </div>
                            <h2 className="mt-4 text-2xl font-semibold text-slate-900">{patient.fullName}</h2>
                            <p className="text-sm text-slate-500">ID: {patient.patientId}</p>
                            <span className="mt-3 inline-flex items-center gap-2 px-4 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium">
                                <FaUserMd className="text-indigo-500" /> {patientDoctor ? `Dr. ${patientDoctor.firstName} ${patientDoctor.lastName}` : "Unassigned"}
                            </span>

                            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                                {quickStats.map(({ label, value, icon: Icon }) => (
                                    <div key={label} className="border border-slate-100 rounded-2xl p-4 text-left bg-slate-50/60">
                                        <p className="text-xs uppercase tracking-wide text-slate-500 flex items-center gap-2">
                                            <Icon className="text-indigo-500" /> {label}
                                        </p>
                                        <p className="text-lg font-semibold text-slate-900 mt-1">{value || "—"}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-6 w-full space-y-3 text-left text-sm">
                                <p className="flex items-center gap-2 text-slate-600"><FaPhone className="text-indigo-500" /> {patient.mobile || "Not shared"}</p>
                                <p className="flex items-center gap-2 text-slate-600"><FaEnvelope className="text-indigo-500" /> {patient.email || "Not shared"}</p>
                                <p className="flex items-center gap-2 text-slate-600">
                                    <FaMapMarkerAlt className="text-indigo-500" />
                                    {fullAddress || "No address"}
                                </p>
                            </div>

                            <div className="mt-4 flex w-full flex-col sm:flex-row gap-3">
                                {patient.mobile && (
                                    <a
                                        href={`tel:${patient.mobile}`}
                                        className="flex-1 min-w-[120px] text-center px-4 py-2 rounded-2xl border border-indigo-200 text-indigo-700 hover:bg-indigo-50 transition"
                                    >
                                        Call
                                    </a>
                                )}
                                {patient.email && (
                                    <a
                                        href={`mailto:${patient.email}`}
                                        className="flex-1 min-w-[120px] text-center px-4 py-2 rounded-2xl bg-indigo-600 text-white hover:bg-indigo-700 transition"
                                    >
                                        Email
                                    </a>
                                )}
                            </div>
                        </motion.div>
                    </div>

                    <motion.div className="space-y-6">
                        <div className="grid gap-6 lg:grid-cols-2">
                            <SectionCard
                                title="Patient Details"
                                icon={FaUser}
                                badge={<span className="px-4 py-1 rounded-full text-sm bg-emerald-50 text-emerald-700 font-medium">{statusBadge}</span>}
                            >
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {personalInfo.map(({ label, value }) => (
                                        <div key={label} className="border border-slate-100 rounded-2xl p-4 bg-slate-50/70">
                                            <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
                                            <p className="text-base font-semibold text-slate-900 mt-1">{value || "Not provided"}</p>
                                        </div>
                                    ))}
                                </div>
                            </SectionCard>

                            <SectionCard title="Emergency & Coverage" icon={FaPhone}>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {emergencyInfo.map(({ label, value }) => (
                                        <div key={label} className="border border-slate-100 rounded-2xl p-4 bg-white">
                                            <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
                                            <p className="text-base font-semibold text-slate-900 mt-1">{value || "Not provided"}</p>
                                        </div>
                                    ))}
                                </div>
                            </SectionCard>
                        </div>

                        <SectionCard title="Medical Summary" icon={FaNotesMedical}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {medicalVitals.map(({ label, value }) => (
                                    <div key={label} className="border border-slate-100 rounded-2xl p-4 bg-slate-50">
                                        <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
                                        <p className="text-base font-semibold text-slate-900 mt-1">{value || "Not recorded"}</p>
                                    </div>
                                ))}
                            </div>
                        </SectionCard>

                        <SectionCard
                            title="Appointments"
                            icon={FaCalendarAlt}
                            badge={<span className="text-sm text-slate-500">Total: <strong>{totalAppointments}</strong></span>}
                        >
                            <div className="space-y-4">
                                <motion.div
                                    className="p-4 border border-slate-100 rounded-2xl flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                >
                                    <div>
                                        <p className="text-sm text-slate-500">Visit ID: {patient.visitId} • {patient.visitDate}</p>
                                        <p className="font-semibold text-slate-900">{patient.department} — {patient.reason}</p>
                                        <p className="text-sm text-slate-500">Doctor: {patientDoctor ? `Dr. ${patientDoctor.firstName} ${patientDoctor.lastName}` : "—"}</p>
                                        <p className="text-sm text-slate-500">Status: <span className="font-semibold text-slate-900">{patient.visitStatus || "—"}</span></p>
                                    </div>
                                    <div className="text-left sm:text-right">
                                        <p className="text-sm text-slate-500">Total Bill</p>
                                        <p className="text-xl font-semibold text-slate-900">{patient.totalBill || "—"}</p>
                                    </div>
                                </motion.div>

                                <div className="overflow-x-auto">
                                    {patientAppointments.length > 0 ? (
                                        <div className="flex gap-4 pb-2 min-w-max snap-x snap-mandatory">
                                            {patientAppointments.map((a) => {
                                                const doc = doctors.find((d) => d.id === a.doctorId);
                                                const statusColor =
                                                    a.status === "Completed"
                                                        ? "bg-emerald-100 text-emerald-800"
                                                        : a.status === "Pending"
                                                        ? "bg-amber-100 text-amber-800"
                                                        : a.status === "Booked"
                                                        ? "bg-blue-100 text-blue-800"
                                                        : "bg-slate-100 text-slate-800";
                                                return (
                                                    <motion.div
                                                        key={a.id}
                                                        className="p-4 border border-slate-100 rounded-2xl flex flex-col gap-3 min-w-[240px] max-w-xs shrink-0 bg-white snap-start"
                                                        whileHover={{ scale: 1.01 }}
                                                    >
                                                        <div>
                                                            <p className="font-semibold text-slate-900">{a.date} • {a.time}</p>
                                                            <p className="text-sm text-slate-600">{doc ? `Dr. ${doc.firstName} ${doc.lastName}` : "Doctor"}</p>
                                                        </div>
                                                        <div className="flex items-center justify-between text-sm">
                                                            <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${statusColor}`}>{a.status}</span>
                                                            <p className="text-slate-500">Appt ID: {a.id}</p>
                                                        </div>
                                                    </motion.div>
                                                );
                                            })}
                                        </div>
                                    ) : (
                                        <p className="text-sm text-slate-500">No other appointments found.</p>
                                    )}
                                </div>

                                <div className="border-t border-dashed border-slate-200 pt-5">
                                    <h4 className="font-semibold text-slate-900 mb-3">All Appointments</h4>
                                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                        <MyAppointments />
                                    </motion.div>
                                </div>
                            </div>
                        </SectionCard>
                    </motion.div>
                </motion.div>
            </div>
        </motion.div>
    );
}

export default UserProfile;