import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getProfile } from "../services/api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getProfile()
      .then((res) => setUser(res.data))
      .catch(() => {
        toast.error("Not authorized. Please login.");
        navigate("/login");
      });
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    toast.success("Logged out successfully!");
    navigate("/login");
  };

  if (!user)
    return (
      <p className="text-center mt-10 text-white text-xl animate-pulse">
        Loading profile...
      </p>
    );

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, type: "spring", stiffness: 80 }}
        className="w-full max-w-lg p-10 bg-white/20 backdrop-blur-2xl rounded-3xl shadow-xl border border-white/30 text-white text-center"
      >
        <motion.h2
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, type: "spring", stiffness: 120 }}
          className="text-4xl font-extrabold mb-4 drop-shadow-lg"
        >
          Hi {user.name} 👋
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-xl mb-8"
        >
          Welcome to <span className="font-bold">MINYAMIR Auth Platform</span>!  
          <br />
          Coming soon… 🚀
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="space-y-3 text-lg"
        >
          <p>
            <b>Email:</b> {user.email}
          </p>
          <p>
            <b>User ID:</b> {user._id}
          </p>
        </motion.div>

        <motion.button
          onClick={logout}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-8 w-full py-3 bg-gradient-to-r from-red-500 to-pink-500 font-bold rounded-xl shadow-lg hover:shadow-2xl transition-all"
        >
          Logout
        </motion.button>
      </motion.div>
    </div>
  );
}
