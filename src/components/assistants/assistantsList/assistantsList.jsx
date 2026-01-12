import React from "react";
import { motion } from "framer-motion";
import { FaUser, FaPhone, FaEnvelope, FaBuilding } from "react-icons/fa";
import sampleDoctors from "../../../assets/data/doctorsData";
import { Link } from "react-router-dom";
import loginUser from "../../../assets/data/loginUser";

function AssistantsList() {
  let assistants = [];

  if (loginUser.role === "super-admin") {
    assistants = sampleDoctors
      .filter((d) => d.assistant)
      .map((doctor) => ({
        id: doctor.id,
        firstName: doctor.assistant.firstName,
        lastName: doctor.assistant.lastName,
        profilePic: doctor.assistant.profilePic,
        contact: doctor.assistant.contact,
        email: doctor.assistant.email,
        clinicName: doctor.clinicName,
        experience: doctor.assistant.experience,
        status: "Active",
      }));
  } else if (loginUser.role === "Doctor") {
    const doctorAssistant = loginUser.assistant;
    if (doctorAssistant) {
      assistants = [
        {
          id: loginUser.id,
          firstName: doctorAssistant.firstName,
          lastName: doctorAssistant.lastName,
          profilePic: doctorAssistant.profilePic,
          contact: doctorAssistant.contact,
          email: doctorAssistant.email,
          clinicName: loginUser.clinicName,
          experience: doctorAssistant.experience,
          status: "Active",
        },
      ];
    }
  }

  if (!assistants.length) {
    return <p className="text-center text-gray-500 mt-10">No assistants to display.</p>;
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h3 className="text-3xl text-blue-600 font-bold text-center mb-8 capitalize tracking-wide">
        {loginUser.role === "super-admin" ? "Assistants" : "My Assistant"}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {assistants.map((assistant) => (
          <motion.div
            key={assistant.id}
            className="relative rounded-xl overflow-hidden shadow-xl border border-gray-200 bg-white cursor-pointer group"
            whileHover={{ scale: 1.04 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
          >
            <Link to={`/assistantsList/${assistant.id}`}>
              <div className="w-full h-64 relative">
                {/* Assistant Image */}
                <img
                  src={assistant.profilePic}
                  alt={`${assistant.firstName} ${assistant.lastName}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:opacity-80"
                />

                {/* Bottom Overlay: Name, Clinic, Status */}
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent text-white p-4">
                  <h3 className="text-lg font-semibold truncate">
                    {assistant.firstName} {assistant.lastName}
                  </h3>
                  <p className="text-sm flex items-center gap-1 truncate">
                    <FaBuilding className="text-sm" /> {assistant.clinicName}
                  </p>
                  <span className="px-3 py-1 text-xs font-semibold rounded-full mt-2 inline-block bg-green-600">
                    {assistant.status}
                  </span>
                </div>

                {/* Hover Overlay: Contact Info */}
                <motion.div
                  className="absolute top-0 left-0 w-full h-full bg-black/70 flex flex-col justify-center items-center text-white p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  <p className="mb-2 flex items-center gap-3 text-sm font-medium">
                    <FaPhone className="text-blue-400" /> {assistant.contact}
                  </p>
                  <p className="mb-3 flex items-center gap-3 text-sm font-medium">
                    <FaEnvelope className="text-yellow-400" /> {assistant.email}
                  </p>
                  <p className="flex items-center gap-3 text-sm font-medium">
                    <FaUser className="text-green-400" /> Experience: {assistant.experience} yrs
                  </p>
                </motion.div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default AssistantsList;
