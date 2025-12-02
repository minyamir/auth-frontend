import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getProfile } from "../services/api";
import toast from "react-hot-toast";

export default function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    getProfile()
      .then((res) => setUser(res.data))
      .catch(() => toast.error("Not authorized"));
  }, []);

  if (!user)
    return (
      <p className="text-center mt-20 text-gray-600 text-lg animate-pulse">
        Loading...
      </p>
    );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md p-8 bg-white rounded-2xl shadow-2xl relative overflow-hidden"
      >
        <h2 className="text-3xl font-extrabold text-gray-800 text-center mb-6">
          Your Profile
        </h2>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-4 text-gray-700"
        >
          <p className="text-lg">
            <span className="font-semibold">Name:</span> {user.name}
          </p>
          <p className="text-lg">
            <span className="font-semibold">Email:</span> {user.email}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 text-center"
        >
          <button
            onClick={() => {
              localStorage.removeItem("token");
              window.location.href = "/login";
            }}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-bold rounded-lg shadow-lg hover:scale-105 transition-transform"
          >
            Logout
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
