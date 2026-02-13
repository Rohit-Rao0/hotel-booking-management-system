import { useEffect, useState } from "react";

export default function AdminUsers(){

  const [users,setUsers]=useState([]);

  useEffect(()=>{
    fetch("http://localhost:5000/api/admin/users",{
      headers:{Authorization:`Bearer ${localStorage.getItem("token")}`}
    })
    .then(res=>res.json())
    .then(setUsers);
  },[]);

  return(
    <div className="min-h-screen bg-slate-950 text-white p-10">

      <h1 className="text-3xl text-yellow-400 mb-6">All Users</h1>

      <table className="w-full bg-slate-900 rounded-xl overflow-hidden">
        <thead className="bg-slate-800">
          <tr>
            <th className="p-3">Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>

        <tbody>
          {users.map(u=>(
            <tr key={u._id} className="text-center border-t border-slate-700">
              <td className="p-3">{u.name}</td>
              <td>{u.email}</td>
              <td className="text-yellow-400">{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}
