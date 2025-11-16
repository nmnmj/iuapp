import { fetchBlogs } from "../lib/api";
import BlogCard from "../components/BlogCard";
import Pagination from "../components/Pagination";

const PAGE_SIZE = 9;

export default async function BlogListing({ searchParams }) {
  const params = await searchParams;

  const page = Number(params?.page) || 1;
  const safePage = Math.max(page, 1);
  const offset = (safePage - 1) * PAGE_SIZE;

  const result = await fetchBlogs({ limit: PAGE_SIZE, offset });
  const blogs = result.blogs || [];

  const total = result.total_blogs ?? blogs.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <section>
      <h1 className="text-3xl font-bold mb-6">Blogs</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>

      {totalPages > 1 && (
        <Pagination currentPage={safePage} totalPages={totalPages} />
      )}
    </section>
  );
}
