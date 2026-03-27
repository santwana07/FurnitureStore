import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`/api/products/${id}`).then(r => { setProduct(r.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) { toast.error('Please login first'); navigate('/login'); return; }
    try {
      await addToCart(product.id, quantity);
      toast.success('Added to cart!');
    } catch { toast.error('Failed to add to cart'); }
  };

  if (loading) return <div className="loading"><div className="spinner"></div></div>;
  if (!product) return <div className="container" style={{ padding: '60px 20px', textAlign: 'center' }}><h2>Product not found</h2></div>;

  const imgSrc = product.image_url
    ? `http://localhost:5000${product.image_url}`
    : `https://via.placeholder.com/600x450/D2691E/white?text=${encodeURIComponent(product.name)}`;

  return (
    <div className="container product-detail">
      <div className="product-detail-grid">
        <div className="product-detail-image">
          <img src={imgSrc} alt={product.name} onError={e => { e.target.src = 'https://via.placeholder.com/600x450/D2691E/white?text=Furniture'; }} />
        </div>
        <div className="product-detail-info">
          <p className="detail-category">{product.category_name}</p>
          <h1>{product.name}</h1>
          <div className="detail-price">${parseFloat(product.price).toFixed(2)}</div>
          <p className="detail-desc">{product.description}</p>

          <div className="detail-specs">
            {product.material && <div className="spec"><span>Material</span><strong>{product.material}</strong></div>}
            {product.dimensions && <div className="spec"><span>Dimensions</span><strong>{product.dimensions}</strong></div>}
            {product.color && <div className="spec"><span>Color</span><strong>{product.color}</strong></div>}
            {product.weight && <div className="spec"><span>Weight</span><strong>{product.weight} kg</strong></div>}
            <div className="spec">
              <span>Availability</span>
              <strong className={product.stock > 0 ? 'in-stock' : 'out-stock'}>
                {product.stock > 0 ? `In Stock (${product.stock} units)` : 'Out of Stock'}
              </strong>
            </div>
          </div>

          {product.stock > 0 && (
            <div className="qty-section">
              <label>Quantity:</label>
              <div className="qty-control">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}>+</button>
              </div>
            </div>
          )}

          <div className="detail-actions">
            <button className="btn btn-primary btn-lg" onClick={handleAddToCart} disabled={product.stock === 0}>
              {product.stock === 0 ? 'Out of Stock' : '🛒 Add to Cart'}
            </button>
            <button className="btn btn-secondary btn-lg" onClick={() => { handleAddToCart(); navigate('/cart'); }}>
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
