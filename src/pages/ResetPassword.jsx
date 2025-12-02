import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Input from "../components/Input";
import Button from "../components/Button";
import { resetPasswordAPI } from "../services/api";
import toast from "react-hot-toast";

export default function ResetPassword() {
  const { token } = useParams(); // get token from URL
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    const passwordStrength = checkPasswordStrength(password);
    if (passwordStrength < 3) {
      toast.error(
        "Password too weak! Must include uppercase, number, special char & 8+ chars"
      );
      return;
    }

    setLoading(true);
    try {
      await resetPasswordAPI(token, password);
      toast.success("Password updated successfully!");
      setPassword("");
      navigate("/login"); // redirect to login after success
    } catch (err) {
      toast.error(err.response?.data?.message || "Error resetting password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-4">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, type: "spring", stiffness: 80 }}
        className="w-full max-w-md p-10 bg-white/20 backdrop-blur-md rounded-3xl shadow-xl border border-white/30 text-white"
      >
        <h2 className="text-3xl font-extrabold text-center mb-6 text-white drop-shadow-lg">
          Reset Password
        </h2>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          <div className="relative w-full">
            <input
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder=" "
              className="w-full px-4 pt-6 pb-2 rounded-lg bg-white/80 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 placeholder-transparent text-gray-900"
            />
            <label className="absolute left-4 top-2 text-white/80 text-sm transition-all duration-300 pointer-events-none">
              New Password
            </label>
          </div>
        </motion.div>

        <motion.button
          onClick={submit}
          disabled={loading}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full mt-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-xl shadow-lg hover:shadow-2xl flex items-center justify-center gap-2 disabled:opacity-60"
        >
          {loading ? (
            <svg
              className="animate-spin h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
          ) : null}
          {loading ? "Updating..." : "Update Password"}
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-4 text-center text-white/80"
        >
          Remember your password?{" "}
          <Link to="/login" className="font-semibold hover:underline text-white">
            Login
          </Link>
        </motion.p>
      </motion.div>
    </div>
  );
}

// Password strength checker
function checkPasswordStrength(password) {
  let strength = 0;
  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;
  return strength;
}
