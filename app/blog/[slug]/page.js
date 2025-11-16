import { fetchBlogById } from '../../lib/api';
import BackButton from "../../components/BackButton";

export default async function BlogView(props) {
  const resolved = await props;
  const { params } = await resolved;
  const { slug } = await params;
  const raw = slug

  if (!raw) {
    return <div className="text-red-600">Invalid blog URL</div>;
  }

  // Extract ID from slug-title
  const match = raw.match(/-(\d+)$/);
  const id = match?.[1];

  const res = await fetchBlogById(id);
  const post = res.blog;

  return (
     <article className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-sm text-black">
      {/* Back Button */}
      <div className="flex justify-end mb-4">
        <BackButton className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-black rounded-md" />
      </div>

      {/* Title */}
      <h1 className="text-3xl font-semibold mb-3">{post.title}</h1>

      {/* Meta Info */}
      <div className="flex flex-col gap-2 text-sm text-gray-600 mb-6">

        {/* Published Date */}
        <div className="flex items-center gap-2">
          <span className="font-medium text-gray-700 font-semibold">Published on:</span>
          <span>{new Date(post.created_at).toLocaleDateString()}</span>
        </div>

        {/* Category */}
        <div className="flex items-center gap-2">
          <span className="font-medium text-gray-700 font-semibold">Category:</span>
          <span className="px-3 py-0.5 rounded-full bg-gray-100 text-gray-700 border">
            {post.category}
          </span>
        </div>

      </div>

      {/* Description */}
      <p className="text-lg text-gray-700 mb-6">
        <span className="font-medium text-gray-700 font-semibold">Description: </span>
        {post.description}
      </p>

      {/* Featured Image */}
      <img
        src={post.photo_url}
        alt={post.title}
        className="rounded-md w-full mb-6"
      />

      {/* Blog Content */}
      <span className="font-medium text-gray-700 font-semibold">Content:</span>
      <div
        className="prose prose-lg max-w-none"
        dangerouslySetInnerHTML={{ __html: post.content_html }}
      />
    </article>
  );
}
