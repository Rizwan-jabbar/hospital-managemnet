import { useState } from "react";
import { FaSave, FaUser, FaHeartbeat, FaFileInvoiceDollar, FaUserMd, FaHospital, FaPhoneAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import { addPatient, getDoctors } from "../../../services/dataStore";
import loginUser from "../../../assets/data/loginUser";

function AddPatientForm() {
  const initialData = {
    patientId: "",
    fullName: "",
    fatherName: "",
    gender: "",
    age: "",
    dob: "",
    cnic: "",
    bloodGroup: "",
    maritalStatus: "",
    photo: "",

    mobile: "",
    alternateMobile: "",
    email: "",
    address: "",
    city: "",
    emergencyName: "",
    emergencyNumber: "",
    emergencyRelation: "",

    bp: "",
    weight: "",
    height: "",
    allergies: "",
    chronicDiseases: "",
    symptoms: "",
    pastHistory: "",
    surgeryHistory: "",
    familyHistory: "",

    visitId: "",
    visitDate: "",
    department: "",
    doctorId: "",
    doctor: "",
    reason: "",
    token: "",
    visitStatus: "",

    diagnosis: "",
    medicines: "",
    dosage: "",
    labTests: "",
    radiology: "",
    treatmentNotes: "",
    followUp: "",

    admitted: "",
    totalBill: "",
    paymentStatus: "",
    insurance: "",
    recordStatus: "",
    medicalSummary: "",
    visitsCount: "",
    surgeriesCount: "",
  };

  const [formData, setFormData] = useState(initialData);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const role = loginUser?.role || "user";
    const doctors = getDoctors();
    const assignedDoctorId = role === "doctor" || role === "assistant"
      ? (loginUser?.doctorId || loginUser?.id)
      : formData.doctorId || formData.doctor;

    const patientId = formData.patientId || `P-${Math.floor(1000 + Math.random() * 9000)}`;
    const payload = {
      ...formData,
      patientId,
      doctorId: assignedDoctorId,
      doctor: assignedDoctorId,
      fullName: formData.fullName?.trim(),
      visitsCount: formData.visitsCount ? Number(formData.visitsCount) : 0,
      surgeriesCount: formData.surgeriesCount ? Number(formData.surgeriesCount) : 0,
      paymentStatus: formData.paymentStatus || "Unpaid",
      recordStatus: formData.recordStatus || "Active",
    };
    addPatient(payload);
    alert("Patient Saved!");
  };

  const hoverEffect = {
    whileHover: { rotateX: -5, rotateY: 5, scale: 1.02 },
    transition: { type: "spring", stiffness: 300 },
  };

  return (
    <section className="page-section max-w-6xl mx-auto space-y-6">
      <div>
        <span className="gradient-chip">Patient Builder</span>
        <h2 className="section-heading">Add / Edit Patient</h2>
        <p className="section-subtext">Capture complete demographics, encounters, and billing info in one pass. Fields adjust automatically based on your role.</p>
      </div>

      <motion.form {...hoverEffect} onSubmit={handleSubmit} className="glass-card p-6 space-y-6">

      {/* Basic Information */}
      <h3 className="font-bold text-lg flex items-center gap-2 text-gray-700">Basic Information</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <input name="patientId" value={formData.patientId} onChange={handleChange} placeholder="Patient ID" className="border p-2 rounded" />
        <input name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Full Name" className="border p-2 rounded" />
        <input name="fatherName" value={formData.fatherName} onChange={handleChange} placeholder="Father/Husband Name" className="border p-2 rounded" />
        <select name="gender" value={formData.gender} onChange={handleChange} className="border p-2 rounded">
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        <input name="age" type="number" value={formData.age} onChange={handleChange} placeholder="Age" className="border p-2 rounded" />
        <input name="dob" type="date" value={formData.dob} onChange={handleChange} className="border p-2 rounded" />
        <input name="cnic" value={formData.cnic} onChange={handleChange} placeholder="CNIC/B-Form" className="border p-2 rounded" />
        <input name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} placeholder="Blood Group" className="border p-2 rounded" />
        <input name="maritalStatus" value={formData.maritalStatus} onChange={handleChange} placeholder="Marital Status" className="border p-2 rounded" />
      </div>

      {/* Contact Information */}
      <h3 className="font-bold text-lg flex items-center gap-2 text-blue-600"><FaPhoneAlt /> Contact Information</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <input name="mobile" value={formData.mobile} onChange={handleChange} placeholder="Mobile" className="border p-2 rounded" />
        <input name="alternateMobile" value={formData.alternateMobile} onChange={handleChange} placeholder="Alternate Mobile" className="border p-2 rounded" />
        <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" className="border p-2 rounded" />
        <input name="address" value={formData.address} onChange={handleChange} placeholder="Address" className="border p-2 rounded" />
        <input name="city" value={formData.city} onChange={handleChange} placeholder="City" className="border p-2 rounded" />
        <input name="emergencyName" value={formData.emergencyName} onChange={handleChange} placeholder="Emergency Contact Name" className="border p-2 rounded" />
        <input name="emergencyNumber" value={formData.emergencyNumber} onChange={handleChange} placeholder="Emergency Contact Number" className="border p-2 rounded" />
        <input name="emergencyRelation" value={formData.emergencyRelation} onChange={handleChange} placeholder="Relation" className="border p-2 rounded" />
      </div>

      {/* Medical Information */}
      <h3 className="font-bold text-lg flex items-center gap-2 text-red-600"><FaHeartbeat /> Medical Information</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <input name="bp" value={formData.bp} onChange={handleChange} placeholder="Blood Pressure" className="border p-2 rounded" />
        <input name="weight" value={formData.weight} onChange={handleChange} placeholder="Weight" className="border p-2 rounded" />
        <input name="height" value={formData.height} onChange={handleChange} placeholder="Height" className="border p-2 rounded" />
        <input name="allergies" value={formData.allergies} onChange={handleChange} placeholder="Allergies" className="border p-2 rounded" />
        <input name="chronicDiseases" value={formData.chronicDiseases} onChange={handleChange} placeholder="Chronic Diseases" className="border p-2 rounded" />
        <input name="symptoms" value={formData.symptoms} onChange={handleChange} placeholder="Symptoms" className="border p-2 rounded" />
        <input name="pastHistory" value={formData.pastHistory} onChange={handleChange} placeholder="Past History" className="border p-2 rounded" />
        <input name="surgeryHistory" value={formData.surgeryHistory} onChange={handleChange} placeholder="Surgical History" className="border p-2 rounded" />
        <input name="familyHistory" value={formData.familyHistory} onChange={handleChange} placeholder="Family History" className="border p-2 rounded" />
      </div>

      {/* Visit / Appointment */}
      <h3 className="font-bold text-lg flex items-center gap-2 text-green-600"><FaUserMd /> Visit / Appointment</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <input name="visitId" value={formData.visitId} onChange={handleChange} placeholder="Visit ID" className="border p-2 rounded" />
        <input name="visitDate" type="date" value={formData.visitDate} onChange={handleChange} className="border p-2 rounded" />
        <select name="department" value={formData.department} onChange={handleChange} className="border p-2 rounded">
          <option value="">Select Department</option>
          <option value="Cardiology">Cardiology</option>
          <option value="OPD">OPD</option>
          <option value="Emergency">Emergency</option>
        </select>
        <select name="doctorId" value={formData.doctorId} onChange={handleChange} className="border p-2 rounded" disabled={loginUser?.role === "doctor" || loginUser?.role === "assistant"}>
          <option value="">Select Doctor</option>
          {getDoctors().map(d => (
            <option key={d.id} value={d.id}>Dr. {d.firstName} {d.lastName} ({d.specialization})</option>
          ))}
        </select>
        <input name="reason" value={formData.reason} onChange={handleChange} placeholder="Reason for Visit" className="border p-2 rounded" />
        <input name="token" type="number" value={formData.token} onChange={handleChange} placeholder="Token Number" className="border p-2 rounded" />
        <select name="visitStatus" value={formData.visitStatus} onChange={handleChange} className="border p-2 rounded">
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {/* Diagnosis & Treatment */}
      <h3 className="font-bold text-lg flex items-center gap-2 text-purple-600"><FaHospital /> Diagnosis & Treatment</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <input name="diagnosis" value={formData.diagnosis} onChange={handleChange} placeholder="Diagnosis" className="border p-2 rounded" />
        <input name="medicines" value={formData.medicines} onChange={handleChange} placeholder="Medicines" className="border p-2 rounded" />
        <input name="dosage" value={formData.dosage} onChange={handleChange} placeholder="Dosage Instructions" className="border p-2 rounded" />
        <input name="labTests" value={formData.labTests} onChange={handleChange} placeholder="Lab Tests" className="border p-2 rounded" />
        <input name="radiology" value={formData.radiology} onChange={handleChange} placeholder="Radiology" className="border p-2 rounded" />
        <input name="treatmentNotes" value={formData.treatmentNotes} onChange={handleChange} placeholder="Treatment Notes" className="border p-2 rounded" />
        <input name="followUp" value={formData.followUp} onChange={handleChange} placeholder="Follow-up Date" type="date" className="border p-2 rounded" />
      </div>

      {/* Billing & Insurance */}
      <h3 className="font-bold text-lg flex items-center gap-2 text-yellow-600"><FaFileInvoiceDollar /> Billing & Insurance</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <input name="totalBill" value={formData.totalBill} onChange={handleChange} placeholder="Total Bill" className="border p-2 rounded" />
        <input name="paymentStatus" value={formData.paymentStatus} onChange={handleChange} placeholder="Payment Status" className="border p-2 rounded" />
        <input name="insurance" value={formData.insurance} onChange={handleChange} placeholder="Insurance" className="border p-2 rounded" />
        <select name="admitted" value={formData.admitted} onChange={handleChange} className="border p-2 rounded">
          <option value="No">Not Admitted</option>
          <option value="Yes">Admitted</option>
        </select>
        <input name="recordStatus" value={formData.recordStatus} onChange={handleChange} placeholder="Record Status" className="border p-2 rounded" />
      </div>

      {/* Summary */}
      <h3 className="font-bold text-lg flex items-center gap-2 text-indigo-600">Medical Summary</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <textarea name="medicalSummary" value={formData.medicalSummary} onChange={handleChange} placeholder="Medical Summary" className="border p-2 rounded md:col-span-2" rows={3} />
        <input name="visitsCount" type="number" value={formData.visitsCount} onChange={handleChange} placeholder="Number of Visits" className="border p-2 rounded" />
        <input name="surgeriesCount" type="number" value={formData.surgeriesCount} onChange={handleChange} placeholder="Number of Surgeries" className="border p-2 rounded" />
      </div>

      <motion.button whileHover={{ scale: 1.05, rotateX: -3, rotateY: 3 }} type="submit" className="gradient-button flex items-center gap-2"><FaSave /> Save Patient</motion.button>
    </motion.form>
    </section>
  );
}

export default AddPatientForm;
