import React, { useState, useEffect, useRef } from 'react';
import { FaUser, FaUsers, FaUserTie, FaRegMoon, FaBell, FaBars, FaCalendarAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { Link, NavLink } from 'react-router-dom';
import loginUser from '../../assets/data/loginUser';

const Header = () => {
  const role = loginUser?.role || "user";
  const isSuperAdmin = role === "super-admin";
  const isDoctor = role === "doctor";
  const isAssistant = role === "assistant";
  const isUser = role === "user";
  const [isAdminDropdown, setAdminDropdown] = useState(false);
  const [isAssistantDropdown, setAssistantDropdown] = useState(false);
  const [isUserDropdown, setUserDropdown] = useState(false);
  const [isProfileDropdown, setProfileDropdown] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isComplaintsDropdown, setComplaintsDropdown] = useState(false);
  const [isAppointmentsDropdown, setAppointmentsDropdown] = useState(false);

  const complaintsRef = useRef(null);
  const adminRef = useRef(null);
  const assistantRef = useRef(null);
  const userRef = useRef(null);
  const profileRef = useRef(null);
  const appointmentsRef = useRef(null);

  const closeTimeout = useRef({});

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (adminRef.current && !adminRef.current.contains(event.target)) setAdminDropdown(false);
      if (assistantRef.current && !assistantRef.current.contains(event.target)) setAssistantDropdown(false);
      if (userRef.current && !userRef.current.contains(event.target)) setUserDropdown(false);
      if (profileRef.current && !profileRef.current.contains(event.target)) setProfileDropdown(false);
      if (complaintsRef.current && !complaintsRef.current.contains(event.target)) setComplaintsDropdown(false);
      if (appointmentsRef.current && !appointmentsRef.current.contains(event.target)) setAppointmentsDropdown(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMouseEnter = (type) => {
    clearTimeout(closeTimeout.current[type]);
    switch (type) {
      case 'admin': setAdminDropdown(true); break;
      case 'assistant': setAssistantDropdown(true); break;
      case 'user': setUserDropdown(true); break;
      case 'profile': setProfileDropdown(true); break;
      case 'complaints': setComplaintsDropdown(true); break;
      case 'appointments': setAppointmentsDropdown(true); break;
      default: break;
    }
  };

  const handleMouseLeave = (type) => {
    closeTimeout.current[type] = setTimeout(() => {
      switch (type) {
        case 'admin': setAdminDropdown(false); break;
        case 'assistant': setAssistantDropdown(false); break;
        case 'user': setUserDropdown(false); break;
        case 'profile': setProfileDropdown(false); break;
        case 'complaints': setComplaintsDropdown(false); break;
        case 'appointments': setAppointmentsDropdown(false); break;
        default: break;
      }
    }, 150);
  };

  return (
    <header className="bg-white text-gray-800 shadow-md fixed w-full z-50">
      <div className="flex items-center justify-between p-4">
        {/* Logo / Mobile Menu */}
        <div className="flex items-center space-x-4">
          <button onClick={() => setMobileMenuOpen(!isMobileMenuOpen)} className="text-2xl md:hidden">
            <FaBars />
          </button>
          <NavLink to='/' className="font-bold text-xl">Hospital Management</NavLink>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center space-x-6">
          {/* Admins Dropdown */}
          {(isSuperAdmin || isUser) && (
            <div
              ref={adminRef}
              className="relative"
              onMouseEnter={() => handleMouseEnter('admin')}
              onMouseLeave={() => handleMouseLeave('admin')}
            >
              <button className="flex items-center space-x-1 hover:text-indigo-600">
                <FaUserTie /> <span>Doctors</span>
              </button>
              {isAdminDropdown && (
                <div className="absolute mt-2 left-0 bg-white text-gray-800 shadow-lg rounded-md w-48 py-2 z-50">
                  <NavLink to='/doctorsList' className="block px-4 py-2 hover:bg-indigo-100">
                    {isSuperAdmin ? 'doctors' : 'find a doctor'}
                  </NavLink>
                  {isSuperAdmin && (
                    <div className="">
                      <NavLink to='/addDoctor' className="block px-4 py-2 hover:bg-indigo-100">Add Doctor</NavLink>
                      <a href="#" className="block px-4 py-2 hover:bg-indigo-100">New Admins</a>
                      <a href="#" className="block px-4 py-2 hover:bg-indigo-100">Pending Admins</a>
                    </div>
                  )
                  }
                </div>
              )}
            </div>
          )}


          {/* here my appoinents for users only */}

          {/* Here My Appointments for users only */}
          {isUser && (
            <div
              ref={appointmentsRef}
              className="relative"
              onMouseEnter={() => handleMouseEnter('appointments')}
              onMouseLeave={() => handleMouseLeave('appointments')}
            >
              <button className="flex items-center space-x-1 hover:text-indigo-600">
                <FaCalendarAlt /> <span>Appointments</span>
              </button>
              {isAppointmentsDropdown && (
                <div className="absolute mt-2 left-0 bg-white text-gray-800 shadow-lg rounded-md w-52 py-2 z-50">
                  <Link
                    to="/myAppointments"
                    className="block px-4 py-2 hover:bg-indigo-100"
                  >
                    My Appointments
                  </Link>
                  <Link
                    to="/bookAppointment"
                    className="block px-4 py-2 hover:bg-indigo-100"
                  >
                    Book Appointment
                  </Link>
                </div>
              )}
            </div>
          )}


          {/* Assistants Dropdown */}
          {
            isDoctor && (

              <div
                ref={assistantRef}
                className="relative"
                onMouseEnter={() => handleMouseEnter('assistant')}
                onMouseLeave={() => handleMouseLeave('assistant')}
              >
                <button className="flex items-center space-x-1 hover:text-indigo-600">
                  <FaUsers /> <span>Assistants</span>
                </button>
                {isAssistantDropdown && (
                  <div className="absolute mt-2 left-0 bg-white text-gray-800 shadow-lg rounded-md w-48 py-2 z-50">
                    <Link to='/assistantsList' className="block px-4 py-2 hover:bg-indigo-100">
                      My Assistant
                    </Link>
                  </div>
                )}
              </div>

            )
          }


          {/* patients Dropdown */}
          {
            (isDoctor || isAssistant) && (

              <div
                ref={userRef}
                className="relative"
                onMouseEnter={() => handleMouseEnter('user')}
                onMouseLeave={() => handleMouseLeave('user')}
              >
                <button className="flex items-center space-x-1 hover:text-indigo-600">
                  <FaUser /> <span>Patients</span>
                </button>
                {isUserDropdown && (
                  <div className="absolute mt-2 left-0 bg-white text-gray-800 shadow-lg rounded-md w-48 py-2 z-50">
                    <Link to='/patientList' className="block px-4 py-2 hover:bg-indigo-100">Patients List</Link>
                    <Link to='/addPatient' className="block px-4 py-2 hover:bg-indigo-100">Add Patient</Link>
                  </div>
                )}
              </div>

            )
          }


          {/* Complaints Dropdown */}
          {
            isUser && (
              <div
                ref={complaintsRef}
                className="relative"
                onMouseEnter={() => handleMouseEnter("complaints")}
                onMouseLeave={() => handleMouseLeave("complaints")}
              >
                <button className="hover:text-indigo-600 flex items-center space-x-1">
                  <FaBell /> <span>Complaints</span>
                </button>
                {isComplaintsDropdown && (
                  <div className="absolute mt-2 left-0 bg-white text-gray-800 shadow-lg rounded-md w-52 py-2 z-50">
                    <Link to="/complaintsList" className="block px-4 py-2 hover:bg-indigo-100">{isSuperAdmin ? 'All complaints' : 'My complaints'}</Link>
                    {
                      isUser && (
                        <Link to="/addComplain" className="block px-4 py-2 hover:bg-indigo-100">Add Complaint</Link>
                      )
                    }
                    {
                      isSuperAdmin && (
                        <>
                          <Link to="/pendingComplaints" className="block px-4 py-2 hover:bg-indigo-100">Pending Complaints</Link>
                          <Link to="/solvedComplaints" className="block px-4 py-2 hover:bg-indigo-100">Solved Complaints</Link>
                        </>
                      )
                    }
                    <Link to="/complaints/reports" className="block px-4 py-2 hover:bg-indigo-100">Reports</Link>
                  </div>
                )}
              </div>
            )
          }

          {/* Appointments Dropdown */}

          {
            (isDoctor || isAssistant) && (

              <div
                ref={appointmentsRef}
                className="relative"
                onMouseEnter={() => handleMouseEnter('appointments')}
                onMouseLeave={() => handleMouseLeave('appointments')}
              >
                <button className="hover:text-indigo-600 flex items-center space-x-1">
                  <FaCalendarAlt /> <span>Appointments</span>
                </button>
                {isAppointmentsDropdown && (
                  <div className="absolute mt-2 left-0 bg-white text-gray-800 shadow-lg rounded-md w-52 py-2 z-50">
                    <Link to="/appoinmentsList" className="block px-4 py-2 hover:bg-indigo-100">All Appointments</Link>
                    <Link to="/bookAppointment" className="block px-4 py-2 hover:bg-indigo-100">Book Appointment</Link>
                  </div>
                )}
              </div>

            )
          }


          {/* Light/Dark Mode */}
          <FaRegMoon className="ml-4" />

          {/* Profile Dropdown */}
          <div
            ref={profileRef}
            className="relative"
            onMouseEnter={() => handleMouseEnter('profile')}
            onMouseLeave={() => handleMouseLeave('profile')}
          >
            <button className="ml-4 flex items-center space-x-1 hover:text-indigo-600">
              <FaUser /> <span>Profile</span>
            </button>
            {isProfileDropdown && (
              <div className="absolute mt-2 right-0 bg-white text-gray-800 shadow-lg rounded-md w-48 py-2 z-50">

                {isUser ? (
                  <Link to='/userProfile' className="block px-4 py-2 hover:bg-indigo-100">My Details</Link>
                ) : (
                  <Link to='/doctorProfile' className="block px-4 py-2 hover:bg-indigo-100">My Details</Link>
                )}


                <a href="#" className="block px-4 py-2 hover:bg-indigo-100">Logout</a>
              </div>
            )}
          </div>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.nav
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 120 }}
            className="fixed top-0 overflow-y-auto left-0 w-64 h-full bg-gray-100 shadow-lg p-6 flex flex-col space-y-4 z-50 md:hidden"
          >
            <button onClick={() => setMobileMenuOpen(false)} className="mb-4 text-xl">Close</button>

            {/* Appointments Links */}
            <div>
              <p className="font-bold mb-2">Appointments</p>
              {isUser ? (
                <>
                  <Link to="/myAppointments" className="block px-2 py-1 hover:bg-indigo-100 rounded">My Appointments</Link>
                  <Link to="/bookAppointment" className="block px-2 py-1 hover:bg-indigo-100 rounded">Book Appointment</Link>
                </>
              ) : (
                <>
                  <Link to="/appoinmentsList" className="block px-2 py-1 hover:bg-indigo-100 rounded">All Appointments</Link>
                  <Link to="/bookAppointment" className="block px-2 py-1 hover:bg-indigo-100 rounded">Book Appointment</Link>
                </>
              )}
            </div>

            {(isDoctor || isAssistant) && (
              <div>
                <p className="font-bold mb-2">Patients</p>
                <Link to="/patientList" className="block px-2 py-1 hover:bg-indigo-100 rounded">Patients List</Link>
                <Link to="/addPatient" className="block px-2 py-1 hover:bg-indigo-100 rounded">Add Patient</Link>
              </div>
            )}
          </motion.nav>
        )}
      </div>
    </header>
  );
};

export default Header;
