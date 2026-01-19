import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaUserAlt, FaLock } from 'react-icons/fa';
import users from '../../assets/data/loginAccess';
import { useNavigate } from 'react-router-dom';
import sampleDoctors from '../../assets/data/doctorsData';
const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault();

    // Find user by email and password
    const user = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (user) {
      
      setError('');
      // Login success
      alert(`Login Successful!\nWelcome ${user.fullName || user.name} (${user.role})`);
      localStorage.setItem('loginUser' , JSON.stringify(user))
      navigate('/')
      // TODO: Redirect based on role
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gray-100 px-2">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc8T50nsf_kDPb0QigOkgjRRu1Gr5I5luQwQ&s"
          alt="Hospital background"
          className="w-full h-full object-cover brightness-75"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative bg-white bg-opacity-80 backdrop-blur-sm rounded-2xl shadow-xl p-10 w-full max-w-sm z-10 border border-gray-200"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Hospital Login</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <FaUserAlt className="absolute left-3 top-3 text-gray-400" />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white bg-opacity-90"
              required
            />
          </div>

          <div className="relative">
            <FaLock className="absolute left-3 top-3 text-gray-400" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white bg-opacity-90"
              required
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-300"
          >
            Login
          </button>
        </form>
        <p className="text-sm text-gray-600 text-center mt-4">
          Don't have an account? <a href="#" className="text-indigo-600 font-medium hover:underline">Sign Up</a>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
