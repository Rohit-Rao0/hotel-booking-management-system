import { useEffect, useState } from "react";

export default function AdminBlogs() {

  const [blogs, setBlogs] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    content: "",
    image: ""
  });

  const token = localStorage.getItem("token");

  // FETCH BLOGS
  const fetchBlogs = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/blogs");
      const data = await res.json();
      setBlogs(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => { fetchBlogs(); }, []);

  // ADD / UPDATE BLOG
  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = editingId
      ? `http://localhost:5000/api/blogs/${editingId}`
      : "http://localhost:5000/api/blogs";

    const method = editingId ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(form)
    });

    setForm({ title: "", content: "", image: "" });
    setEditingId(null);
    fetchBlogs();
  };

  // DELETE BLOG
  const deleteBlog = async (id) => {
    if (!window.confirm("Delete this blog?")) return;

    await fetch(`http://localhost:5000/api/blogs/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });

    fetchBlogs();
  };

  // EDIT BLOG
  const editBlog = (blog) => {
    setForm({
      title: blog.title,
      content: blog.content,
      image: blog.image
    });
    setEditingId(blog._id);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">

      <h1 className="text-4xl font-bold text-purple-400 mb-10">
        Blog Management
      </h1>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="grid gap-4 bg-slate-900 p-6 rounded-xl mb-10"
      >
        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="p-2 rounded bg-slate-800"
          required
        />

        <input
          placeholder="Image URL"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
          className="p-2 rounded bg-slate-800"
          required
        />

        <textarea
          placeholder="Content"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          className="p-2 rounded bg-slate-800"
          rows="5"
          required
        />

        <button className="bg-purple-500 py-2 rounded text-black font-semibold">
          {editingId ? "Update Blog" : "Add Blog"}
        </button>
      </form>

      {/* BLOG LIST */}
      <div className="grid md:grid-cols-3 gap-6">
        {blogs.map(blog => (
          <div key={blog._id} className="bg-slate-900 rounded-xl overflow-hidden">

            <img src={blog.image} className="h-40 w-full object-cover" />

            <div className="p-4">
              <h3 className="text-xl text-purple-400">{blog.title}</h3>

              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => editBlog(blog)}
                  className="bg-blue-500 px-3 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteBlog(blog._id)}
                  className="bg-red-500 px-3 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
