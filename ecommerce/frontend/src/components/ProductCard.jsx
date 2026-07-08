import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';

const Stars = ({ rating }) => {
  const full = Math.round(rating);
  return (
    <span className="stars" aria-label={`${rating} out of 5`}>
      {'★'.repeat(full)}
      {'☆'.repeat(5 - full)}
    </span>
  );
};

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id:    product.id,
      title: product.title,
      price: product.price,
      image: product.image,
    });
    toast.success('Added to cart!', { position: 'bottom-right', autoClose: 2000 });
  };

  // The inner card content is the same for both product types
  const cardContent = (
    <>
      <div className="card-img-wrap">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          onError={(e) => {
            e.target.src = 'https://placehold.co/300x300?text=Product';
          }}
        />
      </div>

      <div className="card-body">
        <span className="card-category">{product.category}</span>
        <p className="card-title">{product.title}</p>

        {/* FakeStore products show star rating; seller products show seller name */}
        {product.isSellerProduct ? (
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            By {product.sellerName}
            {product.stock > 0
              ? <span style={{ color: 'var(--success)', marginLeft: '0.4rem' }}>
                  ({product.stock} in stock)
                </span>
              : <span style={{ color: 'var(--error)', marginLeft: '0.4rem' }}>
                  Out of stock
                </span>
            }
          </p>
        ) : (
          <div className="card-rating">
            <Stars rating={product.rating.rate} />
            <span>({product.rating.count})</span>
          </div>
        )}
      </div>

      <div className="card-footer">
        <span className="price">${product.price.toFixed(2)}</span>
        <button
          className="btn btn-primary"
          onClick={handleAdd}
          disabled={product.isSellerProduct && product.stock === 0}
          style={{ fontSize: '0.78rem', padding: '0.38rem 0.8rem' }}
          aria-label={`Add ${product.title} to cart`}
        >
          Add to Cart
        </button>
      </div>
    </>
  );

  // FakeStore products: the whole card is a link to the detail page
  // Seller products: just a plain card div (no FakeStore detail page for them)
  if (product.isSellerProduct) {
    return <div className="product-card">{cardContent}</div>;
  }

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      {cardContent}
    </Link>
  );
};

export default ProductCard;
