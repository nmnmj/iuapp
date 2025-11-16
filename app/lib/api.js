const BASE = process.env.NEXT_PUBLIC_API_URL;

export async function fetchBlogs({ limit = 9, offset = 0 }) {
  const url = `${BASE}/blog-posts?limit=${limit}&offset=${offset}`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch blogs");
  return res.json();
}

export async function fetchBlogById(id) {
  const url = `${BASE}/blog-posts/${id}`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch blog");
  return res.json();
}

export function slugify(title = "") {
  return title
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
