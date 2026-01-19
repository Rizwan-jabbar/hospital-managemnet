import React from "react";
import { motion } from "framer-motion";
import {
  FaUser,
  FaPhone,
  FaEnvelope,
  FaBuilding,
  FaCalendarAlt,
  FaClock,
  FaLanguage,
  FaLinkedin,
  FaHashtag,
  FaBriefcase,
  FaStar,
} from "react-icons/fa";
import { getDoctors } from "../../../services/dataStore";
import { Link } from "react-router-dom";
import loginUser from "../../../assets/data/loginUser";

const parseCSV = (value) =>
  value
    ? value
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
    : [];

function AssistantsList() {
  const role = loginUser?.role || "user";
  const doctors = getDoctors();

  let assistants = [];
  if (role === "super-admin") {
    assistants = doctors
      .filter((d) => d.assistant)
      .map((d) => ({
        ...d.assistant,
        doctorId: d.id,
        clinicName: d.clinicName,
      }));
  } else if (role === "doctor" || role === "assistant") {
    const doctorId = loginUser?.doctorId || loginUser?.id;
    const doctor = doctors.find((d) => String(d.id) === String(doctorId));
    assistants = doctor && doctor.assistant ? [{ ...doctor.assistant, doctorId: doctor.id, clinicName: doctor.clinicName }] : [];
  }

  if (!assistants.length) {
    return <p className="text-center text-gray-500 mt-10">No assistants to display.</p>;
  }

  const hoverVariant = { hover: { y: -6, scale: 1.01, transition: { type: "spring", stiffness: 300, damping: 20 } } };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 py-10 px-4">
      <div className="max-w-6xl mx-auto">
      <motion.h3
        className="text-3xl text-indigo-700 font-bold text-center mb-8 capitalize tracking-wide"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        {loginUser.role === "super-admin" ? "Assistants" : "My Assistant"}
      </motion.h3>

      <div className="space-y-6">
        {assistants.map((assistant) => {
          const languages = parseCSV(assistant.languages);
          const skills = parseCSV(assistant.skills);
          const quickFacts = [
            { label: "Role", value: assistant.role || "Assistant", icon: FaBriefcase },
            assistant.experience && { label: "Experience", value: `${assistant.experience} yrs`, icon: FaUser },
            assistant.workingHours && { label: "Shift", value: assistant.workingHours, icon: FaClock },
            assistant.workingDays && { label: "Days", value: assistant.workingDays, icon: FaCalendarAlt },
          ].filter(Boolean);
          const statusClasses = assistant.status === "Active" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700";

          return (
            <motion.div
              key={assistant.id}
              variants={hoverVariant}
              whileHover="hover"
              className="group relative rounded-3xl overflow-hidden border border-indigo-50 bg-white/90 backdrop-blur px-5 py-6 md:px-6 flex flex-col md:flex-row gap-5 shadow-lg shadow-indigo-100/70"
            >
              <div className="md:w-1/3 w-full h-60 md:h-52 rounded-2xl overflow-hidden relative flex-shrink-0">
                <img
                  src={assistant.profilePic}
                  alt={`${assistant.firstName} ${assistant.lastName}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {assistant.gender && (
                  <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold uppercase bg-white/80 text-gray-700 rounded-full">
                    {assistant.gender}
                  </span>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/20 to-transparent" />
              </div>

              <div className="md:w-2/3 w-full flex flex-col justify-between">
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-2xl font-semibold text-gray-900">{assistant.firstName} {assistant.lastName}</h3>
                      <p className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                        <FaBuilding className="text-indigo-400" /> {assistant.clinicName}
                      </p>
                    </div>

                    <span className={`px-4 py-1 text-sm font-semibold rounded-full ${statusClasses}`}>
                      {assistant.status || "Active"}
                    </span>
                  </div>

                  {assistant.dob && (
                    <p className="text-sm text-gray-600 flex items-center gap-2">
                      <FaCalendarAlt className="text-yellow-500" /> DOB: <span className="font-medium text-gray-800">{assistant.dob}</span>
                    </p>
                  )}

                  {quickFacts.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {quickFacts.map(({ label, value, icon: Icon }) => (
                        <div key={label} className="bg-slate-50 border border-indigo-50 rounded-2xl px-3 py-2 shadow-inner">
                          <span className="text-[11px] uppercase text-gray-500 tracking-wide flex items-center gap-1">
                            <Icon className="text-indigo-500" /> {label}
                          </span>
                          <p className="text-sm font-semibold text-gray-800 mt-1">{value}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {skills.length > 0 && (
                    <div>
                      <p className="text-xs uppercase font-semibold text-gray-500 tracking-wide mb-2 flex items-center gap-2">
                        <FaStar className="text-amber-500" /> Core Skills
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {skills.map((skill) => (
                          <span key={skill} className="px-3 py-1 text-xs bg-indigo-50 text-indigo-700 rounded-full border border-indigo-100">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {languages.length > 0 && (
                    <div>
                      <p className="text-xs uppercase font-semibold text-gray-500 tracking-wide mb-2 flex items-center gap-2">
                        <FaLanguage className="text-emerald-500" /> Languages
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {languages.map((language) => (
                          <span key={language} className="px-3 py-1 text-xs bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100">
                            {language}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <p className="flex items-center gap-2 text-sm text-gray-700 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100">
                      <FaPhone className="text-blue-500" /> {assistant.contact}
                    </p>
                    <p className="flex items-center gap-2 text-sm text-gray-700 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100">
                      <FaEnvelope className="text-red-500" /> {assistant.email}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    {assistant.linkedin && (
                      <a
                        href={assistant.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-indigo-600 font-medium hover:text-indigo-800 transition-colors"
                      >
                        <FaLinkedin /> LinkedIn
                      </a>
                    )}
                    {assistant.socialMedia && (
                      <span className="flex items-center gap-2 text-pink-600 font-medium bg-pink-50 border border-pink-100 px-3 py-1 rounded-full">
                        <FaHashtag /> {assistant.socialMedia}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-slate-200 pt-4">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <FaClock className="text-indigo-500" />
                    <span>{assistant.workingHours || "Schedule shared on request"}</span>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Link
                      to={`/messageDoctor/${assistant.doctorId}`}
                      className="px-4 py-2 bg-indigo-600 text-white rounded-xl shadow hover:bg-indigo-700 transition-colors"
                    >
                      Message
                    </Link>
                    {assistant.contact && (
                      <a
                        href={`tel:${assistant.contact}`}
                        className="px-4 py-2 border border-indigo-200 text-indigo-700 rounded-xl hover:bg-indigo-50 transition-colors"
                      >
                        Call
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  </div>
  );
}

export default AssistantsList;
 
