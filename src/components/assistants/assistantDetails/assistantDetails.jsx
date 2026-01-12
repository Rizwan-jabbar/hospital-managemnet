import React from "react";
import { Link, useParams } from "react-router-dom";
import sampleDoctors from "../../../assets/data/doctorsData";
import { FaPhone, FaEnvelope, FaUser, FaBuilding, FaCalendarAlt, FaComment } from "react-icons/fa";
import { motion } from "framer-motion";

function AssistantDetails() {
  const { id } = useParams();

  // Get all doctors with assistants
  const assistants = sampleDoctors.filter((doc) => doc.assistant);

  // Find assistant by doctor id (we use doctor id as unique id)
  const doctorWithAssistant = assistants.find((doc) => doc.id.toString() === id.toString());

  if (!doctorWithAssistant)
    return (
      <p className="text-center mt-20 text-red-600 font-bold text-xl">
        Invalid assistant ID
      </p>
    );

  const { assistant } = doctorWithAssistant;

  // Framer Motion hover variants for lift effect
  const hoverVariant = {
    hover: {
      y: -10, // move up
      x: 0,
      scale: 1.02, // slight zoom
      boxShadow: "0 20px 30px rgba(0,0,0,0.15)",
      transition: { type: "spring", stiffness: 300, damping: 20 },
    },
  };

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      {/* ===== Assistant Profile Card ===== */}
      <motion.div
        variants={hoverVariant}
        whileHover="hover"
        className="bg-white rounded-2xl mb-6 overflow-hidden border border-gray-200 flex flex-col md:flex-row"
      >
        {/* Profile Image */}
        <div className="md:w-1/3 w-full h-72 md:h-auto relative">
          <img
            src={assistant.profilePic}
            alt={`${assistant.firstName} ${assistant.lastName}`}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Assistant Info */}
        <div className="md:w-2/3 w-full p-6 flex flex-col justify-between">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-gray-800">
              {assistant.firstName} {assistant.lastName}
            </h2>

            <p className="flex items-center gap-2 text-gray-600">
              <FaBuilding className="text-blue-500" /> {doctorWithAssistant.clinicName}
            </p>

            <p className="flex items-center gap-2 text-gray-600">
              <FaUser className="text-green-500" /> Experience: {assistant.experience} years
            </p>

            {assistant.dob && (
              <p className="flex items-center gap-2 text-gray-600">
                <FaCalendarAlt className="text-yellow-500" /> DOB: {assistant.dob}
              </p>
            )}

            {assistant.languages && (
              <p className="flex items-center gap-2 text-gray-600">Languages: {assistant.languages}</p>
            )}

            {assistant.skills && (
              <p className="flex items-center gap-2 text-gray-600">Skills: {assistant.skills}</p>
            )}
          </div>

          <div className="flex items-center justify-between mt-4">
            <span
              className={`px-4 py-1 font-semibold rounded-full ${
                assistant.status === "Active"
                  ? "bg-green-600 text-white"
                  : "bg-red-600 text-white"
              }`}
            >
              {assistant.status || "Active"}
            </span>

            {/* Message Doctor Button */}
            <Link
              to={`/messageDoctor/${doctorWithAssistant.id}`}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 hover:shadow-lg transition-all duration-300"
            >
              <FaComment /> Message 
            </Link>
          </div>
        </div>
      </motion.div>

      {/* ===== Doctor Info Card ===== */}
      <Link to={`/doctorsList/${doctorWithAssistant.id}`}>
        <motion.div
          variants={hoverVariant}
          whileHover="hover"
          className="bg-white shadow-lg rounded-2xl border border-gray-200 p-6"
        >
          <h3 className="text-2xl font-bold mb-4 text-gray-800">Doctor Info</h3>
          <div className="flex items-center gap-6 bg-gray-100 p-3 rounded-lg w-fit transition-all duration-300">
            <img
              src={doctorWithAssistant.profilePic}
              alt={`${doctorWithAssistant.firstName} ${doctorWithAssistant.lastName}`}
              className="w-24 h-24 object-cover rounded-full border border-gray-300"
            />
            <div className="space-y-1">
              <h4 className="text-xl font-semibold text-gray-800">
                {doctorWithAssistant.firstName} {doctorWithAssistant.lastName}
              </h4>
              <p className="flex items-center gap-2 text-gray-600">
                <FaPhone className="text-gray-500" /> {doctorWithAssistant.contact}
              </p>
              <p className="flex items-center gap-2 text-gray-600">
                <FaEnvelope className="text-red-500" /> {doctorWithAssistant.email}
              </p>
            </div>
          </div>
        </motion.div>
      </Link>
    </div>
  );
}

export default AssistantDetails;
