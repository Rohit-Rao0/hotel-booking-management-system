import { useEffect, useState } from "react";

export default function AdminBookings(){

  const [bookings,setBookings]=useState([]);

  const token=localStorage.getItem("token");

  const load=async()=>{
    const res=await fetch("http://localhost:5000/api/admin/bookings",{
      headers:{Authorization:`Bearer ${token}`}
    });
    const data=await res.json();
    setBookings(data);
  };

  useEffect(()=>{load()},[]);

  const updateStatus=async(id,status)=>{
    await fetch(`http://localhost:5000/api/bookings/status/${id}`,{
      method:"PUT",
      headers:{
        "Content-Type":"application/json",
        Authorization:`Bearer ${token}`
      },
      body:JSON.stringify({status})
    });
    load();
  };

  return(
    <div className="min-h-screen bg-slate-950 text-white p-10">

      <h1 className="text-3xl text-yellow-400 mb-6">Manage Bookings</h1>

      <div className="space-y-6">

        {bookings.map(b=>(
          <div key={b._id} className="bg-slate-900 p-6 rounded-xl flex justify-between items-center">

            <div>
              <h2 className="text-yellow-400">{b.hotel?.name}</h2>
              <p>{b.user?.name} ({b.user?.role})</p>
              <p>Status: {b.status}</p>
            </div>
            {/* Implement this in future */}
{/* 
            <div className="flex gap-3">
              <button
                onClick={()=>updateStatus(b._id,"successful")}
                className="bg-green-500 px-4 py-2 rounded"
              >
                Approve
              </button>

              <button
                onClick={()=>updateStatus(b._id,"cancelled")}
                className="bg-red-500 px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div> */}

          </div>
        ))}

      </div>
    </div>
  );
}
