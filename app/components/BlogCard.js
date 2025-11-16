import Link from "next/link";
import { slugify } from "../lib/api";

export default function BlogCard({ blog }) {
  const slug = `${slugify(blog.title)}-${blog.id}`;

  return (
    <article className="bg-white shadow-md rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <Link href={`/blog/${slug}`}>
        <img
          src={blog.photo_url}
          alt={blog.title}
          className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
        />
      </Link>

      <div className="p-5">
        {blog.category && (
          <span className="inline-block bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full mb-3">
            {blog.category}
          </span>
        )}

        <h3 className="text-xl font-semibold text-gray-900 leading-tight">
          <Link
            href={`/blog/${slug}`}
            className="hover:text-blue-600 transition-colors"
          >
            {blog.title}
          </Link>
        </h3>

        <p className="text-sm text-gray-600 mt-2 line-clamp-2">
          {blog.description}
        </p>

        <div className="mt-4 text-sm text-gray-500">
          {new Date(blog.created_at).toLocaleDateString()}
        </div>
      </div>
    </article>
  );
}
