import { Link } from "react-router-dom";

export default function BlogCard({ blog }) {
  return (
    <div className="bg-slate-900 text-white rounded-xl overflow-hidden shadow-lg">
      <img src={blog.image} className="w-full h-48 object-cover" />

      <div className="p-6">
        <h3 className="text-xl font-semibold text-yellow-400">{blog.title}</h3>
        <p className="text-gray-300 mt-3">{blog.content.slice(0,100)}...</p>

        <Link
          to={`/blogs/${blog._id}`}
          className="inline-block mt-5 bg-yellow-500 text-black px-4 py-2 rounded-lg font-semibold"
        >
          Read More
        </Link>
      </div>
    </div>
  );
}
