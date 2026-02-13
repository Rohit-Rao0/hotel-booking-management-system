import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function BookingForm() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    checkIn: "",
    checkOut: "",
    guests: 1
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submitBooking = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:5000/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        hotelId: id,
        ...form
      })
    });

    const data = await res.json();
    alert(data.message);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
      <form
        onSubmit={submitBooking}
        className="bg-slate-900 p-8 rounded-xl  space-y-4"
      >
        <h2 className="text-2xl font-bold text-yellow-400">
          Book Hotel
        </h2>

        <input
          type="date"
          name="checkIn"
          onChange={handleChange}
          required
          className="w-full p-3 rounded bg-slate-800"
        />

        <input
          type="date"
          name="checkOut"
          onChange={handleChange}
          required
          className="w-full p-3 rounded bg-slate-800"
        />

        <input
          type="number"
          name="guests"
          min="1"
          value={form.guests}
          onChange={handleChange}
          className="w-full p-3 rounded bg-slate-800"
        />

        <button className="bg-yellow-500 text-black w-full py-3 rounded font-semibold">
          Confirm Booking
        </button>
      </form>
    </div>
  );
}
