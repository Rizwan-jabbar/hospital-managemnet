// Sample appointments (using patientId)
const sampleAppointments = [
  {
    id: 1,
    patientId: "P-1001",
    doctorId: 1,
    date: "2026-01-10",
    time: "10:00 AM",
    status: "Pending",
    fee: 2000,
    paymentStatus: "Unpaid",
  },
  {
    id: 2,
    patientId: "P-1002",
    doctorId: 2,
    date: "2026-01-12",
    time: "11:30 AM",
    status: "Booked",
    fee: 1500,
    paymentStatus: "Paid",
  },
  {
    id: 3,
    patientId: "P-1003",
    doctorId: 3,
    date: "2026-01-15",
    time: "02:00 PM",
    status: "Completed",
    fee: 1800,
    paymentStatus: "Paid",
  },
];

export default sampleAppointments