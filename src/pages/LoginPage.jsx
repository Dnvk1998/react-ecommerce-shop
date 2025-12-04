import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useLocation, useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from || "/";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim()) return;

    login(username);
    navigate(from, { replace: true });
  };

  return (
    <section className="flex justify-center items-center py-16">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 w-full max-w-sm space-y-4"
      >
        <h2 className="text-xl font-semibold">Login</h2>

        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-slate-900"
        />

        <button
          type="submit"
          className="w-full py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition"
        >
          Login
        </button>
      </form>
    </section>
  );
}
