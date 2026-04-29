"use client";

import styles from "./Pagination.module.css";

interface PaginationProps {
  currentPage: number;
  setPage: (page: number) => void;
  totalPages?: number;
}

const getPages = (totalPages: number) =>
  Array.from({ length: totalPages }, (_, index) => index + 1);

const Pagination = ({
  currentPage,
  setPage,
  totalPages = 7,
}: PaginationProps) => (
  <div className={styles.paginationContainer}>
    {getPages(totalPages).map((num) => (
      <button
        key={num}
        className={`${styles.pageButton} ${
          currentPage === num ? styles.active : ""
        }`}
        onClick={() => setPage(num)}
      >
        {num}
      </button>
    ))}
  </div>
);

export default Pagination;

