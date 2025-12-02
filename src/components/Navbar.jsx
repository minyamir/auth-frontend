import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import logo from "../assets/logo.png";

export default function Navbar() {
  const navigate = useNavigate();
  const [userLoggedIn, setUserLoggedIn] = useState(false);

  // Check if token exists
  useEffect(() => {
    const token = localStorage.getItem("token");
    setUserLoggedIn(!!token);
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    setUserLoggedIn(false);
    navigate("/login");
  };

  return (
    <motion.nav
      className="fixed w-full top-0 left-0 bg-white/50 backdrop-blur-md shadow-md px-6 py-4 flex justify-between items-center z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, type: "spring", stiffness: 80 }}
    >
      <div className="flex items-center gap-2">
        <img src={logo} alt="logo" className="w-8 h-8" />
        <h1 className="font-bold text-lg text-gray-800">MINI Auth</h1>
      </div>

      <div className="flex gap-4">
        {userLoggedIn ? (
          <>
            <Link
              to="/dashboard"
              className="font-semibold text-gray-800 hover:text-indigo-600 transition"
            >
              Dashboard
            </Link>
            
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="font-semibold text-gray-800 hover:text-indigo-600 transition"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="font-semibold text-gray-800 hover:text-indigo-600 transition"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </motion.nav>
  );
}
