import { useEffect, useState } from "react";

export default function AdminHotels() {

  const [hotels, setHotels] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    location: "",
    price: "",
    description: "",
    image: ""
  });

  const token = localStorage.getItem("token");

  /* ---------------- FETCH HOTELS ---------------- */
  const fetchHotels = async () => {
    const res = await fetch("http://localhost:5000/api/hotels");
    const data = await res.json();
    setHotels(data);
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  /* ---------------- INPUT ---------------- */
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  /* ---------------- ADD OR UPDATE ---------------- */
  const submitHotel = async (e) => {
    e.preventDefault();

    if (editingId) {
      // UPDATE
      await fetch(`http://localhost:5000/api/hotels/${editingId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(form)
      });
    } else {
      // CREATE
      await fetch("http://localhost:5000/api/hotels", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(form)
      });
    }

    resetForm();
    fetchHotels();
  };

  /* ---------------- DELETE ---------------- */
  const deleteHotel = async (id) => {
    await fetch(`http://localhost:5000/api/hotels/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchHotels();
  };

  /* ---------------- EDIT LOAD ---------------- */
  const editHotel = (hotel) => {
    setEditingId(hotel._id);
    setForm({
      name: hotel.name,
      location: hotel.location,
      price: hotel.price,
      description: hotel.description,
      image: hotel.image
    });
  };

  /* ---------------- RESET ---------------- */
  const resetForm = () => {
    setEditingId(null);
    setForm({
      name: "",
      location: "",
      price: "",
      description: "",
      image: ""
    });
  };

  return (
    <div className="p-8 text-white">

      <h1 className="text-3xl font-bold text-yellow-400 mb-6">
        Manage Hotels
      </h1>

      {/* FORM */}
      <form
        onSubmit={submitHotel}
        className="grid grid-cols-2 gap-4 bg-slate-900 p-6 rounded-xl"
      >

        <input name="name" value={form.name} onChange={handleChange} placeholder="Hotel Name" className="p-3 rounded bg-slate-800" required/>
        <input name="location" value={form.location} onChange={handleChange} placeholder="Location" className="p-3 rounded bg-slate-800" required/>
        <input name="price" value={form.price} onChange={handleChange} placeholder="Price" className="p-3 rounded bg-slate-800" required/>
        <input name="image" value={form.image} onChange={handleChange} placeholder="Image URL" className="p-3 rounded bg-slate-800" required/>

        <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" className="p-3 rounded bg-slate-800 col-span-2"/>

        <div className="col-span-2 flex gap-4">
          <button className="bg-yellow-500 text-black py-3 rounded font-semibold w-full">
            {editingId ? "Update Hotel" : "Add Hotel"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="bg-gray-600 px-6 rounded"
            >
              Cancel
            </button>
          )}
        </div>

      </form>

      {/* HOTEL LIST */}
      <div className="grid md:grid-cols-3 gap-6 mt-10">

        {hotels.map(hotel => (
          <div key={hotel._id} className="bg-slate-900 rounded-xl overflow-hidden">

            <img src={hotel.image} alt="" className="h-48 w-full object-cover"/>

            <div className="p-4 space-y-2">
              <h3 className="text-xl text-yellow-400">{hotel.name}</h3>
              <p>{hotel.location}</p>
              <p>₹{hotel.price}/night</p>

              <div className="flex gap-2 mt-3">

                <button
                  onClick={() => editHotel(hotel)}
                  className="bg-blue-500 w-full py-2 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteHotel(hotel._id)}
                  className="bg-red-500 w-full py-2 rounded"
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
