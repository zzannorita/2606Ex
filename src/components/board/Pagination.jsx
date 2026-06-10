function Pagination({ page, count, pageSize, onChange }) {
  const totalPages = Math.max(1, Math.ceil(count / pageSize));
  if (totalPages <= 1) return null;

  return (
    <div className="mt-6 flex items-center justify-center gap-2">
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (
        <button
          key={pageNumber}
          type="button"
          onClick={() => onChange(pageNumber)}
          className={`h-8 w-8 rounded-md text-sm font-medium transition-colors ${
            pageNumber === page ? 'bg-primary text-white' : 'text-gray-500 hover:bg-gray-100'
          }`}
        >
          {pageNumber}
        </button>
      ))}
    </div>
  );
}

export default Pagination;
