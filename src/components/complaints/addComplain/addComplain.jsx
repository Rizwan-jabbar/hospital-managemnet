import React, { useState } from "react";
import { motion } from "framer-motion";
import sampleDoctors from "../../../assets/data/doctorsData";
import {
  FaUserInjured,
  FaUserMd,
  FaRegFileAlt,
  FaExclamationCircle,
  FaPaperPlane,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

function AddComplain() {
  const [formData, setFormData] = useState({
    patientName: "",
    patientEmail: "",
    patientPhone: "",
    patientCNIC: "",
    patientAddress: "",
    doctorId: "",
    complaintType: "",
    complaintMessage: "",
    preferredContact: "Phone",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.agree) {
      alert("Please agree to terms before submitting complaint.");
      return;
    }
    console.log("Complaint Submitted:", formData);
    alert("Complaint submitted successfully!");
    setFormData({
      patientName: "",
      patientEmail: "",
      patientPhone: "",
      patientCNIC: "",
      patientAddress: "",
      doctorId: "",
      complaintType: "",
      complaintMessage: "",
      preferredContact: "Phone",
      agree: false,
    });
  };

  return (
    <motion.div
      className="max-w-4xl mx-auto mt-12 mb-12 p-8 bg-white rounded-3xl shadow-2xl"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Heading */}
      <motion.h2
        className="text-3xl font-extrabold text-gray-800 mb-8 flex items-center gap-3"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <FaRegFileAlt className="text-indigo-600" /> Patient Complaint Form
      </motion.h2>

      <form onSubmit={handleSubmit} className="space-y-10">
        {/* Patient Info */}
        <motion.div
          className="bg-blue-50 p-6 rounded-2xl shadow-inner"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <FaUserInjured className="text-blue-600" /> Patient Information
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="text"
              name="patientName"
              placeholder="Full Name"
              value={formData.patientName}
              onChange={handleChange}
              required
              className="input-field"
            />
            <input
              type="email"
              name="patientEmail"
              placeholder="Email Address"
              value={formData.patientEmail}
              onChange={handleChange}
              required
              className="input-field"
            />
            <input
              type="tel"
              name="patientPhone"
              placeholder="Phone Number"
              value={formData.patientPhone}
              onChange={handleChange}
              required
              className="input-field"
            />
            <input
              type="text"
              name="patientCNIC"
              placeholder="CNIC (Optional)"
              value={formData.patientCNIC}
              onChange={handleChange}
              className="input-field"
            />
          </div>
          <textarea
            name="patientAddress"
            placeholder="Address"
            value={formData.patientAddress}
            onChange={handleChange}
            className="input-field mt-4 h-24 resize-none"
          />
        </motion.div>

        {/* Doctor Selection */}
        <motion.div
          className="bg-indigo-50 p-6 rounded-2xl shadow-inner"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-800">
            <FaUserMd className="text-indigo-600" /> Select Doctor
          </h3>
          <select
            name="doctorId"
            value={formData.doctorId}
            onChange={handleChange}
            required
            className="input-field"
          >
            <option value="">-- Select Doctor --</option>
            {sampleDoctors.map((doc) => (
              <option key={doc.id} value={doc.id}>
                Dr. {doc.firstName} {doc.lastName} ({doc.specialization})
              </option>
            ))}
          </select>
        </motion.div>

        {/* Complaint Details */}
        <motion.div
          className="bg-orange-50 p-6 rounded-2xl shadow-inner"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-800">
            <FaExclamationCircle className="text-orange-500" /> Complaint Details
          </h3>
          <select
            name="complaintType"
            value={formData.complaintType}
            onChange={handleChange}
            required
            className="input-field mb-4"
          >
            <option value="">-- Complaint Type --</option>
            <option value="Doctor Behavior">Doctor Behavior</option>
            <option value="Late Appointment">Late Appointment</option>
            <option value="Wrong Treatment">Wrong Treatment</option>
            <option value="Staff Behavior">Staff Behavior</option>
            <option value="Billing Issue">Billing Issue</option>
            <option value="Other">Other</option>
          </select>
          <textarea
            name="complaintMessage"
            placeholder="Write your complaint in detail..."
            value={formData.complaintMessage}
            onChange={handleChange}
            required
            rows={5}
            className="input-field"
          />
        </motion.div>

        {/* Preferences */}
        <motion.div
          className="bg-gray-50 p-6 rounded-2xl shadow-inner"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3 className="font-semibold text-gray-800 mb-3">Preferred Contact</h3>
          <div className="flex gap-6">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="preferredContact"
                value="Phone"
                checked={formData.preferredContact === "Phone"}
                onChange={handleChange}
              />
              <FaPhoneAlt /> Phone
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="preferredContact"
                value="Email"
                checked={formData.preferredContact === "Email"}
                onChange={handleChange}
              />
              <FaEnvelope /> Email
            </label>
          </div>
          <label className="flex items-center gap-2 mt-4 text-gray-600 text-sm">
            <input
              type="checkbox"
              name="agree"
              checked={formData.agree}
              onChange={handleChange}
            />
            I confirm that the information provided is correct.
          </label>
        </motion.div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          whileTap={{ scale: 0.95 }}
          className="w-full py-3 rounded-2xl bg-indigo-600 text-white font-bold flex items-center justify-center gap-3 shadow-lg hover:bg-indigo-700 transition"
        >
          <FaPaperPlane /> Submit Complaint
        </motion.button>
      </form>

      {/* Tailwind Input Styles */}
      <style>{`
        .input-field {
          width: 100%;
          padding: 0.75rem 1rem;
          border-radius: 0.75rem;
          border: 1px solid #d1d5db;
          outline: none;
          font-size: 1rem;
          transition: all 0.3s ease;
        }
        .input-field:focus {
          border-color: #6366f1;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.3);
        }
      `}</style>
    </motion.div>
  );
}

export default AddComplain;
