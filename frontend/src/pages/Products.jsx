
import React from "react";
import { Link } from "react-router-dom";

const products = [
  {
    number: "01",
    name: "Kraft Shopping Bags",
    image: "/images/flat_kraft_bags.jpg.jpeg",
    description: "Brown kraft paper bags for retail and shopping."
  },
  {
    number: "02",
    name: "Kraft Handle Bags",
    image: "/images/sos_paper_bags.jpg",
    description: "Convenient brown kraft bags for carrying products."
  },
  {
    number: "03",
    name: "Kraft Carry Bags",
    image: "/images/hero.jpg",
    description: "Versatile paper bags for everyday business use."
  }
];

function Products() {
  return (
   <div className="page page-animate products-page">
      <section className="page-banner">
        <span className="eyebrow">THE COLLECTION</span>
        <h1>Good things, carried simply.</h1>
        <p>Explore our brown kraft paper bag collection.</p>
      </section>

      <section className="products-section">
        <div className="products-heading">
          <span>OUR BROWN KRAFT RANGE</span>
          <span>{products.length} COLLECTIONS</span>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <article className="product-item" key={product.number}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <span>{product.number}</span>
              </div>

              <div className="product-description">
                <div>
                  <h2>{product.name}</h2>
                  <p>{product.description}</p>
                </div>

                <Link
                  to="/contact"
                  aria-label={`Enquire about ${product.name}`}
                >
                  ↗
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="product-enquiry">
          <span className="eyebrow">HAVE SOMETHING SPECIFIC IN MIND?</span>
          <h2>Need a particular size or quantity?</h2>
          <p>Tell us what your business needs.</p>
          <Link to="/contact" className="button-primary">
            Request a Quote ↗
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Products;
