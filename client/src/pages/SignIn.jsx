import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { SignInUser } from "../utils/auth.utils";

const SignIn = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await SignInUser(formData);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Sign in failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black px-4">
      <div className="w-full max-w-md rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl p-8">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold text-white tracking-tight">
            Sign in
          </h1>
          <p className="text-gray-300 mt-2 text-sm">
            Use your account to continue
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-4 text-red-400 text-sm text-center">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          
          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            onInvalid={(e) =>
              e.target.setCustomValidity("Please enter a valid email address")
            }
            onInput={(e) => e.target.setCustomValidity("")}
            className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white/40"
          />

          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            minLength={7}
            autoComplete="current-password"
            value={formData.password}
            onChange={handleChange}
            onInvalid={(e) =>
              e.target.setCustomValidity(
                "Password must be at least 7 characters"
              )
            }
            onInput={(e) => e.target.setCustomValidity("")}
            className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white/40"
          />

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-white text-black font-medium hover:bg-gray-200 transition disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-gray-300">
          Don’t have an account?{" "}
          <span onClick={navigate='/signup'} className="text-white cursor-pointer hover:underline">
            Sign up
          </span>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
