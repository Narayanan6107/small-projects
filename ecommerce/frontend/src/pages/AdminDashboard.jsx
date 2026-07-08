import { useState, useEffect } from 'react';
import axiosInstance from '../api/axiosInstance';
import Loader from '../components/Loader';
import { toast } from 'react-toastify';

const StatCard = ({ label, value, color }) => (
  <div className="stat-card" style={{ borderTop: `4px solid ${color}` }}>
    <div>
      <p className="stat-value">{value}</p>
      <p className="stat-label">{label}</p>
    </div>
  </div>
);

const AdminDashboard = () => {
  const [stats, setStats]     = useState(null);
  const [users, setUsers]     = useState([]);
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('users');

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [statsRes, usersRes, ordersRes] = await Promise.all([
          axiosInstance.get('/api/admin/stats'),
          axiosInstance.get('/api/admin/users'),
          axiosInstance.get('/api/admin/orders'),
        ]);
        setStats(statsRes.data);
        setUsers(usersRes.data);
        setOrders(ordersRes.data);
      } catch {
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const handleRoleChange = async (userId, newRole) => {
    try {
      const { data } = await axiosInstance.put(
        `/api/admin/users/${userId}/role`,
        { role: newRole }
      );
      setUsers((prev) => prev.map((u) => (u._id === userId ? data : u)));
      toast.success(`Role updated to "${newRole}"`, { position: 'top-center', autoClose: 2000 });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update role', {
        position: 'top-center',
      });
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="page">
      <h1 className="page-title">Admin Dashboard</h1>
      <p className="page-subtitle">Platform overview and management tools</p>

      {/* Stats Row */}
      {stats && (
        <div className="stats-grid">
          <StatCard label="Total Users"     value={stats.totalUsers}                     color="#4f46e5" />
          <StatCard label="Total Orders"    value={stats.totalOrders}                    color="#10b981" />
          <StatCard label="Total Revenue"   value={`$${stats.totalRevenue.toFixed(2)}`} color="#f59e0b" />
          <StatCard label="Seller Products" value={stats.totalProducts}                  color="#ef4444" />
        </div>
      )}

      {/* Tab Switcher */}
      <div className="tab-bar">
        <button
          className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Users ({users.length})
        </button>
        <button
          className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          All Orders ({orders.length})
        </button>
      </div>

      {/* Users Table */}
      {activeTab === 'users' && (
        <div className="dash-table-wrap">
          <table className="dash-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Current Role</th>
                <th>Change Role</th>
                <th>Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{u.email}</td>
                  <td>
                    <span className={`role-pill role-${u.role}`}>{u.role}</span>
                  </td>
                  <td>
                    <select
                      className="role-select"
                      value={u.role}
                      onChange={(e) => handleRoleChange(u._id, e.target.value)}
                    >
                      <option value="user">user</option>
                      <option value="seller">seller</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                  <td style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Orders Table */}
      {activeTab === 'orders' && (
        <div className="dash-table-wrap">
          {orders.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">No orders yet</span>
              <h3>Nothing here</h3>
            </div>
          ) : (
            <table className="dash-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o._id}>
                    <td>
                      <span style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>
                        #{o._id.slice(-8).toUpperCase()}
                      </span>
                    </td>
                    <td style={{ fontSize: '0.85rem' }}>
                      <div>{o.user?.name || 'N/A'}</div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{o.user?.email}</div>
                    </td>
                    <td>{o.orderItems.length} item(s)</td>
                    <td style={{ fontWeight: '600', color: 'var(--primary)' }}>
                      ${o.totalPrice.toFixed(2)}
                    </td>
                    <td>
                      <span className="order-status">{o.status}</span>
                    </td>
                    <td style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {new Date(o.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
