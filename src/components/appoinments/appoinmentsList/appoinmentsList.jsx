import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiClock,
  FiCheckCircle,
  FiCalendar,
  FiUsers,
} from "react-icons/fi";
import sampleDoctors from "../../../assets/data/doctorsData";
import patients from "../../../assets/data/patientData";
import sampleAppointments from "../../../assets/data/appoinmentsData";



const statusIcons = {
  All: <FiUsers />,
  Pending: <FiClock />,
  Booked: <FiCalendar />,
  Completed: <FiCheckCircle />,
};

function AppointmentsList() {
  const [filter, setFilter] = useState("All");

  const filteredAppointments = sampleAppointments.filter((app) =>
    filter === "All" ? true : app.status === filter
  );

  return (
    <div className="max-w-6xl mx-auto p-6 mt-12">
      {/* ===== Header ===== */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold mb-6 text-gray-800"
      >
        Appointments
      </motion.h1>

      {/* ===== Filter Tabs ===== */}
      <div className="flex flex-wrap gap-3 mb-8 bg-gray-100 p-2 rounded-2xl w-fit">
        {["All", "Pending", "Booked", "Completed"].map((status) => (
          <motion.button
            key={status}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilter(status)}
            className={`flex items-center gap-2 px-6 py-2 rounded-xl text-sm font-semibold
              ${filter === status
                ? "bg-white text-blue-600 shadow-md"
                : "text-gray-600 hover:text-blue-600 hover:bg-white/70"
              }`}
          >
            {statusIcons[status]}
            {status}
          </motion.button>
        ))}
      </div>

      {/* ===== Appointments Table ===== */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="overflow-x-auto bg-white rounded-2xl shadow-lg"
      >
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4 text-left text-gray-600 font-semibold">Patient</th>
              <th className="p-4 text-left text-gray-600 font-semibold">Doctor</th>
              <th className="p-4 text-left text-gray-600 font-semibold">Date</th>
              <th className="p-4 text-left text-gray-600 font-semibold">Time</th>
              <th className="p-4 text-left text-gray-600 font-semibold">Status</th>
              <th className="p-4 text-left text-gray-600 font-semibold">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredAppointments.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-6 text-center text-gray-500">
                  No appointments found
                </td>
              </tr>
            ) : (
              filteredAppointments.map((app) => {
                const doctor = sampleDoctors.find((doc) => doc.id === app.doctorId);
                const patient = patients.find((p) => p.patientId === app.patientId);

                return (
                  <motion.tr
                    key={app.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    whileHover={{ backgroundColor: "#f9fafb" }}
                    className="border-t"
                  >
                    {/* Patient Column */}
                    <td className="p-4">
                      {patient ? (
                        <Link
                          to={`/patientList/${patient.patientId}`}
                          className="flex items-center gap-3 hover:underline"
                        >
                          <img
                            src={patient.photo}
                            alt={patient.fullName}
                            className="w-11 h-11 rounded-full object-cover"
                          />
                          <div>
                            <p className="font-semibold text-gray-800">{patient.fullName}</p>
                            <p className="text-sm text-gray-500">{patient.email}</p>
                          </div>
                        </Link>
                      ) : (
                        <span className="text-red-500 text-sm">Patient not found</span>
                      )}
                    </td>

                    {/* Doctor Column */}
                    <td className="p-4">
                      {doctor ? (
                        <Link
                          to={`/doctorsList/${doctor.id}`}
                          className="flex items-center gap-3 hover:underline"
                        >
                          <img
                            src={doctor.profilePic}
                            alt={`${doctor.firstName} ${doctor.lastName}`}
                            className="w-11 h-11 rounded-full object-cover"
                          />
                          <span className="font-semibold text-gray-800">
                            Dr. {doctor.firstName} {doctor.lastName}
                          </span>
                        </Link>
                      ) : (
                        <span className="text-red-500 text-sm">Doctor not found</span>
                      )}
                    </td>

                    {/* Date & Time */}
                    <td className="p-4 text-gray-700">{app.date}</td>
                    <td className="p-4 text-gray-700">{app.time}</td>

                    {/* Status */}
                    <td className="p-4">
                      <span
                        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold
                          ${app.status === "Pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : app.status === "Booked"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-green-100 text-green-800"
                          }`}
                      >
                        {statusIcons[app.status]}
                        {app.status}
                      </span>
                    </td>

                    <td className="p-4">
                      <Link
                        to={`/appoinmentsList/${app.id}`}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700"
                      >
                        View Details
                      </Link>
                    </td>

                  </motion.tr>
                );
              })
            )}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}

export default AppointmentsList;
