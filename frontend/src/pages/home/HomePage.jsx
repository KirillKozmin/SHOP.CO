import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import './HomePage.scss'

const COMMENTS = [
    {
        author: "Sarah M.",
        variant: "blur",
        lines: [
            "\"I'm blown away by the quality and",
            "style of the clothes I received from",
            "Shop.co. From casual wear to elegant",
            "dresses, every piece I've bought has",
            "exceeded my expectations.”",
        ],
    },
    {
        author: "Sarah M.",
        variant: "internal",
        lines: [
            "\"I'm blown away by the quality and",
            "style of the clothes I received from",
            "Shop.co. From casual wear to elegant",
            "dresses, every piece I've bought has",
            "exceeded my expectations.”",
        ],
    },
    {
        author: "Alex K.",
        variant: "internal",
        lines: [
            "\"Finding clothes that align with my personal",
            "style used to be a challenge until I discovered",
            "Shop.co. The range of options they offer is truly",
            "remarkable, catering to a variety of tastes and",
            "occasions.”",
        ],
    },
    {
        author: "James L.",
        variant: "internal",
        lines: [
            "\"As someone who's always on the lookout for",
            "unique fashion pieces, I'm thrilled to have",
            "stumbled upon Shop.co. The selection of",
            "clothes is not only diverse but also on-point",
            "with the latest trends.”",
        ],
    },
    {
        author: "Mooen",
        variant: "blur",
        lines: [
            "\"As someone who's always on the lookout for",
            "unique fashion pieces, I'm thrilled to have",
            "stumbled upon Shop.co. The selection of",
            "clothes is not only diverse but also on-point",
            "with the latest trends.”",
        ],
    },
];

