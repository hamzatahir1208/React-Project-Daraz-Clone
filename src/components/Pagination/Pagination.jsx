import React from 'react';
import './Pagination.css';

const Pagination = ({
  currentPage = 1,
  totalPages = 1201,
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

  const renderPageNumbers = () => {
    const pages = [];

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
      return pages.map((page) => (
        <button
          key={page}
          type="button"
          className={`next-btn next-btn-normal next-btn-medium next-pagination-item ${
            page === currentPage ? 'current' : ''
          }`}
          onClick={() => handlePageClick(page)}
        >
          {page}
        </button>
      ));
    }

    // When totalPages > 5
    if (currentPage <= 3) {
      return (
        <>
          {[1, 2, 3, 4].map((page) => (
            <button
              key={page}
              type="button"
              className={`next-btn next-btn-normal next-btn-medium next-pagination-item ${
                page === currentPage ? 'current' : ''
              }`}
              onClick={() => handlePageClick(page)}
            >
              {page}
            </button>
          ))}
          <span className="next-pagination-ellipsis">...</span>
          <button
            type="button"
            className={`next-btn next-btn-normal next-btn-medium next-pagination-item ${
              totalPages === currentPage ? 'current' : ''
            }`}
            onClick={() => handlePageClick(totalPages)}
          >
            {totalPages}
          </button>
        </>
      );
    } else if (currentPage >= totalPages - 2) {
      return (
        <>
          <button
            type="button"
            className="next-btn next-btn-normal next-btn-medium next-pagination-item"
            onClick={() => handlePageClick(1)}
          >
            1
          </button>
          <span className="next-pagination-ellipsis">...</span>
          {[totalPages - 3, totalPages - 2, totalPages - 1, totalPages].map((page) => (
            <button
              key={page}
              type="button"
              className={`next-btn next-btn-normal next-btn-medium next-pagination-item ${
                page === currentPage ? 'current' : ''
              }`}
              onClick={() => handlePageClick(page)}
            >
              {page}
            </button>
          ))}
        </>
      );
    } else {
      return (
        <>
          <button
            type="button"
            className="next-btn next-btn-normal next-btn-medium next-pagination-item"
            onClick={() => handlePageClick(1)}
          >
            1
          </button>
          <span className="next-pagination-ellipsis">...</span>
          {[currentPage - 1, currentPage, currentPage + 1].map((page) => (
            <button
              key={page}
              type="button"
              className={`next-btn next-btn-normal next-btn-medium next-pagination-item ${
                page === currentPage ? 'current' : ''
              }`}
              onClick={() => handlePageClick(page)}
            >
              {page}
            </button>
          ))}
          <span className="next-pagination-ellipsis">...</span>
          <button
            type="button"
            className="next-btn next-btn-normal next-btn-medium next-pagination-item"
            onClick={() => handlePageClick(totalPages)}
          >
            {totalPages}
          </button>
        </>
      );
    }
  };

  return (
    <div
      className={`next-pagination next-pagination-normal next-pagination-arrow-only next-pagination-medium medium ${className}`}
    >
      <div className="next-pagination-pages">
        <button
          disabled={currentPage <= 1}
          type="button"
          className="next-btn next-btn-normal next-btn-medium next-pagination-item prev"
          onClick={() => handlePageClick(currentPage - 1)}
          aria-label="Previous Page"
        >
          <i className="next-icon next-icon-arrow-left next-icon-medium next-icon-first">
            <i className="bi bi-chevron-left" />
          </i>
        </button>

        <div className="next-pagination-list">{renderPageNumbers()}</div>

        <button
          disabled={currentPage >= totalPages}
          type="button"
          className="next-btn next-btn-normal next-btn-medium next-pagination-item next"
          onClick={() => handlePageClick(currentPage + 1)}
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
