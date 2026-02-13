import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


export default function AdminDashboard() {
  const navigate = useNavigate();

  // ---------------- STATS ----------------
  const [stats, setStats] = useState({
    totalHotels: 0,
    totalUsers: 0,
    totalBookings: 0,
    booked: 0,
    cancelled: 0,
    successful: 0,
  });

  // ---------------- HOTEL CRUD ----------------
  const [hotels, setHotels] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    location: "",
    price: "",
    description: "",
    image: "",
  });

  const token = localStorage.getItem("token");

  // FETCH DASHBOARD STATS
  const fetchStats = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/dashboard", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setStats(data);
    } catch (err) {
      console.log(err);
    }
  };

  // FETCH HOTELS
  const fetchHotels = async () => {
    const res = await fetch("http://localhost:5000/api/hotels");
    const data = await res.json();
    setHotels(data);
  };

  useEffect(() => {
    fetchStats();
    fetchHotels();
  }, []);

  // ---------------- ADD / UPDATE HOTEL ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = editingId
      ? `http://localhost:5000/api/hotels/${editingId}`
      : "http://localhost:5000/api/hotels";

    const method = editingId ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(form),
    });

    setForm({ name: "", location: "", price: "", description: "", image: "" });
    setEditingId(null);

    fetchHotels();
    fetchStats(); // refresh counts
  };

  // ---------------- DELETE HOTEL ----------------
  const deleteHotel = async (id) => {
    if (!window.confirm("Delete this hotel?")) return;

    await fetch(`http://localhost:5000/api/hotels/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    fetchHotels();
    fetchStats();
  };

  // ---------------- EDIT HOTEL ----------------
  const editHotel = (hotel) => {
    setForm(hotel);
    setEditingId(hotel._id);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      {/* ---------------- STATS CARDS ---------------- */}
      <h1 className="text-4xl font-bold text-yellow-400 mb-10">
        Super Admin Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <Card title="Total Hotels" value={stats.totalHotels} />
        <Card title="Total Users" value={stats.totalUsers} />
        <Card title="Total Bookings" value={stats.totalBookings} />
        <Card title="Booked" value={stats.booked} />
        <Card title="Cancelled" value={stats.cancelled} />
        <Card title="Successful" value={stats.successful} />
      </div>

      {/* ---------------- MANAGEMENT BUTTONS ---------------- */}
      <div className="flex gap-6 mb-12 flex-wrap">
        <button
          onClick={() => navigate("/admin/hotels")}
          className="bg-yellow-500 px-6 py-3 rounded-xl font-semibold text-black"
        >
          Manage Hotels
        </button>

        <button
          onClick={() => navigate("/admin/bookings")}
          className="bg-blue-500 px-6 py-3 rounded-xl font-semibold text-black"
        >
          Manage Bookings
        </button>

        <button
          onClick={() => navigate("/admin/users")}
          className="bg-green-500 px-6 py-3 rounded-xl font-semibold text-black"
        >
          Manage Users
        </button>

        <button
          onClick={() => navigate("/admin/blogs")}
          className="bg-purple-500 px-6 py-3 rounded-xl font-semibold text-black"
        >
          Manage Blogs
        </button>
      </div>

      {/* ---------------- HOTEL FORM ---------------- */}
      <h2 className="text-2xl font-semibold mb-4">Hotel Management</h2>

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-2 gap-4 mb-8 bg-slate-900 p-6 rounded-xl"
      >
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="p-2 rounded bg-slate-800"
        />

        <input
          placeholder="Location"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
          className="p-2 rounded bg-slate-800"
        />

        <input
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          className="p-2 rounded bg-slate-800"
        />

        <input
          placeholder="Image URL"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
          className="p-2 rounded bg-slate-800"
        />

        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="p-2 rounded bg-slate-800 md:col-span-2"
        />

        <button className="bg-yellow-500 text-black py-2 rounded md:col-span-2">
          {editingId ? "Update Hotel" : "Add Hotel"}
        </button>
      </form>

      {/* ---------------- HOTEL LIST ---------------- */}
      <div className="grid md:grid-cols-3 gap-6">
        {hotels.map((hotel) => (
          <div
            key={hotel._id}
            className="bg-slate-900 rounded-xl overflow-hidden"
          >
            <img src={hotel.image} className="h-40 w-full object-cover" />

            <div className="p-4">
              <h3 className="text-xl text-yellow-400">{hotel.name}</h3>
              <p>{hotel.location}</p>
              <p>₹{hotel.price}</p>

              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => editHotel(hotel)}
                  className="bg-blue-500 px-3 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteHotel(hotel._id)}
                  className="bg-red-500 px-3 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- SMALL COMPONENTS ---------- */

function Card({ title, value }) {
  return (
    <div className="bg-slate-900 rounded-xl p-6 text-center">
      <h3 className="text-yellow-400">{title}</h3>
      <h2 className="text-4xl font-bold mt-2">{value}</h2>
    </div>
  );
}

