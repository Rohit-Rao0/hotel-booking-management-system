import { useEffect, useState } from "react";

export default function UserDashboard(){

  const [user,setUser]=useState(JSON.parse(localStorage.getItem("user")));
  const [bookings,setBookings]=useState([]);

  const token=localStorage.getItem("token");

  // fetch bookings
  const loadBookings=async()=>{
    const res=await fetch("http://localhost:5000/api/bookings/my",{
      headers:{Authorization:`Bearer ${token}`}
    });
    const data=await res.json();
    setBookings(data);
  };

  useEffect(()=>{
    loadBookings();
  },[]);

  // update profile
  const updateProfile=async(e)=>{
    e.preventDefault();

    const res=await fetch("http://localhost:5000/api/user/profile",{
      method:"PUT",
      headers:{
        "Content-Type":"application/json",
        Authorization:`Bearer ${token}`
      },
      body:JSON.stringify(user)
    });

    const data=await res.json();
    localStorage.setItem("user",JSON.stringify(data));
    alert("Profile Updated");
  };

  // cancel booking
  const cancelBooking=async(id)=>{
    await fetch(`http://localhost:5000/api/bookings/cancel/${id}`,{
      method:"PUT",
      headers:{Authorization:`Bearer ${token}`}
    });

    loadBookings();
  };

  // nights calculation
  const nights=(inDate,outDate)=>{
    const a=new Date(inDate);
    const b=new Date(outDate);
    return Math.ceil((b-a)/(1000*60*60*24));
  };

  return(
    <div className="min-h-screen bg-slate-950 text-white p-10">

      <h1 className="text-4xl text-yellow-400 mb-10">My Dashboard</h1>

      {/* PROFILE */}
      <div className="bg-slate-900 p-6 rounded-xl mb-10">
        <h2 className="text-2xl mb-4">Update Profile</h2>

        <form onSubmit={updateProfile} className="grid md:grid-cols-2 gap-4">
          <input
            value={user.name}
            onChange={e=>setUser({...user,name:e.target.value})}
            className="p-2 bg-slate-800 rounded"
          />
          <input
            value={user.email}
            onChange={e=>setUser({...user,email:e.target.value})}
            className="p-2 bg-slate-800 rounded"
          />
          <button className="bg-yellow-500 text-black py-2 rounded md:col-span-2">
            Save Changes
          </button>
        </form>
      </div>

      {/* BOOKINGS */}
      <div>
        <h2 className="text-2xl mb-4">My Bookings</h2>

        {bookings.map(b=>(
          <div key={b._id} className="bg-slate-900 p-5 rounded-xl mb-4">

            <h3 className="text-xl text-yellow-400">{b.hotel?.name}</h3>
            <p>{b.hotel?.location}</p>

            <p>
              {b.checkIn.slice(0,10)} → {b.checkOut.slice(0,10)}
              {" "}({nights(b.checkIn,b.checkOut)} nights)
            </p>

            <StatusBadge status={b.status}/>

            {b.status==="booked" && (
              <button
                onClick={()=>cancelBooking(b._id)}
                className="mt-3 bg-red-500 px-4 py-2 rounded"
              >
                Cancel Booking
              </button>
            )}

          </div>
        ))}
      </div>

    </div>
  );
}

function StatusBadge({status}){
  const color={
    booked:"bg-yellow-500",
    cancelled:"bg-red-500",
    successful:"bg-green-500"
  }[status];

  return(
    <span className={`${color} px-3 py-1 rounded ml-2`}>
      {status}
    </span>
  );
}
