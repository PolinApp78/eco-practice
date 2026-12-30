import styles from "./Pagination.module.scss";

import backward from "../../../images/backward.svg";
import forward from "../../../images/forward.svg";

interface PaginationProps {
    page: number;
    totalPages: number;
    onChange: (page: number) => void;
}

const PAGE_WINDOW = 6;

export function Pagination({ page, totalPages, onChange }: PaginationProps) {
    if (totalPages <= 1) return null;


    const windowStart = Math.min(
        Math.max(1, page - 2),
        Math.max(1, totalPages - PAGE_WINDOW + 1),
    );
    const windowEnd = Math.min(totalPages, windowStart + PAGE_WINDOW - 1);

    const pages: number[] = [];
    for (let p = windowStart; p <= windowEnd; p++) pages.push(p);

    const showFirst = windowStart > 1;
    const showLast = windowEnd < totalPages;

    return (
        <nav className={styles.pagination}>
            <button
                className={styles.paginationBtn}
                disabled={page === 1}
                onClick={() => onChange(page - 1)}
                aria-label="Предыдущая страница"
            >
                <img src={backward} alt="" />
            </button>

            {showFirst && (
                <button className={styles.pageBtn} onClick={() => onChange(1)}>
                    1
                </button>
            )}
            {showFirst && <span className={styles.paginationDots}>…</span>}

            {pages.map((pageNumber) => (
                <button
                    key={pageNumber}
                    className={`${styles.pageBtn} ${
                        pageNumber === page ? styles.pageBtnActive : ""
                    }`}
                    onClick={() => onChange(pageNumber)}
                    aria-current={pageNumber === page ? "page" : undefined}
                >
                    {pageNumber}
                </button>
            ))}

            {showLast && <span className={styles.paginationDots}>…</span>}
            {showLast && (
                <button className={styles.pageBtn} onClick={() => onChange(totalPages)}>
                    {totalPages}
                </button>
            )}

            <button
                className={styles.paginationBtn}
                disabled={page === totalPages}
                onClick={() => onChange(page + 1)}
                aria-label="Следующая страница"
            >
                <img src={forward} alt="" />
            </button>
        </nav>
    );
}


