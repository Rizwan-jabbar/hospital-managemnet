import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaUserMd,
  FaClinicMedical,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGlobe,
  FaLinkedin,
  FaCalendarAlt,
  FaMoneyBillWave,
  FaLanguage,
  FaUserNurse,
} from "react-icons/fa";

function DoctorProfile() {
  const doctor = {
    id: 2,
    firstName: "Ali",
    lastName: "Raza",
    profilePic:
      "https://png.pngtree.com/png-clipart/20231002/original/pngtree-young-afro-professional-doctor-png-image_13227671.png",
    contact: "03007654321",
    email: "ali.raza@example.com",
    address: "45 Clifton, Karachi",
    degrees: "MBBS, DDV",
    specialization: "Dermatology",
    languages: "English, Urdu",
    clinicName: "Skin & Hair Clinic",
    clinicAddress: "45 Clifton, Karachi",
    workingDays: "Tue-Sat",
    workingHours: "10AM-6PM",
    consultationFee: 1500,
    website: "https://ali.com",
    linkedin: "https://linkedin.com/in/ali",
    status: "Active",

    appointments: {
      total: 48,
      pending: 10,
      completed: 38,
    },

    assistant: {
      firstName: "Bilal",
      lastName: "Shah",
      profilePic: "https://randomuser.me/api/portraits/men/72.jpg",
      contact: "03004561234",
      email: "bilal.shah@example.com",
      experience: 6,
    },
  };

  // 🔹 Timetable & Holiday State
  const [workingDays, setWorkingDays] = useState(doctor.workingDays);
  const [workingHours, setWorkingHours] = useState(doctor.workingHours);
  const [holidays, setHolidays] = useState([]);
  const [newHoliday, setNewHoliday] = useState("");
 const [openHolidayModal, setOpenHolidayModal] = useState(false);


  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* ================= HEADER ================= */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-lg p-6 flex flex-col md:flex-row gap-6"
      >
        <img
          src={doctor.profilePic}
          alt="Doctor"
          className="w-40 h-40 rounded-full object-cover border-4 border-indigo-500"
        />

        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
            <FaUserMd className="text-indigo-600" />
            Dr. {doctor.firstName} {doctor.lastName}
          </h1>

          <p className="text-gray-600 mt-1">
            {doctor.degrees} — {doctor.specialization}
          </p>

          <p className="mt-2 text-sm text-green-600 font-semibold">
            Status: {doctor.status}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4 text-gray-700">
            <p className="flex items-center gap-2">
              <FaPhoneAlt /> {doctor.contact}
            </p>
            <p className="flex items-center gap-2">
              <FaEnvelope /> {doctor.email}
            </p>
            <p className="flex items-center gap-2">
              <FaMapMarkerAlt /> {doctor.address}
            </p>
            <p className="flex items-center gap-2">
              <FaLanguage /> {doctor.languages}
            </p>

            <button 
            className="bg-blue-500 px-6 py-2
             rounded-lg w-fit text-white uppercase"
             onClick={() => setOpenHolidayModal(true)}
             >manage holidays</button>
          </div>
        </div>
      </motion.div>

      {/* ================= INFO SECTIONS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {/* Clinic Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-xl shadow p-5"
        >
          <h2 className="text-xl font-semibold flex items-center gap-2 mb-4">
            <FaClinicMedical className="text-indigo-600" />
            Clinic Info
          </h2>

          <p><strong>Name:</strong> {doctor.clinicName}</p>
          <p><strong>Address:</strong> {doctor.clinicAddress}</p>
          <p className="flex items-center gap-2 mt-2">
            <FaCalendarAlt /> {workingDays} ({workingHours})
          </p>
          <p className="flex items-center gap-2 mt-2">
            <FaMoneyBillWave /> Rs. {doctor.consultationFee}
          </p>
        </motion.div>

        {/* Appointments */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow p-5"
        >
          <h2 className="text-xl font-semibold mb-4">Appointments</h2>
          <p>Total: {doctor.appointments.total}</p>
          <p className="text-yellow-600">
            Pending: {doctor.appointments.pending}
          </p>
          <p className="text-green-600">
            Completed: {doctor.appointments.completed}
          </p>
        </motion.div>

        {/* Online Presence */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-xl shadow p-5"
        >
          <h2 className="text-xl font-semibold mb-4">Online Presence</h2>

          <a
            href={doctor.website}
            className="flex items-center gap-2 text-indigo-600 hover:underline"
          >
            <FaGlobe /> Website
          </a>

          <a
            href={doctor.linkedin}
            className="flex items-center gap-2 text-indigo-600 hover:underline mt-2"
          >
            <FaLinkedin /> LinkedIn
          </a>
        </motion.div>
      </div>

      {/* ================= ASSISTANT ================= */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow p-6 mt-6"
      >
        <h2 className="text-xl font-semibold flex items-center gap-2 mb-4">
          <FaUserNurse className="text-indigo-600" />
          Assistant
        </h2>

        <div className="flex items-center gap-4">
          <img
            src={doctor.assistant.profilePic}
            alt="Assistant"
            className="w-20 h-20 rounded-full object-cover"
          />
          <div>
            <p className="font-semibold">
              {doctor.assistant.firstName} {doctor.assistant.lastName}
            </p>
            <p className="text-sm text-gray-600">
              Experience: {doctor.assistant.experience} years
            </p>
            <p className="text-sm">{doctor.assistant.contact}</p>
            <p className="text-sm">{doctor.assistant.email}</p>
          </div>
        </div>
      </motion.div>

      {/* ================= MANAGE TIMETABLE & HOLIDAYS ================= */}
      
      {openHolidayModal && (
  <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-xl shadow-xl p-6 w-full max-w-lg"
    >
      <h2 className="text-2xl font-semibold text-indigo-600 mb-4">
        Manage Timetable & Holidays
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="font-semibold">Working Days</label>
          <input
            value={workingDays}
            onChange={(e) => setWorkingDays(e.target.value)}
            className="w-full border rounded-lg px-4 py-2 mt-1"
          />
        </div>

        <div>
          <label className="font-semibold">Working Hours</label>
          <input
            value={workingHours}
            onChange={(e) => setWorkingHours(e.target.value)}
            className="w-full border rounded-lg px-4 py-2 mt-1"
          />
        </div>
      </div>

      {/* Holidays */}
      <div className="mt-6">
        <label className="font-semibold">Add Holiday</label>

        <div className="flex gap-3 mt-2">
          <input
            type="date"
            value={newHoliday}
            onChange={(e) => setNewHoliday(e.target.value)}
            className="border rounded-lg px-4 py-2"
          />
          <button
            onClick={() => {
              if (newHoliday) {
                setHolidays([...holidays, newHoliday]);
                setNewHoliday("");
              }
            }}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
          >
            Add
          </button>
        </div>

        <ul className="mt-4 space-y-2">
          {holidays.length === 0 && (
            <p className="text-gray-500 text-sm">No holidays added</p>
          )}
          {holidays.map((day, index) => (
            <li
              key={index}
              className="flex justify-between items-center bg-gray-100 px-4 py-2 rounded-lg"
            >
              <span>{day}</span>
              <button
                onClick={() =>
                  setHolidays(holidays.filter((_, i) => i !== index))
                }
                className="text-red-500 text-sm"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Close Button */}
      <button
        onClick={() => setOpenHolidayModal(false)}
        className="mt-6 w-full bg-gray-300 py-2 rounded-lg"
      >
        Close
      </button>
    </motion.div>
  </div>
)}


{/* ================= HOLIDAYS DISPLAY ================= */}
{holidays.length > 0 && (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white rounded-xl shadow p-6 mt-6 border-l-4 border-red-500"
  >
    <h2 className="text-xl font-semibold text-red-600 mb-3 flex items-center gap-2">
      <FaCalendarAlt />
      Upcoming Holidays
    </h2>

    <ul className="space-y-2">
      {holidays.map((day, index) => (
        <li
          key={index}
          className="flex justify-between items-center bg-red-50 px-4 py-2 rounded-lg"
        >
          <span className="font-medium text-gray-800">{day}</span>
          <span className="text-sm text-red-600 font-semibold">
            Clinic Closed
          </span>
        </li>
      ))}
    </ul>
  </motion.div>
)}


    </div>
  );
}

export default DoctorProfile;
