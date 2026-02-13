import { useEffect, useState } from "react";
import axios from "axios";
import BlogCard from "../components/BlogCard";

export default function Blogs() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/blogs")
      .then(res => setBlogs(res.data))
      .catch(() => setBlogs([]));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 py-20 text-white">

      <h1 className="text-4xl font-bold text-center mb-12">
        Blogs
      </h1>

      {blogs.length === 0 ? (
        <p className="text-center text-gray-400">
          No blogs available yet
        </p>
      ) : (
        <div className="grid md:grid-cols-3 gap-10">
          {blogs.map(blog => (
            <BlogCard key={blog._id} blog={blog} />
          ))}
        </div>
      )}

    </div>
  );
}
