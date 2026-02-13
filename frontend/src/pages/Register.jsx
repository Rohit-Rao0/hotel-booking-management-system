import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      // check if server responded JSON
      let data;
      try {
        data = await res.json();
      } catch {
        alert("Server error. Check backend running.");
        return;
      }

      if (!res.ok) {
        alert(data.message || "Registration failed");
        return;
      }

      alert("Registration successful");
      navigate("/login");

    } catch (err) {
      console.log(err);
      alert("Cannot connect to server");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
      <form
        onSubmit={submit}
        className="bg-slate-900 p-8 rounded-xl  space-y-5"
      >
        <h2 className="text-3xl font-bold text-yellow-400 text-center">
          Create Account
        </h2>

        {/* NAME */}
        <input
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
          required
          className="w-full p-3 rounded bg-slate-800 focus:outline-none"
        />

        {/* EMAIL */}
        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
          required
          className="w-full p-3 rounded bg-slate-800 focus:outline-none"
        />

        {/* PASSWORD */}
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          required
          className="w-full p-3 rounded bg-slate-800 focus:outline-none"
        />

        {/* ROLE SELECT */}
        <select
          name="role"
          onChange={handleChange}
          className="w-full p-3 rounded bg-slate-800"
        >
          <option value="user">Customer</option>
          <option value="manager">Manager</option>
          <option value="receptionist">Receptionist</option>
          <option value="waiter">Waiter</option>
          <option value="cook">Cook</option>
          <option value="superadmin">Super Admin</option>
        </select>

        {/* BUTTON */}
        <button className="bg-yellow-500 text-black w-full py-3 rounded font-semibold hover:bg-yellow-400 transition">
          Register
        </button>

        <p className="text-center text-gray-400">
          Already have an account?{" "}
          <Link to="/login" className="text-yellow-400 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
