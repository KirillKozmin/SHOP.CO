import { Link } from 'react-router-dom'
import { FALLBACK_IMAGE, PRODUCT_CARD_VARIANTS } from '../constants'
import { formatRating, getProductImage, getRatingImage } from '../helpers'
import './ProductCard.scss'

// Карточка товара для каталога и блока «You might also like».
export function ProductCard({ product, variant = 'catalog' }) {
    const classes = PRODUCT_CARD_VARIANTS[variant];

    function handleImageError(event) {
        event.currentTarget.onerror = null;
        event.currentTarget.src = FALLBACK_IMAGE;
    }

    return (
        <Link className={classes.card} to={`/product/${product.id}`}>
            <img
                src={getProductImage(product)}
                alt={product.alt}
                loading="lazy"
                onError={handleImageError}
            />
            <p className={classes.title}>{product.name}</p>
            <div className={classes.rating}>
                <img src={getRatingImage(product.rating)} alt="Rating" />
                <p>{formatRating(product.rating)}/5</p>
            </div>
            <div className={classes.price}>
                <p>${product.price}</p>
                {product.oldPrice ? <p className={classes.oldPrice}>${product.oldPrice}</p> : null}
                {product.discount ? <p className={classes.discount}>-{product.discount}%</p> : null}
            </div>
        </Link>
    );
}
