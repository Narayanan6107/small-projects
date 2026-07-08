import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import axiosInstance from '../api/axiosInstance';
import { toast } from 'react-toastify';

const Checkout = () => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate  = useNavigate();
  const [loading, setLoading] = useState(false);

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const orderItems = cartItems.map((item) => ({
        title:   item.title,
        qty:     item.qty,
        image:   item.image,
        price:   item.price,
        product: item.id,
      }));

      await axiosInstance.post('/api/orders', { orderItems, totalPrice });

      clearCart();
      toast.success('Order placed successfully!', { position: 'top-center', autoClose: 3000 });
      navigate('/orders');
    } catch {
      toast.error('Failed to place order. Please try again.', { position: 'top-center' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h1 className="page-title">Checkout</h1>

      <div className="checkout-grid">
        {/* Order Summary */}
        <div className="checkout-card">
          <h2 className="checkout-title">Order Summary</h2>
          {cartItems.map((item) => (
            <div key={item.id} className="summary-row">
              <span>
                {item.title.length > 40
                  ? item.title.substring(0, 40) + '...'
                  : item.title}{' '}
                x {item.qty}
              </span>
              <span>${(item.price * item.qty).toFixed(2)}</span>
            </div>
          ))}
          <div className="summary-total">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
        </div>

        {/* Account + Place Order */}
        <div className="checkout-card">
          <h2 className="checkout-title">Your Account</h2>
          <p style={{ fontSize: '0.9rem', marginBottom: '0.4rem' }}>
            <strong>Name:</strong> {user?.name}
          </p>
          <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>
            <strong>Email:</strong> {user?.email}
          </p>

          <div className="divider" />

          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
            By placing the order you agree to our Terms and Conditions.
          </p>

          <button
            className="btn btn-primary"
            onClick={handlePlaceOrder}
            disabled={loading}
            style={{ width: '100%', padding: '0.85rem', fontSize: '1rem' }}
          >
            {loading ? 'Placing Order...' : 'Place Order'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
