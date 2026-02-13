export default function Services() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20 text-white">

      <h1 className="text-4xl font-bold text-center mb-14">
        Our Services
      </h1>

      <div className="grid md:grid-cols-3 gap-10">

        <div className="bg-slate-900 p-8 rounded-xl shadow-lg text-center hover:scale-105 transition">
          <h3 className="text-xl font-semibold text-yellow-400">Room Booking</h3>
          <p className="mt-4 text-gray-300">
            Instantly book luxury and budget rooms with real-time availability.
          </p>
        </div>

        <div className="bg-slate-900 p-8 rounded-xl shadow-lg text-center hover:scale-105 transition">
          <h3 className="text-xl font-semibold text-yellow-400">Restaurant</h3>
          <p className="mt-4 text-gray-300">
            Enjoy premium dining experience with our in-house restaurants.
          </p>
        </div>

        <div className="bg-slate-900 p-8 rounded-xl shadow-lg text-center hover:scale-105 transition">
          <h3 className="text-xl font-semibold text-yellow-400">24/7 Support</h3>
          <p className="mt-4 text-gray-300">
            Our support team is available anytime to help your stay be perfect.
          </p>
        </div>

        <div className="bg-slate-900 p-8 rounded-xl shadow-lg text-center hover:scale-105 transition">
          <h3 className="text-xl font-semibold text-yellow-400">Airport Pickup</h3>
          <p className="mt-4 text-gray-300">
            Comfortable and safe pickup and drop services for our guests.
          </p>
        </div>

        <div className="bg-slate-900 p-8 rounded-xl shadow-lg text-center hover:scale-105 transition">
          <h3 className="text-xl font-semibold text-yellow-400">Spa & Wellness</h3>
          <p className="mt-4 text-gray-300">
            Relax and refresh yourself with our luxury spa services.
          </p>
        </div>

        <div className="bg-slate-900 p-8 rounded-xl shadow-lg text-center hover:scale-105 transition">
          <h3 className="text-xl font-semibold text-yellow-400">Conference Hall</h3>
          <p className="mt-4 text-gray-300">
            Perfect venues for business meetings and corporate events.
          </p>
        </div>

      </div>
    </div>
  );
}
