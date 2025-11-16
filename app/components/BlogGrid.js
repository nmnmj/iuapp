import BlogCard from "./BlogCard";

export default function BlogGrid({ blogs }) {
  console.log(blogs);
  return (
    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
      {blogs.map((b) => (
        <BlogCard key={b.id} blog={b} />
      ))}
    </div>
  );
}
