import { Outlet, Route, useLocation } from 'react-router-dom';
import Header from '../../components/header/header';
import DoctorProfile from '../../components/doctors/doctorsProfile/doctorProfile';
import Profile from '../../components/doctors/doctorsProfile/doctorProfile';

function Home() {
  return (
    <div className="relative">
      {/* Fixed Header */}
      <Header />

      {/* Content below header */}
      <main className="pt-20"> {/* pt-20 assumes header height ~80px */}

       
      
        <Outlet />
      </main>
    </div>
  );
}

export default Home;
