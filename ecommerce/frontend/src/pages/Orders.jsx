import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import Loader from '../components/Loader';

const Orders = () => {
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await axiosInstance.get('/api/orders/myorders');
        setOrders(data);
      } catch {
        setError('Could not load orders. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <Loader />;
  if (error)   return <p className="error-msg">{error}</p>;

  return (
    <div className="page">
      <h1 className="page-title">My Orders</h1>

      {orders.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">No orders yet</span>
          <h3>Nothing here</h3>
          <p>Place your first order and it will appear here.</p>
          <br />
          <Link to="/" className="btn btn-primary btn-lg">
            Start Shopping
          </Link>
        </div>
      ) : (
        orders.map((order) => (
          <div key={order._id} className="order-card">
            <div className="order-header">
              <span className="order-id">
                #{order._id.slice(-10).toUpperCase()}
              </span>
              <span className="order-date">
                {new Date(order.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric', month: 'short', day: 'numeric',
                })}
              </span>
              <span className="order-status">{order.status}</span>
            </div>

            {order.orderItems.map((item, i) => (
              <div key={i} className="order-item-row">
                <span>
                  {item.title.length > 45
                    ? item.title.substring(0, 45) + '...'
                    : item.title}{' '}
                  x {item.qty}
                </span>
                <span>${(item.price * item.qty).toFixed(2)}</span>
              </div>
            ))}

            <div className="order-total-row">
              <span>Total Paid</span>
              <span>${order.totalPrice.toFixed(2)}</span>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Orders;
