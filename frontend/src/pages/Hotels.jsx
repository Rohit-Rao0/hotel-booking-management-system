import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Hotels() {
  const [hotels, setHotels] = useState([]);
  const navigate = useNavigate();

  // fetch hotels from backend
  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/hotels");
        const data = await res.json();
        setHotels(data);
      } catch (err) {
        console.log("Failed to load hotels");
      }
    };

    fetchHotels();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white py-16 px-6">
      <h1 className="text-4xl font-bold text-center mb-14 text-yellow-400">
        Hotels
      </h1>

      {/* HOTEL GRID */}
      <div className="grid md:grid-cols-3 gap-12 max-w-7xl mx-auto">

        {hotels.map((hotel) => (
          <div
            key={hotel._id}
            className="bg-slate-900 rounded-2xl overflow-hidden shadow-xl hover:scale-105 transition duration-300"
          >
            {/* IMAGE */}
            <img
              src={hotel.image}
              alt={hotel.name}
              className="h-56 w-full object-cover"
            />

            {/* CONTENT */}
            <div className="p-6">
              <h2 className="text-2xl font-semibold text-yellow-400">
                {hotel.name}
              </h2>

              <p className="text-gray-300 mt-1">{hotel.location}</p>

              <p className="text-lg mt-3 font-medium">
                ₹{hotel.price} / night
              </p>

              <p className="text-gray-400 mt-3">
                {hotel.description}
              </p>

              {/* BOOK BUTTON */}
              <button
                onClick={() => navigate(`/book/${hotel._id}`)}
                className="mt-6 w-full bg-yellow-500 text-black font-semibold py-3 rounded-xl hover:bg-yellow-400 transition"
              >
                Book Now
              </button>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}
