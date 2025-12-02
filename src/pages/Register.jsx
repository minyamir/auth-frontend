import { useState } from "react";
import { motion } from "framer-motion";
import { registerUser } from "../services/api";
import toast from "react-hot-toast";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    if (!isValidEmail(form.email)) {
      toast.error("Invalid email!");
      return;
    }
    if (checkPasswordStrength(form.password) < 3) {
      toast.error(
        "Weak password! Use uppercase, number, special char & 8+ chars"
      );
      return;
    }

    setLoading(true);
    try {
      const res = await registerUser(form);
      if (res.status === 201) {
        toast.success("Registered Successfully!");
        localStorage.setItem("token", res.data.token);
      } else {
        toast.error(res.data.message || "Registration failed!");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 px-4 overflow-hidden">
      {/* Floating gradient particles */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        style={{
          background: "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: -50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 80 }}
        className="relative w-full max-w-md p-10 bg-white/20 backdrop-blur-2xl rounded-3xl shadow-xl border border-white/30"
      >
        <h2 className="text-4xl font-extrabold text-white text-center mb-10 drop-shadow-lg">
          Sign Up
        </h2>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          {["name", "email", "password"].map((field) => (
            <div key={field} className="relative w-full">
              <input
                type={field === "password" ? "password" : "text"}
                name={field}
                value={form[field]}
                onChange={handleChange}
                placeholder=" "
                className="w-full px-4 pt-6 pb-2 rounded-xl bg-white/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-400 placeholder-transparent transition"
              />
              <label className="absolute left-4 top-2 text-white/70 text-sm transition-all duration-300 pointer-events-none">
                {field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
            </div>
          ))}
        </motion.div>

        <motion.button
          onClick={submit}
          disabled={loading}
          whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255,255,255,0.5)" }}
          whileTap={{ scale: 0.95 }}
          className="w-full mt-8 py-3 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white font-bold rounded-2xl shadow-lg flex items-center justify-center gap-2 disabled:opacity-70 transition"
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
          {loading ? "Registering..." : "Register"}
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-4 text-center text-white/80"
        >
          Already have an account?{" "}
          <a href="/login" className="font-semibold hover:underline text-white">
            Login
          </a>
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

// Email validation
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
