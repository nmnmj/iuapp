import Link from "next/link";

export default function Pagination({ currentPage }) {
  const page = Number(currentPage || 1);
  const next = page + 1;
  const prev = page - 1;

  return (
    <div className="mt-8 flex items-center justify-center gap-4">
      {page > 1 && (
        <Link href={`/blog?page=${prev}`} className="px-4 py-2 border rounded">
          Prev
        </Link>
      )}

      <Link href={`/blog?page=${next}`} className="px-4 py-2 border rounded">
        Next
      </Link>
    </div>
  );
}
