import './CatalogPagination.scss'

// Пагинация каталога: стрелки и номера страниц.
export function CatalogPagination({ page, pages, onPageChange }) {
    return (
        <>
            <hr className="catalog__pagination-divider" />
            <div className="catalog__pagination">
                <button
                    className="catalog__pagination-button"
                    type="button"
                    disabled={page <= 1 || pages === 0}
                    onClick={() => onPageChange(page - 1)}
                >
                    <img src="/img/arrow one.svg" alt="" />
                    <span>Previous</span>
                </button>
                <div className="catalog__pagination-pages">
                    {Array.from({ length: pages }, (_, index) => {
                        const number = index + 1;
                        const active = number === page ? "catalog__page-active" : "";

                        return (
                            <button
                                key={number}
                                type="button"
                                className={`catalog__page ${active}`}
                                onClick={() => onPageChange(number)}
                            >
                                {number}
                            </button>
                        );
                    })}
                </div>
                <button
                    className="catalog__pagination-button"
                    type="button"
                    disabled={page >= pages || pages === 0}
                    onClick={() => onPageChange(page + 1)}
                >
                    <span>Next</span>
                    <img src="/img/arrow two.svg" alt="" />
                </button>
            </div>
        </>
    );
}