export function HomePage() {
    return (
        <>
            <section className="hero">
                <div className="hero__container">
                    <h2 className="hero__heading">
                        FIND CLOTHES <br />
                        THAT MATCHES <br />
                        YOUR STYLE
                    </h2>
                    <p className="hero__text">Browse through our diverse range of meticulously crafted garments, designed<br />
                        to bring out your individuality and cater to your sense of style.
                    </p>
                    <div className="hero__btns">
                        <button className="hero__btns-one" type="button">Shop Now</button>
                    </div>
                    <div className="hero__informatics">
                        <div className="hero__informatics-info">
                            <h3>200+</h3>
                            <p>International Brands</p>
                        </div>
                        <hr className="hero__line" />
                        <div className="hero__informatics-info">
                            <h3>2,000+</h3>
                            <p>High-Quality Products</p>
                        </div>
                        <hr className="hero__line" />
                        <div className="hero__informatics-info">
                            <h3>30,000+</h3>
                            <p>Happy Customers</p>
                        </div>
                    </div>
                </div>
            </section>
            <section className="brands">
                <div className="brands__container">
                    <img src="/img/Versace.svg" alt="Versace" />
                    <img src="/img/zara-logo-1 1.svg" alt="Zara" />
                    <img src="/img/gucci-logo-1 1.svg" alt="gucci" />
                    <img src="/img/prada-logo-1 1.svg" alt=" prada" />
                    <img src="/img/Calvin Klein.svg" alt="Calvin Klein" />
                </div>
            </section>
            <section className="products">
                <div>
                    <h5 className="products__heading">NEW ARRIVALS</h5>
                    <div className="products__card">
                        <div>
                            <img src="/img/T-SHIRT WITH TAPE DETAILS.svg" alt="" />
                            <p className="products__title">T-shirt With Tape Details</p>
                            <div className="products__estimation">
                                <img src="/img/estimation4.5.svg" alt="Оценка 4.5" />
                                <p>4.5/5</p>
                            </div>
                            <div className="products__price">
                                <p>$120</p>
                            </div>
                        </div>
                        <div>
                            <img src="/img/SKINNY FIT JEANS.svg" alt="" />
                            <p className="products__title">Skinny Fit Jeans</p>
                            <div className="products__estimation">
                                <img src="/img/estimation3.5.svg" alt="Оценка 3.5" />
                                <p>3.5/5</p>
                            </div>
                            <div className="products__price">
                                <p>$240</p>
                                <p className="products__text-crossed">$260</p>
                                <p className="products__discount">-20%</p>
                            </div>
                        </div>
                        <div>
                            <img src="/img/CHECKERED SHIRT.svg" alt="" />
                            <p className="products__title">Checkered Shirt</p>
                            <div className="products__estimation">
                                <img src="/img/estimation4.5.svg" alt="Оценка 4.5" />
                                <p>4.5/5</p>
                            </div>
                            <div className="products__price">
                                <p>$180</p>
                            </div>
                        </div>
                        <div>
                            <img src="/img/SLEEVE STRIPED T-SHIRT.svg" alt="" />
                            <p className="products__title">Sleeve Striped T-shirt</p>
                            <div className="products__estimation">
                                <img src="/img/estimation4.5.svg" alt="Оценка 4.5" />
                                <p>4.5/5</p>
                            </div>
                            <div className="products__price">
                                <p>$130</p>
                                <p className="products__text-crossed">$160</p>
                                <p className="products__discount">-30%</p>
                            </div>
                        </div>
                    </div>
                    <div className="products__btns-container">
                        <button className="products__btns" type="button">View All</button>
                    </div>
                    <hr className="products__line" />
                    <h5 className="products__heading">TOP SELLING</h5>
                    <div className="products__card">
                        <div>
                            <img src="/img/VERTICAL STRIPED SHIRT.svg" alt="" />
                            <p className="products__title">Vertical Striped Shirt</p>
                            <div className="products__estimation">
                                <img src="/img/estimation5.svg" alt="Оценка 5.0" />
                                <p>5.0/5</p>
                            </div>
                            <div className="products__price">
                                <p>$212</p>
                                <p className="products__text-crossed">$232</p>
                                <p className="products__discount">-20%</p>
                            </div>
                        </div>
                        <div>
                            <img src="/img/COURAGE GRAPHIC T-SHIRT.svg" alt="" />
                            <p className="products__title">Courage Graphic T-shirt</p>
                            <div className="products__estimation">
                                <img src="/img/estimation4.svg" alt="Оценка 4.0" />
                                <p>4.0/5</p>
                            </div>
                            <div className="products__price">
                                <p>$145</p>
                            </div>
                        </div>
                        <div>
                            <img src="/img/LOOSE FIT BERMUDA SHORTS.svg" alt="" />
                            <p className="products__title">Loose Fit Bermuda Shorts</p>
                            <div className="products__estimation">
                                <img src="/img/estimation3.svg" alt="Оценка 3.0" />
                                <p>3.0/5</p>
                            </div>
                            <div className="products__price">
                                <p>$80</p>
                            </div>
                        </div>
                        <div>
                            <img src="/img/FADED SKINNY JEANS.svg" alt="" />
                            <p className="products__title">Faded Skinny Jeans</p>
                            <div className="products__estimation">
                                <img src="/img/estimation4.5.svg" alt="Оценка 4.5" />
                                <p>4.5/5</p>
                            </div>
                            <div className="products__price">
                                <p>$210</p>
                            </div>
                        </div>
                    </div>
                    <div className="products__btns-container">
                        <button className="products__btns" type="button">View All</button>
                    </div>
                </div>
            </section>
            <section className="dress-styles">
                <div>
                    <h5 className="dress-styles__heading">BROWSE BY DRESS STYLE</h5>
                    <div className="dress-styles__img">
                        <div className="dress-styles__img-container">
                            <Link className="dress-styles__img-one" to="/category">Casual</Link>
                            <p className="dress-styles__img-two">Formal</p>
                        </div>
                        <div className="dress-styles__img-container">
                            <p className="dress-styles__img-three">Party</p>
                            <p className="dress-styles__img-four">Gym</p>
                        </div>
                    </div>
                </div>
            </section>
            <section className="testimonials">
                <div className="testimonials__container">
                    <div className="testimonials__heading-main">
                        <h5>OUR HAPPY CUSTOMERS</h5>
                        <div className="testimonials__arrow">
                            <button className="testimonials__btns" type="button"><img src="/img/arrow one.svg" alt="" /></button>
                            <button className="testimonials__btns" type="button"><img src="/img/arrow two.svg" alt="" /></button>
                        </div>
                    </div>
                    <div className="testimonials__comment-main">
                        {COMMENTS.map((comment) => (
                            <div className="testimonials__comment" key={comment.author + comment.variant + comment.lines[0]}>
                                <div className={`testimonials__comment-${comment.variant}`}>
                                    <img className="testimonials__comment-estimation" src="/img/estimation5.svg" alt="Оценка 5.0" />
                                    <div className="testimonials__heading">
                                        <h5>{comment.author}</h5>
                                        <img src="/img/check mark.svg" alt="" />
                                    </div>
                                    <p>
                                        {comment.lines.map((line, index) => (
                                            <Fragment key={index}>
                                                {line}
                                                {index < comment.lines.length - 1 ? <br /> : null}
                                            </Fragment>
                                        ))}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
