import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (!user) { toast.error('Please login to add items to cart'); return; }
    try {
      await addToCart(product.id);
      toast.success(`${product.name} added to cart! 🛒`);
    } catch { toast.error('Failed to add to cart'); }
  };

  const imgSrc = product.image_url
    ? (product.image_url.startsWith('http') ? product.image_url : `http://localhost:5000${product.image_url}`)
    : `https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80`;

  return (
    <Link to={`/products/${product.id}`} className="product-card">
      <div className="product-img-wrap">
        <img
          src={imgSrc}
          alt={product.name}
          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80'; }}
        />
        {product.stock === 0 && <span className="product-tag tag-sold">Out of Stock</span>}
        {product.stock > 0 && product.stock <= 5 && <span className="product-tag tag-low">Only {product.stock} left</span>}
        <div className="product-quick-actions">
          <button
            className="quick-cart-btn"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            title="Add to cart"
          >
            🛒 {product.stock === 0 ? 'Sold Out' : 'Add to Cart'}
          </button>
        </div>
      </div>

      <div className="product-info">
        {product.category_name && (
          <span className="product-category">{product.category_name}</span>
        )}
        <h3 className="product-name">{product.name}</h3>
        {product.material && (
          <p className="product-material">Material: {product.material}</p>
        )}
        <div className="product-footer">
        <span className="product-price">Rs. {parseFloat(product.price).toLocaleString('en-IN')}</span>
          <span className="product-view">View Details →</span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
