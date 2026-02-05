import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowRightIcon, SparklesIcon } from "lucide-react";
import api from "../lib/axios";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.post("/auth/login", { email, password });
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-base-100 via-base-200 to-base-300 px-4">
      <div className="w-full max-w-md bg-base-100 rounded-2xl shadow-2xl p-8 border border-base-300">
        {/* LOGO */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="size-10 rounded-xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center">
            <SparklesIcon className="size-6 text-white" />
          </div>
          <h1 className="text-2xl font-black bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            InterviewX
          </h1>
        </div>

        <h2 className="text-xl font-semibold text-center mb-2">
          Welcome back 👋
        </h2>
        <p className="text-center text-base-content/60 mb-6">
          Login to continue your journey
        </p>

        {error && (
          <div className="alert alert-error mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="input input-bordered w-full"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="input input-bordered w-full"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-full flex items-center gap-2"
          >
            {loading ? "Logging in..." : "Login"}
            {!loading && <ArrowRightIcon className="size-4" />}
          </button>
        </form>

        <p className="text-center text-sm mt-6 text-base-content/70">
          Don’t have an account?{" "}
          <Link to="/register" className="link link-primary font-medium">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
