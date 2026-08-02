import React, { useState } from 'react'
import HeroSection from '../components/HeroSection';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../services/api';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const Register = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const {data} = await api.post("/auth/register", formData);

      localStorage.setItem("token", data.token);

      toast.success("Registration Successfull");

      navigate("/");
    } catch (error){
      toast.error(error.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-purple-900 flex items-center justify-center">
      <div className="w-[95%] max-w-7xl h-[88vh] rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl overflow-hidden">
        <div className="grid lg:grid-cols-2 h-full">
        <HeroSection />

        <div className="flex items-center justify-center h-full ">

          <form onSubmit={handleRegister} className="w-full max-w-md bg-slate-900/80 rounded-3xl border border-white/10 backdrop-blur-xl p-2">
            <h1 className="flex justify-center items-center gap-2 text-2xl font-bold text-white mb-1">Heyy....Let's Learn together.</h1>

            <p className="text-center text-gray-400 mb-5">Register to start your learning journey</p>

            <label className="block text-gray-300 mb-2">Name</label>
            <input type="text" name="name" onChange={handleChange} 
            className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-white outline-none focus:border-cyan-400 mb-5" />

            <label className="block text-gray-300 mb-2">Email Adress</label>
            <input type="email" name="email" onChange={handleChange} 
            className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-white outline-none focus:border-cyan-400 mb-5"/>

              <label className="block text-gray-300 mb-2">
                Password
              </label>

            <div className="relative">

              <input type={showPassword ? "text" : "password"} name='password' placeholder='Enter yor password' onChange={handleChange} className="w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-white outline-none focus:border-cyan-400" />

              <button type='button' onClick={()=> setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

                          <button
                type="submit"
                className="w-full mt-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white font-semibold hover:scale-105 transition"
              >
                {loading ? "Registering..." : "Register"}
              </button>


            

            
              <p className="text-center text-gray-400 mt-5 text-sm">Already have an account? <Link to="/" className="ml-2 text-cyan-400 font-semibold">Login</Link></p>
            
          </form>
        </div>
        </div>
      </div>
    
    </div>
  )
}

export default Register
