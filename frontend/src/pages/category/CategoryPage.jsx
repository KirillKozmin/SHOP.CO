import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductsAPI from '../../components/products/ProductsAPI'
import { ProductCard } from '../../components/products/ProductCard/ProductCard'
import { CatalogFilters } from '../../components/catalog/CatalogFilters/CatalogFilters'
import { CatalogPagination } from '../../components/catalog/CatalogPagination/CatalogPagination'
import './CategoryPage.scss'

const PAGE_SIZE = 9;
const SORT_BY = "popular";
const ORDER = "desc";

export function CategoryPage() {
    const [page, setPage] = useState(1);
    const [data, setData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [status, setStatus] = useState("Загрузка товаров...");
    const [message, setMessage] = useState("Загрузка товаров...");

    useEffect(() => {  
        let cancelled = false;

        ProductsAPI.getProducts({
            page,
            limit: PAGE_SIZE,
            sortBy: SORT_BY,
            order: ORDER,
        })
            .then((result) => {
                if (cancelled) return;

                setData(result);
                setIsLoading(false);

                if (result.items.length === 0) {
                    setStatus("Товары не найдены");
                    setMessage("По этим фильтрам ничего не найдено.");
                    return;
                }

                setMessage("");

                const first = (result.page - 1) * result.limit + 1;
                const last = Math.min(result.page * result.limit, result.total);
                setStatus(`Показано ${first}–${last} из ${result.total}`);
            })
            .catch(() => {
                if (cancelled) return;

                setIsLoading(false);
                setStatus("");
                setMessage("Не удалось загрузить товары. Попробуйте позже.");
            });

        return () => {
            cancelled = true;
        };
    }, [page]);

    function handlePageChange(nextPage) {
        if (nextPage === page) return;

        setIsLoading(true);
        setMessage("Загрузка товаров...");
        setPage(nextPage);
    }

    const isCurrentPage = Boolean(data) && data.page === page;

    return (
        <section className="catalog">
            <div className="catalog__breadcrumb-wrapper">
                <div className="catalog__breadcrumb-container">
                    <hr className="catalog__breadcrumb-line" />
                    <div className="catalog__breadcrumb">
                        <Link to="/">Home</Link>
                        <img src="/img/arrow to the right.svg" className="catalog__breadcrumb-arrow" alt="" />
                        <p>Casual</p>
                    </div>
                </div>
            </div>
            <div className="catalog__layout">
                <CatalogFilters />
                <div className="catalog__products">
                    <div className="catalog__products-header">
                        <h2>Casual</h2>
                        <p id="catalog-status">{status}</p>
                        <p>Sort by: <b>Most Popular</b></p>
                        <img src="/img/downward arrow.svg" alt="" />
                    </div>
                    <div className="catalog__product-grid" id="catalog-products" aria-live="polite">
                        {!isLoading && isCurrentPage
                            ? data.items.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))
                            : null}
                    </div>
                    <p className="catalog__products-message" id="catalog-message" role="status" hidden={!message}>
                        {message}
                    </p>
                </div>
            </div>
            <CatalogPagination
                page={page}
                pages={data ? data.pages : 0}
                onPageChange={handlePageChange}
            />
        </section>
    );
}