import { Fragment, useEffect, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import ProductsAPI from '../../components/products/ProductsAPI'
import { getProductImage, getRatingImage } from '../../components/products/helpers'
import { ProductPurchase } from '../../components/products/ProductPurchase/ProductPurchase'
import { RelatedProducts } from '../../widgets/related/RelatedProducts'
import './ProductPage.scss'

const DEFAULT_PRODUCT_ID = "12";

const REVIEW_GROUPS = [
    [
        {
            author: "Samantha D.",
            rating: "4.5",
            topClassName: "reviews-card__top",
            date: "Posted on August 14, 2023",
            lines: [
                "\"I absolutely love this t-shirt! The design is unique and the",
                "fabric feels so",
                "comfortable. As a fellow designer, I appreciate the attention to detail. It's",
                "become my favorite go-to shirt.\"",
            ],
        },
        {
            author: "Alex M.",
            rating: "4",
            topClassName: "reviews-card__top",
            date: "Posted on August 15, 2023",
            lines: [
                "\"The t-shirt exceeded my expectations! The colors are vibrant and the print",
                "quality is top-notch. Being a UI/UX designer myself, I'm quite picky about",
                "aesthetics, and this t-shirt definitely gets a thumbs up from me.\"",
            ],
        },
    ],
    [
        {
            author: "Ethan R.",
            rating: "3.5",
            topClassName: "review-card__top",
            date: "Posted on August 16, 2023",
            lines: [
                "\"This t-shirt is a must-have for anyone who appreciates good design. The",
                "minimalistic yet stylish pattern caught my eye, and the fit is perfect. I can",
                "see the designer's touch in every aspect of this shirt.\"",
            ],
        },
        {
            author: "Olivia P.",
            rating: "4",
            topClassName: "review-card__top",
            date: "Posted on August 17, 2023",
            lines: [
                "\"As a UI/UX enthusiast, I value simplicity and functionality. This t-shirt not",
                "only represents those principles but also feels great to wear. It's evident",
                "that the designer poured their creativity into making this t-shirt stand out.\"",
            ],
        },
    ],
    [
        {
            author: "Liam K.",
            rating: "4",
            topClassName: "reviews-card__top",
            date: "Posted on August 18, 2023",
            lines: [
                "\"This t-shirt is a must-have for anyone who appreciates good design. The",
                "minimalistic yet stylish pattern caught my eye, and the fit is perfect. I can",
                "see the designer's touch in every aspect of this shirt.\"",
            ],
        },
        {
            author: "Ava H.",
            rating: "4.5",
            topClassName: "reviews-card__top",
            date: "Posted on August 19, 2023",
            lines: [
                "\"I'm not just wearing a t-shirt; I'm wearing a piece of design philosophy.",
                "The intricate details and thoughtful layout of the design make this shirt a",
                "conversation starter.\"",
            ],
        },
    ],
];

export function ProductPage() {
    const { id } = useParams();
    const [searchParams] = useSearchParams();
    // id берём из адреса: /product/3. Если id нет — открываем товар 12.
    const productId = id || searchParams.get("id") || DEFAULT_PRODUCT_ID;

    const [loadedProduct, setLoadedProduct] = useState(null);
    const [errorId, setErrorId] = useState(null);

    useEffect(() => {
        let cancelled = false;

        ProductsAPI.getProduct(productId)
            .then((result) => {
                if (cancelled) return;

                setLoadedProduct(result);
                setErrorId(null);
            })
            .catch(() => {
                if (cancelled) return;

                setErrorId(productId);
            });

        return () => {
            cancelled = true;
        };
    }, [productId]);

    // Пока грузится новый id, старый товар не показываем.
    const isCurrentProduct = Boolean(loadedProduct)
        && String(loadedProduct.id) === String(productId);
    const product = isCurrentProduct ? loadedProduct : null;
    const notFound = !product && String(errorId) === String(productId);

    const title = product
        ? product.name.toUpperCase()
        : notFound ? "Товар не найден" : "Загрузка товара...";
    const message = product
        ? ""
        : notFound
            ? "Не удалось загрузить товар. Вернитесь в каталог."
            : "Загрузка товара...";

    return (
        <>
            <section className="product">
                <div className="product__header">
                    <div className="product__divider">
                        <hr className="product__divider-line" />
                        <div className="breadcrumbs">
                            <p className="breadcrumbs__item">Home</p>
                            <img src="/img/arrow to the right.svg" className="breadcrumbs__arrow" alt="" />
                            <p className="breadcrumbs__item">Shop</p>
                            <img src="/img/arrow to the right.svg" className="breadcrumbs__arrow" alt="" />
                            <p className="breadcrumbs__item">Men</p>
                            <img src="/img/arrow to the right.svg" className="breadcrumbs__arrow" alt="" />
                            <a className="breadcrumbs__item breadcrumbs__item--current" id="product-category">
                                {product ? product.category : "Product"}
                            </a>
                        </div>
                    </div>
                </div>
                <div className="product__content">
                    <div className="product__gallery">
                        <div className="product__thumbnails" id="product-thumbnails">
                            {product
                                ? <img src={getProductImage(product)} alt={product.alt} />
                                : null}
                        </div>
                        <div>
                            <img
                                className="product__image"
                                id="product-image"
                                src={product ? getProductImage(product) : "/img/T-SHIRT WITH TAPE DETAILS.svg"}
                                alt={product ? product.alt : ""}
                            />
                        </div>
                    </div>
                    <div className="product__info">
                        <h2 className="product__title" id="product-title">{title}</h2>
                        <div className="product__rating" id="product-rating">
                            {product ? (
                                <>
                                    <img src={getRatingImage(product.rating)} alt="Rating" />
                                    <p className="product__rating-valuet">{Number(product.rating).toFixed(1)}/</p>
                                    <p className="product__rating-total">5</p>
                                </>
                            ) : null}
                        </div>
                        <div className="product__prices" id="product-prices">
                            {product ? (
                                <>
                                    <p>${product.price}</p>
                                    {product.oldPrice ? <p className="product__price-old">${product.oldPrice}</p> : null}
                                    {product.discount ? <p className="product__discount">-{product.discount}%</p> : null}
                                </>
                            ) : null}
                        </div>
                        <p className="product__description" id="product-description">
                            {product ? product.description : ""}
                        </p>
                        {product ? <ProductPurchase key={product.id} product={product} /> : null}
                        <p className="product__message" id="product-message" role="status" hidden={!message}>
                            {message}
                        </p>
                    </div>
                </div>
            </section>
            <section className="reviews">
                <div className="reviews__tabs">
                    <p className="reviews__tab">Product Details</p>
                    <p className="reviews__tab reviews__tab-active">Rating &amp; Reviews</p>
                    <p className="reviews__tab">FAQs</p>
                </div>
                <div className="reviews__header">
                    <div className="reviews__summary">
                        <p className="reviews__title">All Reviews</p>
                        <p className="reviews__count">(451)</p>
                    </div>
                    <div className="reviews__controls">
                        <button className="reviews__filter-icon" type="button"><img src="/img/filter.svg" alt="" /></button>
                        <button className="reviews__sort" type="button">Latest <img src="/img/downward arrow.svg" alt="" /></button>
                        <button className="reviews__write-button" type="button">Write a Review</button>
                    </div>
                </div>
                {REVIEW_GROUPS.map((group, groupIndex) => (
                    <div className="reviews__grid" key={groupIndex}>
                        {group.map((review) => (
                            <div className="reviews-card" key={review.author}>
                                <div className={review.topClassName}>
                                    <img
                                        className="reviews-card__rating"
                                        src={`/img/estimation${review.rating}.svg`}
                                        alt={`Оценка ${review.rating}`}
                                    />
                                    <img className="reviews-card__menu" src="/img/three dots.svg" alt="" />
                                </div>
                                <div className="reviews-card__author">
                                    <h5>{review.author}</h5>
                                    <img src="/img/check mark.svg" alt="" />
                                </div>
                                <p className="reviews-card__text">
                                    {review.lines.map((line, index) => (
                                        <Fragment key={index}>
                                            {line}<br />
                                        </Fragment>
                                    ))}
                                </p>
                                <p className="reviews-card__date">{review.date}</p>
                            </div>
                        ))}
                    </div>
                ))}
                <div className="reviews__more">
                    <button className="reviews__more-button" type="button">Load More Reviews</button>
                </div>
            </section>
            <RelatedProducts />
        </>
    );
}