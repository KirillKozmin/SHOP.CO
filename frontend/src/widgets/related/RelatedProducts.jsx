import { useEffect, useState } from 'react'
import ProductsAPI from '../../components/products/ProductsAPI'
import { ProductCard } from '../../components/products/ProductCard/ProductCard'
import './RelatedProducts.scss'

const LIMIT = 4;
const SORT_BY = "popular";
const ORDER = "desc";

export function RelatedProducts() {
    const [items, setItems] = useState([]);
    const [message, setMessage] = useState("Загрузка товаров...");

    useEffect(() => {
        let cancelled = false;

        (async () => {
            try {
                const { items: products } = await ProductsAPI.getProducts({
                    limit: LIMIT,
                    sortBy: SORT_BY,
                    order: ORDER,
                });
                if (cancelled) return;

                setItems(products);
                setMessage(products.length === 0 ? "Товары не найдены." : "");
            } catch {
                if (!cancelled) {
                    setMessage("Не удалось загрузить товары.");
                }
            }
        })();

        return () => {
            cancelled = true;
        };
    }, []);

    return (
        <section className="product-card">
            <h3 className="product-card__heading">YOU MIGHT ALSO LIKE</h3>
            <div className="product-card__list" aria-live="polite">
                {items.map((product) => (
                    <ProductCard key={product.id} product={product} variant="related" />
                ))}
            </div>
            <p className="product-card__message" role="status" hidden={!message}>{message}</p>
        </section>
    );
}