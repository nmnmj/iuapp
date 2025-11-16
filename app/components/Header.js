import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-semibold tracking-tight hover:opacity-80 transition"
        >
          NextJS Blog
        </Link>

        <nav className="flex items-center gap-6">
          <Link
            href="/blog"
            className="text-sm font-medium hover:text-blue-600 dark:hover:text-blue-400 transition"
          >
            Blogs
          </Link>
        </nav>
      </div>
    </header>
  );
}
