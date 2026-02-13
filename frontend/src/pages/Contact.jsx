export default function Contact() {

  const openMap = () => {
    window.open("https://www.google.com/maps?q=Taj+Hotel+Delhi", "_blank");
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-20 text-white">

      <h1 className="text-4xl font-bold text-center mb-8">
        Contact Us
      </h1>

      <div className="grid md:grid-cols-3 gap-8 text-center mb-12">

        <div className="bg-slate-900 p-6 rounded-xl">
          <h3 className="font-semibold text-yellow-400">Address</h3>
          <p className="text-gray-300 mt-2">New Delhi, India</p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl">
          <h3 className="font-semibold text-yellow-400">Phone</h3>
          <p className="text-gray-300 mt-2">+91 9876543210</p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl">
          <h3 className="font-semibold text-yellow-400">Email</h3>
          <p className="text-gray-300 mt-2">support@hotellux.com</p>
        </div>

      </div>

      <div onClick={openMap} className="cursor-pointer">
        <iframe
          title="map"
          src="https://maps.google.com/maps?q=Taj%20Hotel%20Delhi&t=&z=13&ie=UTF8&iwloc=&output=embed"
          className="w-full  rounded-xl border-0"
        ></iframe>
      </div>

    </div>
  );
}
