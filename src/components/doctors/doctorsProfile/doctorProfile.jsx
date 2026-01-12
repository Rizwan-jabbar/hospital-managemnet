import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaUser, FaPhone, FaEnvelope, FaIdCard, FaCalendarAlt } from "react-icons/fa";

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loginUser = JSON.parse(localStorage.getItem("loginUser"));
    if (loginUser) setUser(loginUser);
  }, []);

  if (!user) {
    return <p className="text-red-500 text-xl text-center mt-10">User not found or not logged in.</p>;
  }

  // Decide what role it is
  const isDoctor = user.role?.toLowerCase() === "doctor";
  const isAssistant = user.role?.toLowerCase() === "assistant";
  const isPatient = user.role?.toLowerCase() === "patient";

  return (
    <motion.div
      className="max-w-5xl mx-auto p-6 bg-white rounded-2xl shadow-lg space-y-6 mt-10"
      whileHover={{ rotateX: -5, rotateY: 5, scale: 1.03 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      {/* Header */}
      <div className="flex items-center gap-6">
        <img
          src={user.profilePic || user.photo || "https://i.pravatar.cc/150?img=12"}
          alt={user.fullName || `${user.firstName} ${user.lastName}`}
          className="w-32 h-32 rounded-full border-4 border-blue-300 object-cover"
        />
        <div>
          <h1 className="text-3xl font-bold">
            {user.fullName || `${user.firstName} ${user.lastName}`}
          </h1>
          <p className="text-gray-600 font-semibold">{user.role}</p>
        </div>
      </div>

      {/* Personal Info */}
      <div className="bg-white rounded-2xl shadow p-4 border-l-4 border-blue-500 space-y-2">
        <h2 className="font-bold text-xl flex items-center gap-2"><FaUser /> Personal Information</h2>
        {user.gender && <p>Gender: <span className="font-semibold">{user.gender}</span></p>}
        {user.dob && <p>Date of Birth: <span className="font-semibold">{user.dob}</span></p>}
        {user.idNumber && <p>ID: <span className="font-semibold">{user.idNumber}</span></p>}
        {user.address && <p>Address: <span className="font-semibold">{user.address}</span></p>}
        {user.city && <p>City: <span className="font-semibold">{user.city}</span></p>}
      </div>

      {/* Contact Info */}
      <div className="bg-white rounded-2xl shadow p-4 border-l-4 border-green-500 space-y-2">
        <h2 className="font-bold text-xl flex items-center gap-2"><FaPhone /> Contact Information</h2>
        {user.contact && <p>Mobile: <span className="font-semibold">{user.contact}</span></p>}
        {user.alternateMobile && <p>Alternate: <span className="font-semibold">{user.alternateMobile}</span></p>}
        {user.email && <p>Email: <span className="font-semibold">{user.email}</span></p>}
      </div>

      {/* Doctor-specific info */}
      {isDoctor && (
        <>
          <div className="bg-white rounded-2xl shadow p-4 border-l-4 border-red-500 space-y-2">
            <h2 className="font-bold text-xl flex items-center gap-2"><FaIdCard /> Professional Information</h2>
            {user.degrees && <p>Degrees: <span className="font-semibold">{user.degrees}</span></p>}
            {user.specialization && <p>Specialization: <span className="font-semibold">{user.specialization}</span></p>}
            {user.licenseNumber && <p>License #: <span className="font-semibold">{user.licenseNumber}</span></p>}
            {user.experience && <p>Experience: <span className="font-semibold">{user.experience} years</span></p>}
            {user.languages && <p>Languages: <span className="font-semibold">{user.languages}</span></p>}
            {user.certifications && <p>Certifications: <span className="font-semibold">{user.certifications}</span></p>}
          </div>

          {/* Assistant info if available */}
          {user.assistant && (
            <div className="bg-white rounded-2xl shadow p-4 border-l-4 border-purple-500 space-y-2">
              <h2 className="font-bold text-xl flex items-center gap-2">Assistant Information</h2>
              <p>Name: <span className="font-semibold">{user.assistant.firstName} {user.assistant.lastName}</span></p>
              <p>Gender: <span className="font-semibold">{user.assistant.gender}</span></p>
              <p>Contact: <span className="font-semibold">{user.assistant.contact}</span></p>
              <p>Email: <span className="font-semibold">{user.assistant.email}</span></p>
              <p>Experience: <span className="font-semibold">{user.assistant.experience} years</span></p>
              <p>Skills: <span className="font-semibold">{user.assistant.skills}</span></p>
            </div>
          )}
        </>
      )}

      {/* Patient-specific info */}
      {isPatient && (
        <div className="bg-white rounded-2xl shadow p-4 border-l-4 border-red-500 space-y-2">
          <h2 className="font-bold text-xl flex items-center gap-2"><FaCalendarAlt /> Patient Information</h2>
          <p>Patient ID: <span className="font-semibold">{user.patientId}</span></p>
          <p>Blood Group: <span className="font-semibold">{user.bloodGroup}</span></p>
          <p>Medical History: <span className="font-semibold">{user.pastHistory}</span></p>
          <p>Chronic Diseases: <span className="font-semibold">{user.chronicDiseases}</span></p>
          <p>Visit Date: <span className="font-semibold">{user.visitDate}</span></p>
          <p>Department: <span className="font-semibold">{user.department}</span></p>
          <p>Doctor Assigned: <span className="font-semibold">{user.doctor}</span></p>
          <p>Payment Status: <span className="font-semibold">{user.paymentStatus}</span></p>
        </div>
      )}
    </motion.div>
  );
}

export default Profile;
