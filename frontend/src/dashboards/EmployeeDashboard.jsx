export default function EmployeeDashboard() {

  const user = JSON.parse(localStorage.getItem("user"));

  const getGreeting = () => {
    const h = new Date().getHours();

    if (h >= 3 && h <= 11) return "Good Morning";
    if (h >= 12 && h <= 16) return "Good Afternoon";
    if (h >= 17 && h <= 19) return "Good Evening";
    return "Good Night";
  };

  return (
    <div className="h-screen flex items-center justify-center text-white">

      <div className="bg-slate-900 px-14 py-10 rounded-xl shadow-lg text-center">
        <h1 className="text-4xl font-bold text-yellow-400">
          {getGreeting()}
        </h1>

        <p className="text-2xl mt-4">
          {user.name} ({user.role})
        </p>
      </div>

    </div>
  );
}
