import { useParams, useNavigate } from "react-router-dom";
import sampleAppointments from "../../../assets/data/appoinmentsData";
import sampleDoctors from "../../../assets/data/doctorsData";
import patients from "../../../assets/data/patientData";

function AppoinmentsDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const appointment = sampleAppointments.find(
    (app) => app.id === Number(id)
  );

  if (!appointment) {
    return <p className="p-6 text-red-500">Appointment not found</p>;
  }

  const doctor = sampleDoctors.find(
    (doc) => doc.id === appointment.doctorId
  );

  const patient = patients.find(
    (p) => p.patientId === appointment.patientId
  );

  return (
    <div className="max-w-6xl mx-auto p-6 mt-10 space-y-8">

      {/* ===== Back Button ===== */}
      <button
        onClick={() => navigate("/appoinmentsList")}
        className="flex items-center gap-2 text-blue-600 font-semibold
          hover:text-blue-800 transition-colors"
      >
        ← Back to Appointments
      </button>

      <h1 className="text-3xl font-bold text-gray-800">
        Appointment Details
      </h1>

      {/* ===== Appointment Info ===== */}
      <div className="bg-white rounded-2xl shadow p-6 grid grid-cols-1 md:grid-cols-3 gap-6
        transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
      >
        <InfoBlock label="Date" value={appointment.date} />
        <InfoBlock label="Time" value={appointment.time} />
        <div>
          <p className="text-gray-500 text-sm">Status</p>
          <StatusBadge status={appointment.status} />
        </div>
      </div>

      {/* ===== Patient Info ===== */}
      {patient && (
        <div className="bg-white rounded-2xl shadow p-6
          transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
        >
          <h2 className="text-xl font-semibold mb-6 border-b pb-2">
            Patient Details
          </h2>

          <div className="flex flex-col md:flex-row gap-6">
            <img
              src={patient.photo}
              alt={patient.fullName}
              className="w-28 h-28 rounded-full object-cover border"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              <Detail label="Full Name" value={patient.fullName} />
              <Detail label="Email" value={patient.email} />
              <Detail label="Contact" value={patient.contact} />
              <Detail label="Age" value={patient.age} />
              <Detail label="Gender" value={patient.gender} />
              <Detail label="Blood Group" value={patient.bloodGroup} />
              <Detail label="Address" value={patient.address} />
            </div>
          </div>
        </div>
      )}

      {/* ===== Doctor Info ===== */}
      {doctor && (
        <div className="bg-white rounded-2xl shadow p-6
          transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
        >
          <h2 className="text-xl font-semibold mb-6 border-b pb-2">
            Doctor Details
          </h2>

          <div className="flex flex-col md:flex-row gap-6">
            <img
              src={doctor.profilePic}
              alt={`${doctor.firstName} ${doctor.lastName}`}
              className="w-28 h-28 rounded-full object-cover border"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              <Detail
                label="Name"
                value={`Dr. ${doctor.firstName} ${doctor.lastName}`}
              />
              <Detail label="Specialization" value={doctor.specialization} />
              <Detail
                label="Experience"
                value={`${doctor.experience} years`}
              />
              <Detail label="Qualification" value={doctor.qualification} />
              <Detail label="Contact" value={doctor.contact} />
              <Detail label="Clinic" value={doctor.clinicName} />
              <Detail
                label="Available Days"
                value={doctor.availableDays?.join(", ")}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ===== Reusable Components ===== */

function InfoBlock({ label, value }) {
  return (
    <div>
      <p className="text-gray-500 text-sm">{label}</p>
      <p className="font-semibold text-gray-800">{value}</p>
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div className="p-3 rounded-lg transition-colors duration-200 hover:bg-gray-50">
      <p className="text-gray-500 text-sm">{label}</p>
      <p className="font-semibold text-gray-800">
        {value || "N/A"}
      </p>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Pending: "bg-yellow-100 text-yellow-800",
    Booked: "bg-blue-100 text-blue-800",
    Completed: "bg-green-100 text-green-800",
  };

  return (
    <span
      className={`inline-flex px-4 py-1 rounded-full text-sm font-semibold
        ${styles[status] || "bg-gray-100 text-gray-700"}`}
    >
      {status}
    </span>
  );
}

export default AppoinmentsDetails;
