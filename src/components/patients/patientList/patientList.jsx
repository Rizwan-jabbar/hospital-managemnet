import { motion } from "framer-motion";
import { FaPhoneAlt, FaHeartbeat, FaUserMd, FaIdCard } from "react-icons/fa";
import patients from "../../../assets/data/patientData";
import { Link } from "react-router-dom";

export default function PatientList() {

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-6">Patient Records</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {patients.map((p) => (
          <Link to = {`/patientList/${p.patientId}`} >
          <motion.div
          key={p.patientId}
          whileHover={{ y: -10, scale: 1.03 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-4 flex items-center gap-4">
              <img
                src={p.photo}
                alt={p.fullName}
                className="w-20 h-20 rounded-full border-4 border-white object-cover"
              />
              <div className="text-white">
                <h2 className="text-lg font-semibold">{p.fullName}</h2>
                <p className="text-sm">Patient ID: {p.patientId}</p>
              </div>
            </div>

            {/* Body */}
            <div className="p-4 space-y-2 text-sm">
              <p><FaIdCard className="inline mr-2 text-blue-500" />{p.gender}, {p.age} yrs</p>
              <p><FaPhoneAlt className="inline mr-2 text-green-500" />{p.mobile}</p>
              <p><FaHeartbeat className="inline mr-2 text-red-500" />BP: {p.bp} | {p.chronicDiseases}</p>
              <p><FaUserMd className="inline mr-2 text-purple-500" />{p.doctor}</p>

              <div className="pt-2 flex justify-between text-xs">
                <span className="px-2 py-1 rounded bg-gray-100">{p.department}</span>
                <span className={`px-2 py-1 rounded ${p.recordStatus === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                  {p.recordStatus}
                </span>
              </div>
            </div>

            {/* Hover Footer */}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              className="bg-gray-50 px-4 py-3 text-xs text-gray-600"
            >
              Last Visit: {p.visitDate} | Bill: {p.totalBill}
            </motion.div>
          </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}
