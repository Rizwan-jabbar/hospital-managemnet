import React, { useState } from "react";
import { motion } from "framer-motion";
import sampleDoctors from "../../../assets/data/doctorsData";
import {
  FaUserInjured,
  FaUserMd,
  FaPhoneAlt,
  FaEnvelope,
  FaCheckCircle,
  FaExclamationTriangle,
  FaPrint,
} from "react-icons/fa";
import { FiClock } from "react-icons/fi";
import { Link } from "react-router-dom";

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

function ComplaintsList() {
  const [complaints, setComplaints] = useState(complaintsData);

  // Toggle solved / pending
  const toggleStatus = (id) => {
    setComplaints((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: c.status === "Pending" ? "Solved" : "Pending" }
          : c
      )
    );
  };

  // Print single complaint
  const handlePrint = (id) => {
    const content = document.getElementById(`complaint-print-${id}`);
    const printWindow = window.open("", "_blank");

    printWindow.document.write(`
      <html>
        <head>
          <title>Complaint #${id}</title>
          <link href="https://cdn.jsdelivr.net/npm/tailwindcss@3.3.3/dist/tailwind.min.css" rel="stylesheet">
        </head>
        <body class="p-6">
          ${content.innerHTML}
        </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      {/* Heading */}
      <motion.h2
        className="text-4xl font-extrabold text-center text-gray-800"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Patient Complaints
      </motion.h2>

      {complaints.map((complaint) => {
        const doctor = sampleDoctors.find(
          (doc) => doc.id === complaint.doctorId
        );

        return (
          <motion.div
            key={complaint.id}
            id={`complaint-print-${complaint.id}`}
            className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            whileHover={{ scale: 1.01 }}
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-3">
                <FaExclamationTriangle className="text-yellow-500 text-xl" />
                <h3 className="text-xl font-bold text-gray-800">
                  Complaint #{complaint.id}
                </h3>
              </div>

              <span
                className={`px-4 py-1 rounded-full text-sm font-semibold ${
                  complaint.status === "Solved"
                    ? "bg-green-600 text-white"
                    : "bg-orange-500 text-white"
                }`}
              >
                {complaint.status}
              </span>
            </div>

            {/* Date */}
            <p className="flex items-center gap-2 text-sm text-gray-500 mb-4">
              <FiClock /> {complaint.date}
            </p>

            {/* Message */}
            <p className="text-gray-700 bg-gray-50 p-4 rounded-xl mb-6">
              <strong>Issue:</strong> {complaint.message}
            </p>

            {/* Patient + Doctor */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Patient */}
              <div className="bg-blue-50 p-4 rounded-xl">
                <h4 className="font-bold text-gray-800 flex items-center gap-2 mb-3">
                  <FaUserInjured /> Patient Info
                </h4>
                <p className="font-semibold">{complaint.patientName}</p>
                <p className="flex items-center gap-2 text-gray-600">
                  <FaPhoneAlt /> {complaint.patientContact}
                </p>
                <p className="flex items-center gap-2 text-gray-600">
                  <FaEnvelope /> {complaint.patientEmail}
                </p>

                <div className="mt-4 flex gap-3">
                  <a
                    href={`tel:${complaint.patientContact}`}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
                  >
                    Call
                  </a>
                  <a
                    href={`mailto:${complaint.patientEmail}`}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
                  >
                    Email
                  </a>
                </div>
              </div>

              {/* Doctor */}
              {doctor && (
                <Link to={`/doctorsList/${doctor.id}`}>
                  <div className="bg-indigo-50 p-4 rounded-xl flex gap-4 items-center hover:shadow-md transition">
                    <img
                      src={doctor.profilePic}
                      alt={doctor.firstName}
                      className="w-20 h-20 rounded-full object-cover border-2 border-indigo-500"
                    />
                    <div>
                      <p className="font-bold text-gray-800 flex items-center gap-2">
                        <FaUserMd /> Dr. {doctor.firstName} {doctor.lastName}
                      </p>
                      <p className="text-gray-600">{doctor.specialization}</p>
                      <p className="text-sm text-gray-500">
                        {doctor.clinicName}
                      </p>
                    </div>
                  </div>
                </Link>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-col lg:flex-row justify-end gap-4 mt-6">
              {/* Print */}
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => handlePrint(complaint.id)}
                className="flex  items-center gap-2 px-5 py-1 rounded-lg font-semibold shadow-md w-fit
                           bg-blue-600 text-white hover:bg-blue-700 transition"
              >
                <FaPrint />
                Print
              </motion.button>

              {/* Solve */}
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleStatus(complaint.id)}
                className={`flex items-center gap-2 px-6 py-2 rounded-lg
                  whitespace-nowrap w-fit
                   font-semibold shadow-lg transition ${
                  complaint.status === "Solved"
                    ? "bg-gray-400 text-white"
                    : "bg-emerald-600 text-white hover:bg-emerald-700"
                }`}
              >
                <FaCheckCircle />
                {complaint.status === "Solved"
                  ? "Mark Pending"
                  : "Mark Solved"}
              </motion.button>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

export default ComplaintsList;
