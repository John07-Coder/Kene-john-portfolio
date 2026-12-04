export default function Pagination({ page, count, onPage, controls, label }) {
  const go = (next) => {
    if (next < 0 || next >= count || next === page) return
    onPage(next)
  }

  return (
    <nav className="pager" aria-label={label}>
      <button
        className="pager__step"
        type="button"
        onClick={() => go(page - 1)}
        disabled={page === 0}
        aria-controls={controls}
      >
        Vorige
      </button>
      <ol className="pager__pages">
        {Array.from({ length: count }, (_, index) => (
          <li key={index}>
            <button
              type="button"
              aria-label={`Project ${index + 1}`}
              aria-current={index === page ? 'page' : undefined}
              aria-controls={controls}
              onClick={() => go(index)}
            >
              {String(index + 1).padStart(2, '0')}
            </button>
          </li>
        ))}
      </ol>
      <button
        className="pager__step"
        type="button"
        onClick={() => go(page + 1)}
        disabled={page === count - 1}
        aria-controls={controls}
      >
        Volgende
      </button>
    </nav>
  )
}
