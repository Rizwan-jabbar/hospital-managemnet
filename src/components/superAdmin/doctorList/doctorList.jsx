import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaStethoscope,
  FaBuilding,
  FaPhone,
  FaToggleOn,
  FaToggleOff,
  FaEdit,
  FaTrash,
  FaGraduationCap,
  FaBriefcase,
  FaSearch
} from "react-icons/fa";
import sampleDoctors from "../../../assets/data/doctorsData";
import { Link } from "react-router-dom";
import loginUser from "../../../assets/data/loginUser";
console.log('current user :' , loginUser);


function DoctorList() {
  const [doctors, setDoctors] = useState(sampleDoctors);
  const [filters, setFilters] = useState({
    degree: "",
    specialization: "",
    minExperience: "",
  });
  const [searchTerm, setSearchTerm] = useState("");

  // ===== Prepare dropdown options dynamically from sampleDoctors =====
  const degreeOptions = [...new Set(doctors.flatMap(doc => doc.degrees.split(",").map(d => d.trim())))];
  const specializationOptions = [...new Set(doctors.map(doc => doc.specialization))];
  const experienceOptions = [...new Set(doctors.map(doc => doc.experience))].sort((a,b)=>a-b);

  // ===== Filtered doctors based on dropdowns and search =====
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

    const searchMatch = searchTerm
      ? `${doc.firstName} ${doc.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.clinicName.toLowerCase().includes(searchTerm.toLowerCase())
      : true;

    return degreeMatch && specializationMatch && experienceMatch && searchMatch;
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

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <>
      <motion.h3
        className="text-2xl text-blue-600 capitalize font-bold text-center mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Doctors
      </motion.h3>

      {/* ===== Search Bar ===== */}
      <motion.div
        className="flex justify-center mb-6"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="relative w-full max-w-md">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search doctors by name, specialization, or clinic..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent shadow-sm"
          />
        </div>
      </motion.div>

      {/* ===== Filter Bar with Dropdowns ===== */}
      <motion.div
        className="flex flex-wrap justify-center gap-4 mb-6 p-4 bg-gray-50 rounded-xl shadow-inner"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        {/* Degree Filter */}
        <motion.div
          className="flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <FaGraduationCap className="text-gray-600" />
          <select
            value={filters.degree}
            onChange={(e) => setFilters({ ...filters, degree: e.target.value })}
            className="px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200"
          >
            <option value="">All Degrees</option>
            {degreeOptions.map((deg, i) => (
              <option key={i} value={deg}>{deg}</option>
            ))}
          </select>
        </motion.div>

        {/* Specialization Filter */}
        <motion.div
          className="flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <FaStethoscope className="text-gray-600" />
          <select
            value={filters.specialization}
            onChange={(e) => setFilters({ ...filters, specialization: e.target.value })}
            className="px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200"
          >
            <option value="">All Specializations</option>
            {specializationOptions.map((spec, i) => (
              <option key={i} value={spec}>{spec}</option>
            ))}
          </select>
        </motion.div>

        {/* Minimum Experience Filter */}
        <motion.div
          className="flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <FaBriefcase className="text-gray-600" />
          <select
            value={filters.minExperience}
            onChange={(e) => setFilters({ ...filters, minExperience: e.target.value })}
            className="px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200"
          >
            <option value="">Any Experience</option>
            {experienceOptions.map((exp, i) => (
              <option key={i} value={exp}>{exp} years</option>
            ))}
          </select>
        </motion.div>

        {/* Clear Filters */}
        <motion.button
          onClick={() => {
            setFilters({ degree: "", specialization: "", minExperience: "" });
            setSearchTerm("");
          }}
          className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all duration-200 shadow-md"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Clear All
        </motion.button>
      </motion.div>
      {/* ===== End Filter Bar ===== */}

      {/* Doctor Cards */}
      <motion.div
        className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <AnimatePresence>
          {filteredDoctors.length > 0 ? (
            filteredDoctors.map((doc) => (
              <motion.div
                key={doc.id}
                className="relative w-full h-80 cursor-pointer rounded-xl overflow-hidden shadow-lg border border-gray-200 group"
                variants={cardVariants}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                layout
              >
                <Link to={`/doctorsList/${doc.id}`} className="block w-full h-full">
                  <div className="w-full h-full relative">
                    <motion.img
                      src={doc.profilePic || "https://via.placeholder.com/400x320.png?text=Doctor"}
                      alt={`${doc.firstName} ${doc.lastName}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:opacity-60"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    />

                    {/* Overlay: Always visible basic info */}
                    <motion.div
                      className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent text-white p-4"
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <h3 className="text-lg font-bold">{doc.firstName} {doc.lastName}</h3>
                      <p className="text-sm flex items-center">
                        <FaStethoscope className="mr-1" /> {doc.specialization}
                      </p>
                      <motion.span
                        className={`px-2 py-0.5 text-xs font-semibold rounded-full mt-1 inline-block ${doc.status === "Active" ? "bg-green-600" : "bg-red-600"
                          }`}
                        whileHover={{ scale: 1.1 }}
                      >
                        {doc.status}
                      </motion.span>
                    </motion.div>

                    {/* Hover Overlay: Actions + Extra Info */}
                    <motion.div
                      className="absolute top-0 left-0 w-full h-full bg-black/70 flex flex-col justify-center items-center text-white p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                    >
                      <motion.p
                        className="mb-2 flex items-center"
                        initial={{ x: -20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                      >
                        <FaBuilding className="mr-2" /> {doc.clinicName}
                      </motion.p>
                      <motion.p
                        className="mb-4 flex items-center"
                        initial={{ x: -20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                      >
                        <FaPhone className="mr-2" /> {doc.contact}
                      </motion.p>

                     {
                      loginUser.role === "super-admin" && (
                         <motion.div
                        className="flex gap-3"
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                      >
                        <motion.button
                          onClick={(e) => {
                            e.preventDefault();
                            toggleStatus(doc.id);
                          }}
                          title="Toggle Status"
                          className="text-2xl"
                          whileHover={{ scale: 1.2, rotate: 10 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          {doc.status === "Active" ? (
                            <FaToggleOn className="text-green-400 hover:text-green-600" />
                          ) : (
                            <FaToggleOff className="text-red-400 hover:text-red-600" />
                          )}
                        </motion.button>
                        <motion.button
                          onClick={(e) => {
                            e.preventDefault();
                            editDoctor(doc.id);
                          }}
                          title="Edit"
                          className="text-blue-400 hover:text-blue-600 text-xl"
                          whileHover={{ scale: 1.2, rotate: -10 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <FaEdit />
                        </motion.button>
                        <motion.button
                          onClick={(e) => {
                            e.preventDefault();
                            deleteDoctor(doc.id);
                          }}
                          title="Delete"
                          className="text-red-400 hover:text-red-600 text-xl"
                          whileHover={{ scale: 1.2, rotate: 10 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <FaTrash />
                        </motion.button>
                      </motion.div>
                      )
                     }
                    </motion.div>
                  </div>
                </Link>
              </motion.div>
            ))
          ) : (
            <motion.p
              className="text-center text-gray-500 col-span-full mt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              No doctors match the selected filters.
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}

export default DoctorList;
