import { useParams } from "react-router-dom";
import patients from "../../../assets/data/patientData";
import sampleDoctors from "../../../assets/data/doctorsData";
import { FaPhoneAlt, FaHeartbeat, FaUserMd, FaIdCard, FaHospital, FaFileInvoiceDollar } from "react-icons/fa";
import { motion } from 'framer-motion';

function PatientDetails() {
  const { id } = useParams();
  const currentPatient = patients.find((p) => p.patientId === id);

  if (!currentPatient)
    return <p className="text-red-500 uppercase text-2xl">Patient Not Found</p>;

  const assignedDoctor = sampleDoctors.find(d => d.id.toString() === currentPatient.doctor.toString());

  const cardHover = {
    whileHover: { rotateX: -5, rotateY: 5, scale: 1.02 },
    transition: { type: 'spring', stiffness: 300 }
  };

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      {/* Header */}
      <motion.div {...cardHover} className="flex items-center gap-6 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-2xl p-6 shadow-lg">
        <img
          src={currentPatient.photo || "https://i.pravatar.cc/150?img=12"}
          alt={currentPatient.fullName}
          className="w-28 h-28 rounded-full border-4 border-white object-cover"
        />
        <div>
          <h1 className="text-3xl font-bold">{currentPatient.fullName}</h1>
          <p className="text-md mt-1">Patient ID: <span className="font-semibold">{currentPatient.patientId}</span></p>
          <p className="text-md">Gender: <span className="font-semibold">{currentPatient.gender}</span> | Age: <span className="font-semibold">{currentPatient.age}</span></p>
        </div>
      </motion.div>

      {/* Contact Information */}
      <motion.div {...cardHover} className="bg-white rounded-2xl shadow p-5 space-y-3 border-l-4 border-blue-500">
        <h2 className="font-bold text-xl flex items-center gap-2 text-blue-600"><FaPhoneAlt /> Contact Information</h2>
        <p>Mobile: <span className="font-semibold">{currentPatient.mobile}</span></p>
        <p>Alternate: <span className="font-semibold">{currentPatient.alternateMobile}</span></p>
        <p>Email: <span className="font-semibold">{currentPatient.email || 'N/A'}</span></p>
        <p>Address: <span className="font-semibold">{currentPatient.address}, {currentPatient.city}</span></p>
        <p>Emergency Contact: <span className="font-semibold">{currentPatient.emergencyName} ({currentPatient.emergencyRelation}) - {currentPatient.emergencyNumber}</span></p>
      </motion.div>

      {/* Medical Information */}
      <motion.div {...cardHover} className="bg-white rounded-2xl shadow p-5 space-y-3 border-l-4 border-red-500">
        <h2 className="font-bold text-xl flex items-center gap-2 text-red-600"><FaHeartbeat /> Medical Information</h2>
        <p>BP: <span className="font-semibold">{currentPatient.bp}</span></p>
        <p>Weight: <span className="font-semibold">{currentPatient.weight}</span></p>
        <p>Height: <span className="font-semibold">{currentPatient.height}</span></p>
        <p>Allergies: <span className="font-semibold">{currentPatient.allergies}</span></p>
        <p>Chronic Diseases: <span className="font-semibold">{currentPatient.chronicDiseases}</span></p>
        <p>Symptoms: <span className="font-semibold">{currentPatient.symptoms}</span></p>
        <p>Past History: <span className="font-semibold">{currentPatient.pastHistory}</span></p>
        <p>Surgical History: <span className="font-semibold">{currentPatient.surgeryHistory}</span></p>
        <p>Family History: <span className="font-semibold">{currentPatient.familyHistory}</span></p>
      </motion.div>

      {/* Visit / Appointment Details */}
      <motion.div {...cardHover} className="bg-white rounded-2xl shadow p-5 space-y-3 border-l-4 border-green-500">
        <h2 className="font-bold text-xl flex items-center gap-2 text-green-600"><FaUserMd /> Visit Details</h2>
        <p>Visit ID: <span className="font-semibold">{currentPatient.visitId}</span></p>
        <p>Date: <span className="font-semibold">{currentPatient.visitDate}</span></p>
        <p>Department: <span className="font-semibold">{currentPatient.department}</span></p>
        <p>Reason: <span className="font-semibold">{currentPatient.reason}</span></p>
        <p>Token Number: <span className="font-semibold">{currentPatient.token}</span></p>
        <p>Status: <span className="font-semibold">{currentPatient.visitStatus}</span></p>

        {assignedDoctor && (
          <div className="mt-4 bg-gray-50 rounded-xl p-3 flex flex-col lg:flex-row items-center gap-4 border-l-4 border-green-500">
            <img
              src={assignedDoctor.photo || "https://i.pravatar.cc/100?img=32"}
              alt={assignedDoctor.name}
              className="w-20 h-20 rounded-full border-2 border-gray-300 object-cover"
            />
            <div>
              <h3 className="font-semibold text-lg">Dr. {assignedDoctor.name}</h3>
              <p>Specialty: <span className="font-semibold">{assignedDoctor.specialty}</span></p>
              <p>Contact: <span className="font-semibold">{assignedDoctor.phone}</span></p>
              <p>Email: <span className="font-semibold">{assignedDoctor.email}</span></p>
            </div>
          </div>
        )}
      </motion.div>

      {/* Diagnosis & Treatment */}
      <motion.div {...cardHover} className="bg-white rounded-2xl shadow p-5 space-y-3 border-l-4 border-purple-500">
        <h2 className="font-bold text-xl flex items-center gap-2 text-purple-600"><FaHospital /> Diagnosis & Treatment</h2>
        <p>Diagnosis: <span className="font-semibold">{currentPatient.diagnosis}</span></p>
        <p>Medicines: <span className="font-semibold">{currentPatient.medicines}</span></p>
        <p>Dosage: <span className="font-semibold">{currentPatient.dosage}</span></p>
        <p>Lab Tests: <span className="font-semibold">{currentPatient.labTests}</span></p>
        <p>Radiology: <span className="font-semibold">{currentPatient.radiology}</span></p>
        <p>Treatment Notes: <span className="font-semibold">{currentPatient.treatmentNotes}</span></p>
        <p>Follow-up: <span className="font-semibold">{currentPatient.followUp}</span></p>
      </motion.div>

      {/* Billing */}
      <motion.div {...cardHover} className="bg-white rounded-2xl shadow p-5 space-y-3 border-l-4 border-yellow-500">
        <h2 className="font-bold text-xl flex items-center gap-2 text-yellow-600"><FaFileInvoiceDollar /> Billing & Payment</h2>
        <p>Total Bill: <span className="font-semibold">{currentPatient.totalBill}</span></p>
        <p>Payment Status: <span className="font-semibold">{currentPatient.paymentStatus}</span></p>
        <p>Insurance: <span className="font-semibold">{currentPatient.insurance}</span></p>
      </motion.div>

      {/* System Data */}
      <motion.div {...cardHover} className="bg-white rounded-2xl shadow p-5 space-y-3 border-l-4 border-gray-500">
        <h2 className="font-bold text-xl flex items-center gap-2 text-gray-700"><FaIdCard /> System Information</h2>
        <p>Record Status: <span className="font-semibold">{currentPatient.recordStatus}</span></p>
      </motion.div>
    </div>
  );
}

export default PatientDetails;