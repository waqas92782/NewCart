import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link } from "react-router-dom";
import "../App.css";

const Products = ({ addToCart }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getData = async () => {
      try {
        const res = await fetch(
          "https://cors-anywhere.herokuapp.com/https://dummyjson.com/products/category/smartphones"
        );
        const data = await res.json();
        setProducts(data.products);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    getData();
  }, []);

  const handleAddToCart = (item, e) => {
    e.stopPropagation();
    addToCart(item);
    toast.success(`${item.title} added to cart 🛒`, {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "dark",
    });
  };

  return (
    <div className="products-container">
      <h1 className="heading">📱 WAQAS MOBILES HUB</h1>
      <div className="products-grid">
        {products.map((item) => (
          <Link
            to={`/product/${item.id}`}
            key={item.id}
            className="product-card-link"
          >
            <div className="product-card">
              <img src={item.thumbnail} alt={item.title} />
              <h3>{item.title}</h3>
              <p className="price">💲 {item.price}</p>
              <p className="rating">⭐ {item.rating}</p>
              <p className="desc">{item.description}</p>

              <button
                className="add-btn"
                onClick={(e) => handleAddToCart(item, e)}
              >
                🛒 Add to Cart
              </button>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Products;
