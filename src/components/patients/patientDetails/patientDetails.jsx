import { useParams } from "react-router-dom";
import { getDoctors, getPatients } from "../../../services/dataStore";
import { FaPhoneAlt, FaHeartbeat, FaUserMd, FaIdCard, FaHospital, FaFileInvoiceDollar } from "react-icons/fa";
import { motion } from 'framer-motion';
import loginUser from "../../../assets/data/loginUser";

function PatientDetails() {
  const { id } = useParams();
  const patients = getPatients();
  const doctors = getDoctors();
  const currentPatient = patients.find((p) => p.patientId === id);
  const role = loginUser?.role || "user";
  const doctorId = loginUser?.doctorId || loginUser?.id;
  const patientId = loginUser?.patientId || loginUser?.id;

  if (currentPatient) {
    const pDoctorId = currentPatient.doctorId || currentPatient.doctor;
    if (role === "doctor" || role === "assistant") {
      if (String(pDoctorId) !== String(doctorId)) {
        return <p className="text-red-500 uppercase text-2xl">Access Denied</p>;
      }
    }
    if (role === "user" && String(currentPatient.patientId) !== String(patientId)) {
      return <p className="text-red-500 uppercase text-2xl">Access Denied</p>;
    }
  }

  if (!currentPatient)
    return <p className="text-red-500 uppercase text-2xl">Patient Not Found</p>;

  const assignedDoctor = doctors.find(d => String(d.id) === String(currentPatient.doctorId || currentPatient.doctor));

  const cardHover = {
    whileHover: { rotateX: -5, rotateY: 5, scale: 1.02 },
    transition: { type: 'spring', stiffness: 300 }
  };

  const handlePrint = () => {
    const el = document.querySelector('.patient-print-content') || document.querySelector('.printable-area');
    if (!el) return window.print();

    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow.document;
    doc.open();
    doc.write('<!doctype html><html><head><title>Patient Details</title>');
    // minimal inline styles to ensure visibility in print
    doc.write('<style>body{font-family: Arial, Helvetica, sans-serif; margin:20px; color:#111;} img{max-width:100%;height:auto;} .rounded-2xl{border-radius:1rem;} .shadow{box-shadow:0 1px 3px rgba(0,0,0,0.1);} </style>');
    doc.write('</head><body>');

    // clone node to preserve content
    const clone = el.cloneNode(true);
    // remove any elements that should not appear in print (buttons, interactive controls, no-print blocks)
    clone.querySelectorAll('button, a, .no-print').forEach(n => n.remove());

    doc.body.appendChild(clone);
    doc.write('</body></html>');
    doc.close();

    const doPrint = () => {
      try {
        iframe.contentWindow.focus();
        iframe.contentWindow.print();
      } catch (e) { window.print(); }
      setTimeout(() => { document.body.removeChild(iframe); }, 500);
    };

    setTimeout(doPrint, 300);
  };

  return (
    <section className="page-section max-w-5xl mx-auto space-y-6 printable-area">
      {/* Header (with Print action) */}
      <motion.div {...cardHover} className="flex items-center justify-between gap-6 bg-gradient-to-r from-indigo-600 via-sky-600 to-cyan-500 text-white rounded-2xl p-6 shadow-lg">
        <div className="flex items-center gap-6">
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
        </div>

        <div className="flex items-center gap-3">
          <button onClick={handlePrint} className="gradient-button" aria-label="Print patient details">Print Summary</button>
        </div>
      </motion.div>

      {/* Printable content (exclude header) */}
      <div className="patient-print-content">
        <div className="print-only mb-4">
          <div className="flex items-center gap-4">
            <img src={currentPatient.photo || "https://i.pravatar.cc/150?img=12"} alt={currentPatient.fullName} className="w-24 h-24 rounded-full object-cover border" />
            <div>
              <h2 className="text-2xl font-semibold text-gray-800">{currentPatient.fullName}</h2>
              <p className="text-sm text-gray-600">Patient ID: {currentPatient.patientId}</p>
            </div>
          </div>
        </div>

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
          <div className="mt-4 bg-gray-50 rounded-xl p-3 flex flex-col lg:flex-row items-center gap-4 border-l-4 border-green-500 no-print">
            <img
              src={assignedDoctor.profilePic || "https://i.pravatar.cc/100?img=32"}
              alt={`${assignedDoctor.firstName} ${assignedDoctor.lastName}`}
              className="w-20 h-20 rounded-full border-2 border-gray-300 object-cover"
            />
            <div>
              <h3 className="font-semibold text-lg">Dr. {assignedDoctor.firstName} {assignedDoctor.lastName}</h3>
              <p>Specialty: <span className="font-semibold">{assignedDoctor.specialization}</span></p>
              <p>Contact: <span className="font-semibold">{assignedDoctor.contact}</span></p>
              <p>Email: <span className="font-semibold">{assignedDoctor.email}</span></p>
            </div>
          </div>
        )}
      </motion.div>

      {/* Medical Summary */}
      <motion.div {...cardHover} className="bg-white rounded-2xl shadow p-5 space-y-3 border-l-4 border-indigo-500">
        <h2 className="font-bold text-xl flex items-center gap-2 text-indigo-600"><FaIdCard /> Medical Summary</h2>
        <p>Summary: <span className="font-semibold">{currentPatient.medicalSummary || "N/A"}</span></p>
        <p>Total Visits: <span className="font-semibold">{currentPatient.visitsCount ?? "N/A"}</span></p>
        <p>Surgeries: <span className="font-semibold">{currentPatient.surgeriesCount ?? "N/A"}</span></p>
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
    </section>
  );
}

export default PatientDetails;