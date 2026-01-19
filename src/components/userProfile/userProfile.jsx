import React from "react";
import { motion } from "framer-motion";
import { FaPhone, FaEnvelope, FaUser, FaCalendarAlt, FaNotesMedical, FaMapMarkerAlt } from "react-icons/fa";
import patients from "../../../assets/data/patientData.jsx";
import doctors from "../../../assets/data/doctorsData.jsx";
import appointments from "../../../assets/data/appoinmentsData.js";
import MyAppointments from "../../appoinments/myAppointments/myAppointments.jsx";
import { useState } from "react";
import { useParams } from "react-router-dom";

function UserProfile({ patientId: propPatientId }) {
    const { id: paramId } = useParams() || {};
    const patientId = propPatientId || paramId || patients[0]?.patientId;

    const patient = patients.find((p) => p.patientId === patientId) || patients[0];

    const patientAppointments = appointments.filter((a) => a.patientId === patient.patientId);

    const patientDoctor = doctors.find((d) => d.id === patient.doctor) || null;


    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="p-6 max-w-5xl mx-auto"
        >
            <div className="flex flex-col md:flex-row gap-6">
                <motion.div
                    className="bg-white rounded-lg shadow p-6 w-full md:w-1/3"
                    whileHover={{ scale: 1.02 }}
                >
                    <div className="flex flex-col items-center text-center">
                        <img src={patient.photo} alt={patient.fullName} className="w-32 h-32 rounded-full object-cover mb-4" />
                        <h2 className="text-xl font-semibold">{patient.fullName}</h2>
                        <p className="text-sm text-gray-500">{patient.patientId}</p>
                        <div className="mt-4 w-full text-left text-sm">
                            <p className="flex items-center gap-2"><FaPhone /> {patient.mobile}</p>
                            <p className="flex items-center gap-2"><FaEnvelope /> {patient.email}</p>
                            <p className="flex items-center gap-2"><FaMapMarkerAlt /> {patient.address}, {patient.city}</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div className="bg-white rounded-lg shadow p-6 flex-1 md:h-screen overflow-y-auto" whileHover={{ scale: 1.01 }}>
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold flex items-center gap-2"><FaUser /> Patient Details</h3>
                        <div className="text-sm text-gray-500">Status: <span className="font-medium">{patient.recordStatus}</span></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 text-sm">
                        <div>
                            <p><strong>Father / Husband:</strong> {patient.fatherName}</p>
                            <p><strong>Gender:</strong> {patient.gender}</p>
                            <p><strong>Age / DOB:</strong> {patient.age} / {patient.dob}</p>
                            <p><strong>CNIC:</strong> {patient.cnic}</p>
                            <p><strong>Blood Group:</strong> {patient.bloodGroup}</p>
                            <p><strong>Marital Status:</strong> {patient.maritalStatus}</p>
                        </div>

                        <div>
                            <p><strong>Emergency:</strong> {patient.emergencyName} ({patient.emergencyRelation})</p>
                            <p><strong>Emergency Contact:</strong> {patient.emergencyNumber}</p>
                            <p><strong>Alternate Mobile:</strong> {patient.alternateMobile}</p>
                            <p><strong>Admitted:</strong> {patient.admitted}</p>
                            <p><strong>Insurance:</strong> {patient.insurance}</p>
                            <p><strong>Payment Status:</strong> {patient.paymentStatus}</p>
                        </div>
                    </div>

                    <div className="mt-6">
                        <h4 className="font-semibold flex items-center gap-2"><FaNotesMedical /> Medical Summary</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3 text-sm">
                            <div>
                                <p><strong>BP:</strong> {patient.bp}</p>
                                <p><strong>Weight:</strong> {patient.weight}</p>
                                <p><strong>Height:</strong> {patient.height}</p>
                                <p><strong>Allergies:</strong> {patient.allergies}</p>
                                <p><strong>Chronic Diseases:</strong> {patient.chronicDiseases}</p>
                            </div>
                            <div>
                                <p><strong>Past History:</strong> {patient.pastHistory}</p>
                                <p><strong>Surgery History:</strong> {patient.surgeryHistory}</p>
                                <p><strong>Family History:</strong> {patient.familyHistory}</p>
                                <p><strong>Current Medicines:</strong> {patient.medicines}</p>
                                <p><strong>Dosage:</strong> {patient.dosage}</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6">
                        <div className="flex items-center justify-between">
                            <h4 className="font-semibold flex items-center gap-2"><FaCalendarAlt /> Appointments</h4>
                            <div className="text-sm text-gray-500">Total: <span className="font-medium">{patientAppointments.length + 1}</span></div>
                        </div>
                        <div className="mt-3 space-y-3">
                            {/* Show the main visit info from patient record */}
                            <motion.div className="p-3 border rounded flex items-start justify-between" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                <div>
                                    <div className="text-sm text-gray-500">Visit ID: {patient.visitId} • {patient.visitDate}</div>
                                    <div className="font-medium">{patient.department} — {patient.reason}</div>
                                    <div className="text-sm text-gray-500">Doctor: {patientDoctor ? `${patientDoctor.firstName} ${patientDoctor.lastName}` : '—'}</div>
                                    <div className="text-sm">Status: <span className="font-medium">{patient.visitStatus}</span></div>
                                </div>
                                <div className="text-right text-sm">
                                    <div>Total Bill</div>
                                    <div className="font-semibold">{patient.totalBill}</div>
                                </div>
                            </motion.div>

                            {/* Other appointments from appointments dataset */}
                            {patientAppointments.length > 0 ? (
                                patientAppointments.map((a) => {
                                    const doc = doctors.find((d) => d.id === a.doctorId);
                                    const statusColor = a.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' : a.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : a.status === 'Booked' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800';
                                    return (
                                        <motion.div key={a.id} className="p-3 border rounded flex items-center justify-between" whileHover={{ scale: 1.01 }}>
                                            <div>
                                                <div className="font-medium">{a.date} • {a.time}</div>
                                                <div className="text-sm text-gray-600">{doc ? `Dr. ${doc.firstName} ${doc.lastName}` : 'Doctor' }</div>
                                                <div className="mt-1 text-sm flex items-center gap-2"><span className={`px-2 py-0.5 rounded-full text-xs ${statusColor}`}>{a.status}</span></div>
                                            </div>
                                            <div className="text-sm text-gray-500">Appt ID: {a.id}</div>
                                        </motion.div>
                                    );
                                })
                            ) : (
                                <div className="text-sm text-gray-500">No other appointments found.</div>
                            )}
                        </div>

                        <div className="mt-4">
                            <h5 className="font-medium mb-3">All Appointments</h5>
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                <MyAppointments />
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}

export default UserProfile;