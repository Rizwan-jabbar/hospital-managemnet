function UserMedicalHistory({ appointments }) {
    return (
        <>
            <h3>Medical History</h3>

            {appointments && appointments.length > 0 ? (
                appointments.map((appointment, index) => (
                    <div key={index} style={{ marginBottom: "10px" }}>
                        <p><strong>Date:</strong> {appointment.date}</p>
                        <p><strong>Doctor:</strong> {appointment.doctorName}</p>
                        <p><strong>Diagnosis:</strong> {appointment.medicalHistory?.diagnosis}</p>
                        <p><strong>Prescription:</strong> {appointment.medicalHistory?.prescription}</p>
                        <p><strong>Notes:</strong> {appointment.medicalHistory?.notes}</p>
                        <hr />
                    </div>
                ))
            ) : (
                <p>No medical history found</p>
            )}
        </>
    );
}

export default UserMedicalHistory;
