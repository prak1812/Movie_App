import React from "react";
import "./Pagination.css";

const MAX_VISIBLE = 5;

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const buildPages = () => {
    if (totalPages <= MAX_VISIBLE + 2) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const pages = [];
    const half = Math.floor(MAX_VISIBLE / 2);
    let rangeStart = Math.max(2, currentPage - half);
    let rangeEnd = Math.min(totalPages - 1, currentPage + half);
    if (currentPage - half < 2) rangeEnd = Math.min(totalPages - 1, MAX_VISIBLE);
    if (currentPage + half >= totalPages) rangeStart = Math.max(2, totalPages - MAX_VISIBLE + 1);
    pages.push(1);
    if (rangeStart > 2) pages.push("...");
    for (let i = rangeStart; i <= rangeEnd; i++) pages.push(i);
    if (rangeEnd < totalPages - 1) pages.push("...");
    pages.push(totalPages);
    return pages;
  };

  return (
    <nav className="pagination">
      <button className="page-btn page-btn--nav" onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>← Prev</button>
      <div className="page-numbers">
        {buildPages().map((page, idx) =>
          page === "..." ? (
            <span key={`e-${idx}`} className="page-ellipsis">…</span>
          ) : (
            <button key={page} className={`page-btn ${currentPage === page ? "page-btn--active" : ""}`} onClick={() => onPageChange(page)}>
              {page}
            </button>
          )
        )}
      </div>
      <button className="page-btn page-btn--nav" onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages}>Next →</button>
    </nav>
  );
};

export default Pagination;