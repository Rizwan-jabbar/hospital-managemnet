import { useParams, useNavigate } from "react-router-dom";
import { getAppointments, getDoctors, getPatients, updateAppointment } from "../../../services/dataStore";
import loginUser from "../../../assets/data/loginUser";

function AppoinmentsDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const appointment = getAppointments().find(
    (app) => app.id === Number(id)
  );

  if (!appointment) {
    return <p className="p-6 text-red-500">Appointment not found</p>;
  }

  const doctor = getDoctors().find(
    (doc) => doc.id === appointment.doctorId
  );

  const patient = getPatients().find(
    (p) => p.patientId === appointment.patientId
  );

  const role = loginUser?.role || "user";
  const canPay = role === "user" && appointment.paymentStatus !== "Paid";

  const handlePay = () => {
    if (!appointment) return;
    updateAppointment(appointment.id, { paymentStatus: "Paid" });
    window.location.reload();
  };

  const handlePrint = () => {
    const el = document.querySelector('.printable-area');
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
    doc.write('<!doctype html><html><head><title>Appointment Details</title>');
    doc.write('<style>body{font-family: Arial, Helvetica, sans-serif; margin:20px; color:#111;} img{max-width:100%;height:auto;} .rounded-2xl{border-radius:1rem;} .shadow{box-shadow:0 1px 3px rgba(0,0,0,0.1);} </style>');
    doc.write('</head><body>');

    const clone = el.cloneNode(true);
    clone.querySelectorAll('button, a, .no-print').forEach(n => n.remove());
    doc.body.appendChild(clone);
    doc.write('</body></html>');
    doc.close();

    const doPrint = () => {
      try { iframe.contentWindow.focus(); iframe.contentWindow.print(); } catch (e) { window.print(); }
      setTimeout(() => { document.body.removeChild(iframe); }, 500);
    };

    setTimeout(doPrint, 300);
  };

  return (
    <section className="page-section max-w-6xl mx-auto space-y-8 printable-area">

      {/* ===== Top Actions: Back, Title, Print ===== */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <span className="gradient-chip">Appointment Details</span>
          <button
            onClick={() => navigate("/appoinmentsList")}
            className="flex items-center gap-2 text-blue-600 font-semibold
              hover:text-blue-800 transition-colors mt-2"
          >
            ← Back to Appointments
          </button>

          <h1 className="section-heading text-[2.5rem] mt-3 md:mt-4">
            Session Overview
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="gradient-button"
            aria-label="Print appointment details"
          >
            Print
          </button>
        </div>
      </div>

      {/* ===== Appointment Info ===== */}
      <div className="glass-card p-6 grid grid-cols-1 md:grid-cols-4 gap-6
        transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
      >
        <InfoBlock label="Date" value={appointment.date} />
        <InfoBlock label="Time" value={appointment.time} />
        <div>
          <p className="text-gray-500 text-sm">Status</p>
          <StatusBadge status={appointment.status} />
        </div>
        <div>
          <p className="text-gray-500 text-sm">Payment</p>
          <p className="font-semibold text-gray-800">{appointment.paymentStatus || "Unpaid"}</p>
          {canPay && (
            <button onClick={handlePay} className="mt-2 px-3 py-1 bg-indigo-600 text-white rounded-md text-sm">Pay Online</button>
          )}
        </div>
      </div>

      {/* ===== Patient Info ===== */}
      {patient && (
        <div className="glass-card p-6
          transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            no-print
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
              <Detail label="Contact" value={patient.mobile} />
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
        <div className="glass-card p-6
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
              <Detail label="Qualification" value={doctor.degrees} />
              <Detail label="Contact" value={doctor.contact} />
              <Detail label="Clinic" value={doctor.clinicName} />
              <Detail label="Working Days" value={doctor.workingDays} />
            </div>
          </div>
        </div>
      )}
    </section>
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
