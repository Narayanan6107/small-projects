import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Loader from '../components/Loader';
import { toast } from 'react-toastify';

const Stars = ({ rating, count }) => {
  const full = Math.round(rating);
  return (
    <div className="detail-rating">
      <span className="stars" style={{ fontSize: '1.25rem' }}>
        {'★'.repeat(full)}{'☆'.repeat(5 - full)}
      </span>
      <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        {rating} ({count} reviews)
      </span>
    </div>
  );
};

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!res.ok) throw new Error('Product not found');
        const data = await res.json();
        setProduct(data);
      } catch {
        setError('Could not load product. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success('Added to cart!', { position: 'bottom-right', autoClose: 2000 });
  };

  if (loading) return <Loader />;
  if (error)   return <p className="error-msg">{error}</p>;
  if (!product) return null;

  return (
    <div className="product-detail">
      <div className="detail-img-wrap">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="detail-info">
        <span className="detail-category">{product.category}</span>
        <h1 className="detail-title">{product.title}</h1>
        <Stars rating={product.rating.rate} count={product.rating.count} />
        <span className="detail-price">${product.price.toFixed(2)}</span>
        <p className="detail-description">{product.description}</p>

        <div className="detail-actions">
          <button className="btn btn-primary btn-lg" onClick={handleAddToCart}>
            Add to Cart
          </button>
          <button className="btn btn-outline btn-lg" onClick={() => navigate(-1)}>
            Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
