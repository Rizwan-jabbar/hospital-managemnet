import { motion } from "framer-motion";
import { FaPhoneAlt, FaHeartbeat, FaUserMd, FaIdCard } from "react-icons/fa";
import { getDoctors, getPatients } from "../../../services/dataStore";
import { Link } from "react-router-dom";
import loginUser from "../../../assets/data/loginUser";

export default function PatientList() {
  const role = loginUser?.role || "user";
  const doctors = getDoctors();
  const patients = getPatients();

  const doctorId = loginUser?.doctorId || loginUser?.id;
  const patientId = loginUser?.patientId || loginUser?.id;

  const visiblePatients = patients.filter((p) => {
    const pDoctorId = p.doctorId || p.doctor;
    if (role === "super-admin") return true;
    if (role === "doctor" || role === "assistant") return String(pDoctorId) === String(doctorId);
    if (role === "user") return String(p.patientId) === String(patientId);
    return true;
  });

  const summaryCards = [
    { label: "Total Patients", value: visiblePatients.length, accent: "text-indigo-600" },
    {
      label: "Active Records",
      value: visiblePatients.filter((p) => p.recordStatus === "Active").length,
      accent: "text-emerald-600",
    },
    {
      label: "Upcoming Visits",
      value: visiblePatients.filter((p) => ["Pending", "Booked"].includes(p.visitStatus)).length,
      accent: "text-sky-600",
    },
  ];

  return (
    <section className="page-section space-y-8">
      <div>
        <span className="gradient-chip">Patient Intelligence</span>
        <h1 className="section-heading">Patient Records</h1>
        <p className="section-subtext">
          Smart overview of every patient tied to your workspace. Filtered automatically by role so doctors, assistants,
          and patients only see what matters to them.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {summaryCards.map((card) => (
          <div key={card.label} className="glass-card p-5">
            <p className="text-sm text-gray-500">{card.label}</p>
            <p className={`text-3xl font-semibold mt-2 ${card.accent}`}>{card.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {visiblePatients.map((p) => {
          const pDoctorId = p.doctorId || p.doctor;
          const doctor = doctors.find((d) => String(d.id) === String(pDoctorId));
          return (
          <Link key={p.patientId} to = {`/patientList/${p.patientId}`}>
          <motion.div
          whileHover={{ y: -10, scale: 1.03 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="glass-card overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-indigo-600 to-sky-500 p-4 flex items-center gap-4">
              <img
                src={p.photo}
                alt={p.fullName}
                className="w-20 h-20 rounded-full border-4 border-white object-cover"
              />
              <div className="text-white">
                <h2 className="text-lg font-semibold">{p.fullName}</h2>
                <p className="text-sm">Patient ID: {p.patientId}</p>
              </div>
            </div>

            {/* Body */}
            <div className="p-4 space-y-2 text-sm">
              <p><FaIdCard className="inline mr-2 text-blue-500" />{p.gender}, {p.age} yrs</p>
              <p><FaPhoneAlt className="inline mr-2 text-green-500" />{p.mobile}</p>
              <p><FaHeartbeat className="inline mr-2 text-red-500" />BP: {p.bp} | {p.chronicDiseases}</p>
              <p><FaUserMd className="inline mr-2 text-purple-500" />{doctor ? `Dr. ${doctor.firstName} ${doctor.lastName}` : pDoctorId}</p>

              <div className="pt-2 flex justify-between text-xs">
                <span className="px-2 py-1 rounded bg-gray-100">{p.department}</span>
                <span className={`px-2 py-1 rounded ${p.recordStatus === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                  {p.recordStatus}
                </span>
              </div>
            </div>

            {/* Hover Footer */}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              className="bg-gray-50 px-4 py-3 text-xs text-gray-600"
            >
              Last Visit: {p.visitDate} | Bill: {p.totalBill}
            </motion.div>
          </motion.div>
          </Link>
        );
        })}
      </div>
    </section>
  );
}
