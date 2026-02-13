import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        return alert(data.message || "Login failed");
      }

      // save auth
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      alert("Login successful");

      // ROLE BASED REDIRECT
      if (data.user.role === "superadmin") navigate("/admin");
      else if (data.user.role === "user") navigate("/dashboard");
      else navigate("/employee");

    } catch (err) {
      console.log(err);
      alert("Server error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">

      <form
        onSubmit={submit}
        className="bg-slate-900 p-8 rounded-xl w-[400px] space-y-5"
      >
        <h2 className="text-3xl font-bold text-yellow-400 text-center">
          Login
        </h2>

        {/* EMAIL */}
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
          className="w-full p-3 rounded bg-slate-800 focus:outline-none"
        />

        {/* PASSWORD */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
          className="w-full p-3 rounded bg-slate-800 focus:outline-none"
        />

        {/* BUTTON */}
        <button className="bg-yellow-500 text-black w-full py-3 rounded font-semibold hover:bg-yellow-400 transition">
          Login
        </button>

        <p className="text-center text-gray-400">
          Don’t have an account?{" "}
          <Link to="/register" className="text-yellow-400 hover:underline">
            Register
          </Link>
        </p>

      </form>
    </div>
  );
}
