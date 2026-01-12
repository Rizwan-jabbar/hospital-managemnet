import { Link, useParams } from "react-router-dom";
import sampleDoctors from "../../../assets/data/doctorsData";
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiGlobe, FiLinkedin, FiUser, FiClock, FiDollarSign } from "react-icons/fi";
import { FaEnvelope, FaPhone } from "react-icons/fa";
import { useState } from "react";

function DoctorDetails() {
  const { id } = useParams();
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
    message: "",
  });

  const currentDoctor = sampleDoctors.find(
    (dr) => dr.id.toString() === id.toString()
  );

  if (!currentDoctor)
    return (
      <p className="text-red-600 uppercase text-2xl text-center mt-10">
        Invalid doctor ID
      </p>
    );

  const handlePrint = () => {
    const printContent = document.getElementById("doctor-details-print");
    const printWindow = window.open("", "_blank");
    printWindow.document.write("<html><head><title>Doctor Details</title>");
    printWindow.document.write('<link href="https://cdn.jsdelivr.net/npm/tailwindcss@3.3.3/dist/tailwind.min.css" rel="stylesheet">');
    printWindow.document.write("</head><body>");
    printWindow.document.write(printContent.innerHTML);
    printWindow.document.write("</body></html>");
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
  };

  const handleInputChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now, just log the data
    console.log("Appointment Request:", formData);
    alert("Appointment request sent!");
    setFormData({ name: "", email: "", date: "", message: "" });
    setShowModal(false);
  };

  return (
    <motion.div
      className="max-w-5xl mx-auto p-6 bg-white shadow-xl rounded-2xl mt-10 mb-10"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* ===== Print Button ===== */}
      <div className="flex justify-end mb-4">
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition-all"
        >
          Print Details
        </button>
      </div>

      {/* ===== Doctor Details Section ===== */}
      <div id="doctor-details-print">
        {/* Top section: profile pic + basic info */}
        <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
          <motion.img
            src={currentDoctor.profilePic}
            alt={`${currentDoctor.firstName} ${currentDoctor.lastName}`}
            className="w-48 h-48 object-cover rounded-full border-4 border-blue-500 shadow-lg"
            whileHover={{ scale: 1.05 }}
          />

          <div className="flex-1">
            <h1 className="text-4xl font-extrabold mb-3 text-gray-800">
              Dr. {currentDoctor.firstName} {currentDoctor.lastName}
            </h1>

            <div className="flex flex-wrap gap-4 text-gray-600 mb-4">
              <div className="flex items-center gap-2">
                <FiUser className="text-blue-500" />
                <span>{currentDoctor.gender}</span>
              </div>
              <div className="flex items-center gap-2">
                <FiClock className="text-blue-500" />
                <span>DOB: {currentDoctor.dob}</span>
              </div>
              <div className="flex items-center gap-2">
                <FiPhone className="text-blue-500" />
                <span>{currentDoctor.contact}</span>
              </div>
              <div className="flex items-center gap-2">
                <FiMail className="text-blue-500" />
                <span>{currentDoctor.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <FiMapPin className="text-blue-500" />
                <span>{currentDoctor.address}</span>
              </div>
            </div>

            {/* Contact Buttons */}
            <div className="mt-4 flex flex-wrap gap-4">
              <a
                href={`tel:${currentDoctor.contact}`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-all duration-300"
              >
                <FiPhone className="text-lg" />
                Contact Doctor
              </a>

              <a
                href={`mailto:${currentDoctor.email}`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition-all duration-300"
              >
                <FiMail className="text-lg" />
                Email Doctor
              </a>

              {/* Book Appointment Button */}
              <button
                onClick={() => setShowModal(true)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg shadow-md hover:bg-purple-700 transition-all duration-300"
              >
                <FiMail className="text-lg" />
                Book Appointment
              </button>
            </div>
          </div>
        </div>

        {/* Professional info */}
        <motion.div
          className="mt-8 grid md:grid-cols-2 gap-6 text-gray-700"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div>
            <p><span className="font-semibold">Degrees:</span> {currentDoctor.degrees}</p>
            <p><span className="font-semibold">Specialization:</span> {currentDoctor.specialization}</p>
            <p><span className="font-semibold">License Number:</span> {currentDoctor.licenseNumber}</p>
          </div>
          <div>
            <p><span className="font-semibold">Experience:</span> {currentDoctor.experience} years</p>
            <p><span className="font-semibold">Languages:</span> {currentDoctor.languages}</p>
            <p><span className="font-semibold">Certifications:</span> {currentDoctor.certifications}</p>
          </div>
        </motion.div>

        {/* here goes appoinment details */}

        <motion.div 
         className="mt-8 grid md:grid-cols-2 gap-6 text-gray-700"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >

          <ul className="w-fit bg-gray-200 px-6 py-2  rounded-lg ">
            <li className="uppercase font-bold text-2xl mb-4 text-blue-400">appoinments</li>
            <li className="underline capitalize"><b>total appoinments</b> : {currentDoctor.appointments.total}</li>
            <li className="underline capitalize text-green-500"><b>completed appoinments</b> : {currentDoctor.appointments.completed}</li>
            <li className="underline capitalize text-orange-600"><b>pending appoinments</b> : {currentDoctor.appointments.pending}</li>
          </ul>

        </motion.div>

        {/* Clinic info */}
        <motion.div
          className="mt-8 grid md:grid-cols-2 gap-6 bg-blue-50 p-6 rounded-xl shadow-inner"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <p><span className="font-semibold">Clinic:</span> {currentDoctor.clinicName}</p>
          <p><span className="font-semibold">Address:</span> {currentDoctor.clinicAddress}</p>
          <p className="flex items-center gap-2"><FiClock className="text-blue-500"/> {currentDoctor.workingDays}, {currentDoctor.workingHours}</p>
          <p className="flex items-center gap-2"><FiDollarSign className="text-blue-500"/> ₹{currentDoctor.consultationFee}</p>
          <p><span className="font-semibold">Telemedicine:</span> {currentDoctor.telemedicine}</p>
        </motion.div>

        {/* Online / Social */}
        <motion.div
          className="mt-8 grid md:grid-cols-2 gap-6 text-gray-700"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <p className="flex items-center gap-2"><FiGlobe className="text-blue-500"/><a href={currentDoctor.website} target="_blank" className="underline text-blue-600">{currentDoctor.website}</a></p>
          <p className="flex items-center gap-2"><FiLinkedin className="text-blue-500"/><a href={currentDoctor.linkedin} target="_blank" className="underline text-blue-600">{currentDoctor.linkedin}</a></p>
          <p><span className="font-semibold">Social Media:</span> {currentDoctor.socialMedia}</p>
        </motion.div>

        {/* Emergency / system info */}
        <motion.div
          className="mt-8 grid md:grid-cols-2 gap-6 text-gray-700 bg-gray-50 p-6 rounded-xl shadow-inner"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <p><span className="font-semibold">Emergency Contact:</span> {currentDoctor.emergencyContact}</p>
          <p><span className="font-semibold">Alternate Person:</span> {currentDoctor.alternatePerson}</p>
          <p><span className="font-semibold">Insurance:</span> {currentDoctor.insurance}</p>
          <p><span className="font-semibold">Username:</span> {currentDoctor.username}</p>
          <p><span className="font-semibold">Role:</span> {currentDoctor.role}</p>
          <p><span className="font-semibold">Status:</span> {currentDoctor.status}</p>
        </motion.div>

        {/* Assistant Info */}
        <motion.div className="mt-8">
          <div className="bg-white shadow-lg rounded-2xl border border-gray-200 p-6">
            <h3 className="text-2xl font-bold mb-4 text-gray-800">Assistant Info</h3>
            <Link to={`/assistantsList/${currentDoctor.id}`}>
              <div className="flex flex-col lg:flex-row items-center hover:scale-110 transition-all duration-500 ease-in-out gap-6 shadow-lg w-fit p-2 rounded-md bg-gray-100">
                <img
                  src={currentDoctor.assistant.profilePic}
                  alt={`${currentDoctor.assistant.firstName} ${currentDoctor.assistant.lastName}`}
                  className="w-24 h-24 object-cover rounded-full border border-gray-300"
                />
                <div className="space-y-1">
                  <h4 className="text-xl font-semibold text-gray-800">
                    {currentDoctor.assistant.firstName} {currentDoctor.assistant.lastName}
                  </h4>
                  <p className="flex items-center gap-2 text-gray-600">
                    <FaPhone className="text-gray-500" /> {currentDoctor.assistant.contact}
                  </p>
                  <p className="flex items-center gap-2 text-gray-600">
                    <FaEnvelope className="text-red-500" /> {currentDoctor.assistant.email}
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* ===== Appointment Modal ===== */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-xl p-6 w-full max-w-md shadow-lg relative"
          >
            <h2 className="text-2xl font-bold mb-4">Book Appointment with Dr. {currentDoctor.lastName}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Your Name"
                required
                className="w-full border rounded-lg p-2"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Your Email"
                required
                className="w-full border rounded-lg p-2"
              />
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                required
                className="w-full border rounded-lg p-2"
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Your Message"
                rows="4"
                className="w-full border rounded-lg p-2"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
                >
                  Submit
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}

export default DoctorDetails;
