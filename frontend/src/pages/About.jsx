export default function About() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">

      <h1 className="text-4xl font-bold text-primary text-center">
        About HotelLux
      </h1>

      <p className="mt-8 text-gray-600 text-lg leading-relaxed text-center">
        HotelLux is a modern hotel booking platform designed to provide users
        with a smooth and premium booking experience. We connect travelers with
        the best hotels at affordable prices while ensuring comfort, safety, and
        convenience.
      </p>

      <div className="grid md:grid-cols-3 gap-8 mt-16 text-center">

        <div className="shadow-md rounded-xl p-6">
          <h3 className="text-xl font-semibold text-primary">Our Mission</h3>
          <p className="mt-3 text-gray-600">
            To simplify hotel booking and deliver luxury experiences for every traveler.
          </p>
        </div>

        <div className="shadow-md rounded-xl p-6">
          <h3 className="text-xl font-semibold text-primary">Our Vision</h3>
          <p className="mt-3 text-gray-600">
            Become the most trusted hotel booking platform worldwide.
          </p>
        </div>

        <div className="shadow-md rounded-xl p-6">
          <h3 className="text-xl font-semibold text-primary">Our Values</h3>
          <p className="mt-3 text-gray-600">
            Customer satisfaction, transparency, and reliability.
          </p>
        </div>

      </div>
    </div>
  );
}
