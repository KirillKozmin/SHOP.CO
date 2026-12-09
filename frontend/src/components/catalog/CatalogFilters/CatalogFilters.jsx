import { useState } from 'react'
import Toast from '../../../widgets/toast/Toast'
import { useToast } from '../../../lib/useToast'
import './CatalogFilters.scss'

const CATEGORIES = ["T-shirts", "Shorts", "Shirts", "Hoodie", "Jeans"];

const COLORS = [
    { className: "catalog__color-green", value: "green" },
    { className: "catalog__color-red", value: "red" },
    { className: "catalog__color-yellow", value: "yellow" },
    { className: "catalog__color-orange", value: "orange" },
    { className: "catalog__color-light-blue", value: "light-blue" },
    { className: "catalog__color-blue", value: "blue" },
    { className: "catalog__color-purple", value: "purple" },
    { className: "catalog__color-pink", value: "pink" },
    { className: "catalog__color-white", value: "white" },
    { className: "catalog__color-black", value: "black" },
];

const SIZES = [
    "XX-Small", "X-Small", "Small", "Medium", "Large",
    "X-Large", "XX-Large", "3X-Large", "4X-Large",
];

const DRESS_STYLES = ["Casual", "Formal", "Party", "Gym"];

// Секция фильтра: открытое состояние храним в React, чтобы оно не сбрасывалось.
function FilterSection({ className, title, children }) {
    const [open, setOpen] = useState(true);

    return (
        <details
            className={className}
            open={open}
            onToggle={(event) => setOpen(event.currentTarget.open)}
        >
            <summary className="catalog__filter-section-title">
                <p>{title}</p>
                <img src="/img/up arrow.svg" alt="Стрелка" />
            </summary>
            {children}
        </details>
    );
}

// Боковая панель фильтров каталога. Выбор цвета и размера — как в btn.js.
export function CatalogFilters() {
    const [selectedColor, setSelectedColor] = useState(null);
    const [selectedSize, setSelectedSize] = useState("Large");
    const { toast, showToast, closeToast } = useToast();

    return (
        <div className="catalog__filter-container">
            <div className="catalog__filter-header">
                <h3>Filters</h3>
                <button className="catalog__filter-toggle" type="button">
                    <img src="/img/filter.svg" alt="" />
                </button>
            </div>
            <hr className="catalog__filter-divider" />
            <div className="catalog__filter-content">
                <div className="catalog__filter-list">
                    {CATEGORIES.map((category) => (
                        <div className="catalog__filter-item" key={category}>
                            <p className="catalog__filter-item-title">{category}</p>
                            <p>&gt;</p>
                        </div>
                    ))}
                </div>
                <hr className="catalog__filter-divider" />
                <FilterSection className="catalog__price-filter" title="Price">
                    <div className="catalog__price-range">
                        <img src="/img/price size.svg" alt="Price" />
                    </div>
                </FilterSection>
                <hr className="catalog__filter-divider" />
                <FilterSection className="catalog__colors-filter" title="Colors">
                    <div className="catalog__colors-content">
                        <div className="catalog__colors-row">
                            {COLORS.slice(0, 5).map((color) => (
                                <button
                                    key={color.value}
                                    className={`color ${color.className}`}
                                    type="button"
                                    aria-label={color.value}
                                    onClick={() => setSelectedColor(color.value)}
                                >
                                    {selectedColor === color.value ? <img src="/img/Frame (4).svg" alt="✓" /> : null}
                                </button>
                            ))}
                        </div>
                        <div className="catalog__colors-row">
                            {COLORS.slice(5).map((color) => (
                                <button
                                    key={color.value}
                                    className={`color ${color.className}`}
                                    type="button"
                                    aria-label={color.value}
                                    onClick={() => setSelectedColor(color.value)}
                                >
                                    {selectedColor === color.value ? <img src="/img/Frame (4).svg" alt="✓" /> : null}
                                </button>
                            ))}
                        </div>
                    </div>
                </FilterSection>
                <hr className="catalog__filter-divider" />
                <FilterSection className="catalog__size-filter" title="Size">
                    <div className="catalog__sizes">
                        {SIZES.map((size) => (
                            <button
                                key={size}
                                className={`catalog__size ${selectedSize === size ? "catalog__size-active" : ""}`}
                                type="button"
                                onClick={() => setSelectedSize(size)}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </FilterSection>
                <hr className="catalog__filter-divider" />
                <FilterSection className="catalog__style-filter" title="Dress Style">
                    <div className="catalog__filter-list">
                        {DRESS_STYLES.map((style) => (
                            <div className="catalog__filter-item" key={style}>
                                <p className="catalog__filter-item-title">{style}</p>
                                <p>&gt;</p>
                            </div>
                        ))}
                    </div>
                </FilterSection>
                <button className="catalog__apply-filter" type="button" onClick={() => showToast("Фильтры применены")}>Apply Filter</button>
            </div>
            <Toast key={toast.key} message={toast.message} onClose={closeToast} />
        </div>
    );
}