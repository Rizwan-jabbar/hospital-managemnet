const users = [
  {
    id: 1,
    username: "superadmin",
    password: "super123",
    role: "super-admin",
    fullName: "Super Admin",
    email: "superadmin@gmail.com",
  },
  {
    id: 2,
    username: "doctor",
    password: "doctor123",
    role: "doctor",
    doctorId: 1,
    fullName: "Dr. Ayesha Khan",
    email: "doctor@gmail.com",
    specialty: "Cardiology",
    phone: "+92 300 1112223",
  },
  {
    id: 3,
    username: "assistant1",
    password: "assist123",
    role: "assistant",
    doctorId: 1,
    fullName: "Sara Malik",
    email: "assistant1@gmail.com",
    phone: "+92 300 3334445",
  },

  {
    id: 6,
    role: "user",
    patientId: "P-1001",
    fullName: "Aliya Khan",
    email: "user1@gmail.com",
    password: "User12345"
  },
];

export default users;
