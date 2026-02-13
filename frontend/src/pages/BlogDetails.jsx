import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function BlogDetails() {
  const { id } = useParams();
  const [blog,setBlog]=useState(null);

useEffect(()=>{
  axios.get(`http://localhost:5000/api/blogs/${id}`)
    .then(res => setBlog(res.data))
    .catch(err => console.log(err));
},[id]);


  if(!blog) return <div className="text-white p-20">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-20 text-white">
      <img src={blog.image} className="rounded-xl mb-8"/>
      <h1 className="text-4xl font-bold text-yellow-400">{blog.title}</h1>
      <p className="mt-6 text-gray-300 leading-relaxed text-lg">{blog.content}</p>
    </div>
  );
}
