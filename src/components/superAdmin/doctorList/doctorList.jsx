import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaStethoscope,
  FaBuilding,
  FaPhone,
  FaToggleOn,
  FaToggleOff,
  FaEdit,
  FaTrash,
  FaGraduationCap,
  FaBriefcase
} from "react-icons/fa";
import sampleDoctors from "../../../assets/data/doctorsData";
import { Link } from "react-router-dom";

function DoctorList() {
  const [doctors, setDoctors] = useState(sampleDoctors);
  const [filters, setFilters] = useState({
    degree: "",
    specialization: "",
    minExperience: "",
  });

  // ===== Prepare dropdown options dynamically from sampleDoctors =====
  const degreeOptions = [...new Set(doctors.flatMap(doc => doc.degrees.split(",").map(d => d.trim())))];
  const specializationOptions = [...new Set(doctors.map(doc => doc.specialization))];
  const experienceOptions = [...new Set(doctors.map(doc => doc.experience))].sort((a,b)=>a-b);

  // ===== Filtered doctors based on dropdowns =====
  const filteredDoctors = doctors.filter((doc) => {
    const degreeMatch = filters.degree
      ? doc.degrees.toLowerCase().includes(filters.degree.toLowerCase())
      : true;

    const specializationMatch = filters.specialization
      ? doc.specialization === filters.specialization
      : true;

    const experienceMatch = filters.minExperience
      ? doc.experience >= parseInt(filters.minExperience)
      : true;

    return degreeMatch && specializationMatch && experienceMatch;
  });

  // Toggle Active/Inactive
  const toggleStatus = (id) => {
    setDoctors((prev) =>
      prev.map((doc) =>
        doc.id === id
          ? { ...doc, status: doc.status === "Active" ? "Inactive" : "Active" }
          : doc
      )
    );
  };

  // Delete doctor
  const deleteDoctor = (id) => {
    if (window.confirm("Are you sure you want to delete this doctor?")) {
      setDoctors((prev) => prev.filter((doc) => doc.id !== id));
    }
  };

  // Edit doctor (placeholder)
  const editDoctor = (id) => {
    alert(`Edit doctor with ID: ${id} (functionality to implement)`);
  };

  return (
    <>
      <h3 className="text-2xl text-blue-600 capitalize font-bold text-center mb-6">Doctors</h3>

      {/* ===== Filter Bar with Dropdowns ===== */}
      <div className="flex flex-wrap justify-center gap-4 mb-6 p-4 bg-gray-50 rounded-xl shadow-inner">

        {/* Degree Filter */}
        <div className="flex items-center gap-2">
          <FaGraduationCap className="text-gray-600" />
          <select
            value={filters.degree}
            onChange={(e) => setFilters({ ...filters, degree: e.target.value })}
            className="px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="">All Degrees</option>
            {degreeOptions.map((deg, i) => (
              <option key={i} value={deg}>{deg}</option>
            ))}
          </select>
        </div>

        {/* Specialization Filter */}
        <div className="flex items-center gap-2">
          <FaStethoscope className="text-gray-600" />
          <select
            value={filters.specialization}
            onChange={(e) => setFilters({ ...filters, specialization: e.target.value })}
            className="px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="">All Specializations</option>
            {specializationOptions.map((spec, i) => (
              <option key={i} value={spec}>{spec}</option>
            ))}
          </select>
        </div>

        {/* Minimum Experience Filter */}
        <div className="flex items-center gap-2">
          <FaBriefcase className="text-gray-600" />
          <select
            value={filters.minExperience}
            onChange={(e) => setFilters({ ...filters, minExperience: e.target.value })}
            className="px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="">Any Experience</option>
            {experienceOptions.map((exp, i) => (
              <option key={i} value={exp}>{exp} years</option>
            ))}
          </select>
        </div>

        {/* Clear Filters */}
        <button
          onClick={() => setFilters({ degree: "", specialization: "", minExperience: "" })}
          className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all"
        >
          Clear
        </button>
      </div>
      {/* ===== End Filter Bar ===== */}

      {/* Doctor Cards */}
      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doc) => (
            <motion.div
              key={doc.id}
              className="relative w-full h-80 cursor-pointer rounded-xl overflow-hidden shadow-lg border border-gray-200 group"
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            >
              <Link to={`/doctorsList/${doc.id}`} className="block w-full h-full">
                <div className="w-full h-full relative">
                  <img
                    src={doc.profilePic || "https://via.placeholder.com/400x320.png?text=Doctor"}
                    alt={`${doc.firstName} ${doc.lastName}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:opacity-60"
                  />

                  {/* Overlay: Always visible basic info */}
                  <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent text-white p-4">
                    <h3 className="text-lg font-bold">{doc.firstName} {doc.lastName}</h3>
                    <p className="text-sm flex items-center">
                      <FaStethoscope className="mr-1" /> {doc.specialization}
                    </p>
                    <span
                      className={`px-2 py-0.5 text-xs font-semibold rounded-full mt-1 inline-block ${doc.status === "Active" ? "bg-green-600" : "bg-red-600"
                        }`}
                    >
                      {doc.status}
                    </span>
                  </div>

                  {/* Hover Overlay: Actions + Extra Info */}
                  <motion.div
                    className="absolute top-0 left-0 w-full h-full bg-black/70 flex flex-col justify-center items-center text-white p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  >
                    <p className="mb-2 flex items-center">
                      <FaBuilding className="mr-2" /> {doc.clinicName}
                    </p>
                    <p className="mb-4 flex items-center">
                      <FaPhone className="mr-2" /> {doc.contact}
                    </p>

                    <div className="flex gap-3">
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          toggleStatus(doc.id);
                        }}
                        title="Toggle Status"
                        className="text-2xl"
                      >
                        {doc.status === "Active" ? (
                          <FaToggleOn className="text-green-400 hover:text-green-600" />
                        ) : (
                          <FaToggleOff className="text-red-400 hover:text-red-600" />
                        )}
                      </button>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          editDoctor(doc.id);
                        }}
                        title="Edit"
                        className="text-blue-400 hover:text-blue-600 text-xl"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          deleteDoctor(doc.id);
                        }}
                        title="Delete"
                        className="text-red-400 hover:text-red-600 text-xl"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </motion.div>
                </div>
              </Link>
            </motion.div>
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-full mt-6">
            No doctors match the selected filters.
          </p>
        )}
      </div>
    </>
  );
}

export default DoctorList;
