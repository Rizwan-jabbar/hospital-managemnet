import Header from "./components/header/header"
import Login from "./components/login/login"

import {Routes , Route} from 'react-router-dom'
import Home from "./pages/home/home"
import AddDoctor from "./components/superAdmin/addDoctor/addDoctor"
import DoctorList from "./components/superAdmin/doctorList/doctorList"
import DoctorDetails from "./components/superAdmin/doctorDetails/doctorDetails"
import ComplaintsList from "./components/complaints/complaintsList/complaintsList"
import AddComplain from "./components/complaints/addComplain/addComplain"
import PendingComplaints from "./components/complaints/pendingComplaints/pendingComplaints"
import SolvedComplaints from "./components/complaints/solvedComplaints/solvedComplaints"
import PatientList from "./components/patients/patientList/patientList"
import PatientDetails from "./components/patients/patientDetails/patientDetails"
import AddPatient from "./components/patients/addPatient/addPatient"
import ProtectedRoutes from "./protectedRoutes/protectedRoutes"
import AppointmentsList from "./components/appoinments/appoinmentsList/appoinmentsList"
import AppoinmentsDetails from "./components/appoinments/appoinmnetsDetails/appoinmentsDetails"
import MyAppointments from "./components/appoinments/myAppointments/myAppointments"
import AppointmentResults from "./components/appoinments/appointmentResults/appointmentResults"
import BookAppointment from "./components/appoinments/bookAppointment/bookAppointment"
import AssistantsList from "./components/assistants/assistantsList/assistantsList"
import UserProfile from "./components/user/userProfile/userProfile"
import DoctorProfile from "./components/doctorProfile/doctorProfile"

function APPRoutes () {
    return (
        <>

        <Routes>
            <Route element = {<ProtectedRoutes/>}>
            <Route path="/"  element = {<Home/>}>
            <Route path="/addDoctor" element = {<AddDoctor/>} />
            <Route path="/doctorsList" element = {<DoctorList/>} />
            <Route path="/doctorsList/:id" element={<DoctorDetails />} />
                {/* here gors assistants routes*/}
                <Route path = '/assistantsList' element = {<AssistantsList/>}/>
                <Route path = '/complaintsList' element = {<ComplaintsList/>} />
                <Route path = '/pendingComplaints' element = {<PendingComplaints/>} />
                <Route path = '/solvedComplaints' element = {<SolvedComplaints/>} />
                <Route path = '/addComplain' element = {<AddComplain/>} />
                <Route path="/patientList" element = {<PatientList/>} />
                <Route path="/patientList/:id" element = {<PatientDetails/>} />
                <Route path="/addPatient" element = {<AddPatient/>} />
                <Route path="/appoinmentsList" element = {<AppointmentsList/>} />
                <Route path="/appoinmentsList/:id" element = {<AppoinmentsDetails/>} />
                <Route path="/myAppointments" element={<MyAppointments/>} />
                <Route path="/appointmentResults/:id" element={<AppointmentResults/>} />
                <Route path="/bookAppointment" element={<BookAppointment/>} />

                <Route path="/myAppointments" element = {<MyAppointments/>}/>
                <Route path = '/userProfile' element = {<UserProfile/>}/>


                <Route path="/doctorProfile" element = {<DoctorProfile/>}/>
            </Route>
            </Route>

            <Route path="/login" element = {<Login/>} />
        </Routes>
        

        
        </>
    )
}
export default APPRoutes