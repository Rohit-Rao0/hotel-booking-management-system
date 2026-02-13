import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Header() {

  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    setUser(storedUser ? JSON.parse(storedUser) : null);
  }, [location]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const isEmployee =
    user &&
    ["manager", "receptionist", "waiter", "cook"].includes(user.role);

  return (
    <header className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

        <h1 className="text-2xl font-bold text-yellow-400">HotelLux</h1>

        <nav className="flex items-center gap-8 font-medium">

          {/* ---------------- NOT LOGGED IN ---------------- */}
          {!user && (
            <>
              <NavLink to="/" className="hover:text-yellow-400">Home</NavLink>
              <NavLink to="/about" className="hover:text-yellow-400">About</NavLink>
              <NavLink to="/services" className="hover:text-yellow-400">Services</NavLink>
              <NavLink to="/blogs" className="hover:text-yellow-400">Blogs</NavLink>
              <NavLink to="/hotels" className="hover:text-yellow-400">Hotels</NavLink>
              <NavLink to="/contact" className="hover:text-yellow-400">Contact</NavLink>

              <Link to="/login" className="bg-yellow-500 text-black px-5 py-2 rounded-lg">
                Login
              </Link>

              <Link to="/register" className="border border-yellow-500 px-5 py-2 rounded-lg">
                Register
              </Link>
            </>
          )}

          {/* ---------------- EMPLOYEE ---------------- */}
          {isEmployee && (
            <>
              <NavLink to="/" className="hover:text-yellow-400">Home</NavLink>
              <NavLink to="/employee" className="hover:text-yellow-400">Dashboard</NavLink>

              <button onClick={logout} className="bg-red-500 px-5 py-2 rounded-lg">
                Logout
              </button>
            </>
          )}

          {/* ---------------- NORMAL USER ---------------- */}
          {user && user.role === "user" && (
            <>
              <NavLink to="/" className="hover:text-yellow-400">Home</NavLink>
              <NavLink to="/hotels" className="hover:text-yellow-400">Hotels</NavLink>
              <NavLink to="/blogs" className="hover:text-yellow-400">Blogs</NavLink>
              <NavLink to="/dashboard" className="hover:text-yellow-400">Dashboard</NavLink>

              <button onClick={logout} className="bg-red-500 px-5 py-2 rounded-lg">
                Logout
              </button>
            </>
          )}

          {/* ---------------- ADMIN ---------------- */}
          {user && user.role === "superadmin" && (
            <>
              <NavLink to="/" className="hover:text-yellow-400">Home</NavLink>
              <NavLink to="/admin" className="hover:text-yellow-400">Admin</NavLink>

              <button onClick={logout} className="bg-red-500 px-5 py-2 rounded-lg">
                Logout
              </button>
            </>
          )}

        </nav>
      </div>
    </header>
  );
}
