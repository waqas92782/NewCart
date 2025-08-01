import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../App.css";

const ProductDetails = ({ addToCart }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const getProduct = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };

    getProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.title} added to cart 🛒`, {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "dark",
    });
  };

  if (!product) return <h2 className="loading">Loading...</h2>;

  return (
    <div className="details-container">
      <img src={product.thumbnail} alt={product.title} className="details-img" />
      <div className="details-info">
        <h2>{product.title}</h2>
        {/* ✅ Price will always show now */}
        <p className="price balck">💲 {product.price ? product.price : "N/A"}</p>
        <p className="rating">⭐ {product.rating}</p>
        <p className="desc">{product.description}</p>
        <button className="add-btn" onClick={handleAddToCart}>
          🛒 Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;
