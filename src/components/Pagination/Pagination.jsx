import './Pagination.css';

const EDGE_RANGE_SIZE = 3;
const ELLIPSIS = 'ellipsis';

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  className = '',
}) => {
  const handlePageClick = (page) => {
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      if (onPageChange) {
        onPageChange(page);
      }
    }
  };

  const handlePrevClick = () => handlePageClick(currentPage - 1);
  const handleNextClick = () => handlePageClick(currentPage + 1);
  const onPageSelect = (page) => () => handlePageClick(page);

  const getVisiblePages = () => {
    if (totalPages <= EDGE_RANGE_SIZE + 2) {
      return Array.from({ length: totalPages }, (_, index) => index + 1);
    }

    let rangeStart = currentPage - 1;
    let rangeEnd = currentPage + 1;

    if (currentPage <= EDGE_RANGE_SIZE) {
      rangeStart = 2;
      rangeEnd = EDGE_RANGE_SIZE + 1;
    } else if (currentPage >= totalPages - EDGE_RANGE_SIZE + 1) {
      rangeStart = totalPages - EDGE_RANGE_SIZE;
      rangeEnd = totalPages - 1;
    }

    const pages = [1];

    if (rangeStart > 2) pages.push(ELLIPSIS);

    for (let page = rangeStart; page <= rangeEnd; page++) {
      pages.push(page);
    }

    if (rangeEnd < totalPages - 1) pages.push(ELLIPSIS);

    pages.push(totalPages);
    return pages;
  };

  if (totalPages <= 1) return null;

  return (
    <div
      className={`next-pagination next-pagination-normal next-pagination-arrow-only next-pagination-medium medium ${className}`}
    >
      <div className="next-pagination-pages">
        <button
          disabled={currentPage <= 1}
          type="button"
          className="next-btn next-btn-normal next-btn-medium next-pagination-item prev"
          onClick={handlePrevClick}
          aria-label="Previous Page"
        >
          <i className="next-icon next-icon-arrow-left next-icon-medium next-icon-first">
            <i className="bi bi-chevron-left" />
          </i>
        </button>

        <div className="next-pagination-list">
          {getVisiblePages().map((page, index) => (
            page === ELLIPSIS ? (
              <span className="next-pagination-ellipsis" key={`${page}-${index}`}>...</span>
            ) : (
              <button
                key={page}
                type="button"
                aria-current={page === currentPage ? 'page' : undefined}
                className={`next-btn next-btn-normal next-btn-medium next-pagination-item ${
                  page === currentPage ? 'current' : ''
                }`}
                onClick={onPageSelect(page)}
              >
                {page}
              </button>
            )
          ))}
        </div>

        <button
          disabled={currentPage >= totalPages}
          type="button"
          className="next-btn next-btn-normal next-btn-medium next-pagination-item next"
          onClick={handleNextClick}
          aria-label="Next Page"
        >
          <i className="next-icon next-icon-arrow-right next-icon-medium next-icon-last">
            <i className="bi bi-chevron-right" />
          </i>
        </button>
      </div>
    </div>
  );
};

export default Pagination;
