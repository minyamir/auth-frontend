// src/pages/Home.jsx
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex flex-col items-center justify-center px-4 text-white">

      {/* Floating shapes in background */}
      <motion.div 
        className="absolute top-10 left-[-50px] w-72 h-72 bg-purple-400 rounded-full opacity-30 blur-3xl animate-blob"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div 
        className="absolute bottom-20 right-[-60px] w-96 h-96 bg-pink-400 rounded-full opacity-20 blur-3xl animate-blob"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      {/* Content card */}
      <motion.div
        className="relative z-10 w-full max-w-2xl bg-white/20 backdrop-blur-md rounded-3xl p-10 flex flex-col items-center shadow-xl border border-white/30"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
      >
        <motion.h1
          className="text-5xl font-extrabold text-center mb-6 drop-shadow-lg"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Welcome to MINYAMIR Auth
        </motion.h1>

        <motion.p
          className="text-center text-lg text-white/90 mb-8 drop-shadow-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          Full-featured authentication platform. Login, register, reset password, and access your dashboard securely.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 w-full justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <Link
            to="/login"
            className="px-8 py-3 bg-blue-500 rounded-xl font-bold shadow-lg hover:scale-105 hover:bg-blue-600 transition transform text-white text-center w-full sm:w-auto"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-8 py-3 bg-purple-500 rounded-xl font-bold shadow-lg hover:scale-105 hover:bg-purple-600 transition transform text-white text-center w-full sm:w-auto"
          >
            Register
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
