import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
  const { cartItems, removeFromCart, updateQty, totalPrice } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user) {
      navigate('/login');
    } else {
      navigate('/checkout');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <h1 className="page-title">Shopping Cart</h1>
        <div className="empty-state">
          <span className="empty-icon">Your cart is empty</span>
          <h3>Nothing here yet</h3>
          <p>Browse our products and add something you like!</p>
          <br />
          <Link to="/" className="btn btn-primary btn-lg">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1 className="page-title">Shopping Cart</h1>
      <p className="page-subtitle">{cartItems.length} item(s) in your cart</p>

      {cartItems.map((item) => (
        <div key={item.id} className="cart-item">
          <img className="cart-item-img" src={item.image} alt={item.title} />

          <div className="cart-item-info">
            <p className="cart-item-title">{item.title}</p>
            <p className="cart-item-price">
              ${(item.price * item.qty).toFixed(2)}
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginLeft: '0.4rem' }}>
                (${item.price.toFixed(2)} each)
              </span>
            </p>
          </div>

          <div className="qty-controls">
            <button className="qty-btn" onClick={() => updateQty(item.id, item.qty - 1)} aria-label="Decrease quantity">
              &minus;
            </button>
            <span className="qty-value">{item.qty}</span>
            <button className="qty-btn" onClick={() => updateQty(item.id, item.qty + 1)} aria-label="Increase quantity">
              +
            </button>
          </div>

          <button
            className="remove-btn"
            onClick={() => removeFromCart(item.id)}
            title="Remove item"
            aria-label="Remove item from cart"
          >
            Remove
          </button>
        </div>
      ))}

      <div className="cart-summary">
        <div className="cart-total">
          <span>Order Total</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
        <button
          className="btn btn-primary"
          onClick={handleCheckout}
          style={{ width: '100%', padding: '0.8rem', fontSize: '1rem' }}
        >
          {user ? 'Proceed to Checkout' : 'Login to Checkout'}
        </button>
        <br />
        <br />
        <Link to="/" className="btn btn-outline" style={{ display: 'block', textAlign: 'center' }}>
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default Cart;
