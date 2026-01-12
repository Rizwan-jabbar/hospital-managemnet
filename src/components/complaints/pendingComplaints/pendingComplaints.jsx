import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaUserInjured, FaUserMd, FaPhoneAlt, FaEnvelope, FaExclamationTriangle, FaCheckCircle, FaPrint } from "react-icons/fa";
import { FiClock } from "react-icons/fi";
import sampleDoctors from "../../../assets/data/doctorsData";
import { Link } from "react-router-dom";

// Sample complaints data
const complaintsData = [
  {
    id: 1,
    patientName: "Ahmed Raza",
    patientContact: "0301-1234567",
    patientEmail: "ahmed@gmail.com",
    message: "Doctor late aye aur proper checkup nahi ki.",
    doctorId: 1,
    status: "Pending",
    date: "2025-01-02",
  },
  {
    id: 2,
    patientName: "Sara Khan",
    patientContact: "0321-9876543",
    patientEmail: "sara@gmail.com",
    message: "Staff behavior professional nahi tha.",
    doctorId: 2,
    status: "Pending",
    date: "2025-01-04",
  },
];

function PendingComplaints() {
  const [complaints, setComplaints] = useState(complaintsData);

  const toggleStatus = (id) => {
    setComplaints(prev =>
      prev.map(c =>
        c.id === id ? { ...c, status: c.status === "Pending" ? "Solved" : "Pending" } : c
      )
    );
  };

  // Print handler
  const printComplaint = (id) => {
    const complaint = complaints.find(c => c.id === id);
    const doctor = sampleDoctors.find(d => d.id === complaint.doctorId);

    const printWindow = window.open("", "_blank");
    printWindow.document.write("<html><head><title>Complaint Details</title>");
    printWindow.document.write('<link href="https://cdn.jsdelivr.net/npm/tailwindcss@3.3.3/dist/tailwind.min.css" rel="stylesheet">');
    printWindow.document.write("</head><body class='p-6'>");
    printWindow.document.write(`<h2 class="text-2xl font-bold mb-4">Complaint #${complaint.id}</h2>`);
    printWindow.document.write(`<p><strong>Status:</strong> ${complaint.status}</p>`);
    printWindow.document.write(`<p><strong>Date:</strong> ${complaint.date}</p>`);
    printWindow.document.write(`<p><strong>Issue:</strong> ${complaint.message}</p>`);
    printWindow.document.write("<h3 class='mt-4 font-bold'>Patient Info</h3>");
    printWindow.document.write(`<p>Name: ${complaint.patientName}</p>`);
    printWindow.document.write(`<p>Phone: ${complaint.patientContact}</p>`);
    printWindow.document.write(`<p>Email: ${complaint.patientEmail}</p>`);
    if (doctor) {
      printWindow.document.write("<h3 class='mt-4 font-bold'>Doctor Info</h3>");
      printWindow.document.write(`<p>Dr. ${doctor.firstName} ${doctor.lastName}</p>`);
      printWindow.document.write(`<p>Specialization: ${doctor.specialization}</p>`);
      printWindow.document.write(`<p>Clinic: ${doctor.clinicName}</p>`);
    }
    printWindow.document.write("</body></html>");
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
  };

  const pendingComplaints = complaints.filter(c => c.status === "Pending");

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <motion.h2
        className="text-3xl font-extrabold text-gray-800 text-center mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Pending Complaints
      </motion.h2>

      {pendingComplaints.length === 0 && (
        <p className="text-center text-gray-500 font-semibold">No pending complaints!</p>
      )}

      {pendingComplaints.map((complaint) => {
        const doctor = sampleDoctors.find(d => d.id === complaint.doctorId);
        return (
          <motion.div
            key={complaint.id}
            className="bg-white shadow-lg rounded-2xl border border-gray-200 p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.4 }}
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <FaExclamationTriangle className="text-yellow-500 text-xl" />
                <h3 className="text-xl font-semibold text-gray-800">Complaint #{complaint.id}</h3>
              </div>
              <span className="px-3 py-1 rounded-full bg-orange-500 text-white text-sm font-semibold">
                {complaint.status}
              </span>
            </div>

            {/* Date */}
            <p className="flex items-center gap-2 text-gray-500 text-sm mb-4">
              <FiClock /> {complaint.date}
            </p>

            {/* Complaint Message */}
            <p className="bg-gray-50 p-4 rounded-lg text-gray-700 mb-4">
              <strong>Issue:</strong> {complaint.message}
            </p>

            {/* Patient Info */}
            <div className="bg-blue-50 p-4 rounded-xl mb-4">
              <h4 className="flex items-center gap-2 font-bold text-gray-800 mb-2">
                <FaUserInjured /> Patient Info
              </h4>
              <p className="font-semibold">{complaint.patientName}</p>
              <p className="flex items-center gap-2 text-gray-600">
                <FaPhoneAlt /> {complaint.patientContact}
              </p>
              <p className="flex items-center gap-2 text-gray-600">
                <FaEnvelope /> {complaint.patientEmail}
              </p>
            </div>

            {/* Doctor Info */}
            {doctor && (
              <Link to={`/doctorsList/${doctor.id}`}>
                <div className="bg-indigo-50 p-4 rounded-xl mb-4 flex items-center gap-4 w-fit hover:scale-105 transition-all duration-300 ease-in-out">
                  <img
                    src={doctor.profilePic}
                    alt={`${doctor.firstName} ${doctor.lastName}`}
                    className="w-20 h-20 rounded-full object-cover border-2 border-indigo-500"
                  />
                  <div>
                    <p className="font-bold text-gray-800 flex items-center gap-2">
                      <FaUserMd /> Dr. {doctor.firstName} {doctor.lastName}
                    </p>
                    <p className="text-gray-600">{doctor.specialization}</p>
                    <p className="text-sm text-gray-500">{doctor.clinicName}</p>
                  </div>
                </div>
              </Link>
            )}

            {/* Action & Print Buttons */}
            <div className="flex justify-end gap-3">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleStatus(complaint.id)}
                className="flex items-center gap-2 px-6 py-2 rounded-lg font-semibold shadow-lg text-white bg-emerald-600 hover:bg-emerald-700 transition"
              >
                <FaCheckCircle />
                Mark Solved
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => printComplaint(complaint.id)}
                className="flex items-center gap-2 px-6 py-2 rounded-lg font-semibold shadow-lg text-white bg-indigo-600 hover:bg-indigo-700 transition"
              >
                <FaPrint /> Print Details
              </motion.button>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export default PendingComplaints;
