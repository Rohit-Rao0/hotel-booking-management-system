const Blog = require("../models/Blog");

// GET ALL BLOGS (PUBLIC)
exports.getBlogs = async (req, res) => {
  const blogs = await Blog.find().sort({ createdAt: -1 });
  res.json(blogs);
};

// GET SINGLE BLOG
exports.getSingleBlog = async (req, res) => {
  try{
    const blog = await Blog.findById(req.params.id);
    if(!blog) return res.status(404).json({message:"Blog not found"});
    res.json(blog);
  }catch{
    res.status(400).json({message:"Invalid blog id"});
  }
};


// CREATE BLOG (ADMIN)
exports.createBlog = async (req, res) => {
  const blog = await Blog.create({
    ...req.body,
    createdBy:req.user._id
  });

  res.json({ message: "Blog created", blog });
};


// UPDATE BLOG (ADMIN)
exports.updateBlog = async (req, res) => {
  const blog = await Blog.findByIdAndUpdate(
    req.params.id,
    req.body,
    {new:true}
  );

  if(!blog) return res.status(404).json({message:"Blog not found"});
  res.json({ message: "Blog updated", blog });
};

// DELETE BLOG (ADMIN)
exports.deleteBlog = async (req, res) => {
  const blog = await Blog.findByIdAndDelete(req.params.id);

  if(!blog) return res.status(404).json({message:"Blog not found"});
  res.json({ message: "Blog deleted" });
};
