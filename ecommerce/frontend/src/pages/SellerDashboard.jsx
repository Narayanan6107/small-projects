import { useState, useEffect } from 'react';
import axiosInstance from '../api/axiosInstance';
import Loader from '../components/Loader';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

const CATEGORIES = [
  "men's clothing",
  "women's clothing",
  'electronics',
  'jewelery',
  'other',
];

const SellerDashboard = () => {
  const { user } = useAuth();
  const [products, setProducts]     = useState([]);
  const [loading, setLoading]       = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    title: '', price: '', description: '',
    category: "men's clothing", image: '', stock: '',
  });

  const fetchMyProducts = async () => {
    try {
      const { data } = await axiosInstance.get('/api/products/myproducts');
      setProducts(data);
    } catch {
      toast.error('Failed to load your products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchMyProducts(); }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (Number(form.price) <= 0) {
      toast.error('Price must be greater than 0');
      return;
    }
    setSubmitting(true);
    try {
      const { data } = await axiosInstance.post('/api/products', {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock) || 0,
      });
      setProducts((prev) => [data, ...prev]);
      setForm({ title: '', price: '', description: '', category: "men's clothing", image: '', stock: '' });
      toast.success('Product listed successfully!', { position: 'top-center', autoClose: 2500 });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add product');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this product?')) return;
    try {
      await axiosInstance.delete(`/api/products/${id}`);
      setProducts((prev) => prev.filter((p) => p._id !== id));
      toast.success('Product removed');
    } catch {
      toast.error('Failed to delete product');
    }
  };

  const totalValue = products.reduce((acc, p) => acc + p.price * p.stock, 0);
  const totalStock = products.reduce((acc, p) => acc + p.stock, 0);

  if (loading) return <Loader />;

  return (
    <div className="page">
      <h1 className="page-title">Seller Dashboard</h1>
      <p className="page-subtitle">Welcome back, {user?.name}! Manage your listed products here.</p>

      {/* Quick Stats */}
      <div className="stats-grid" style={{ marginBottom: '2rem' }}>
        <div className="stat-card" style={{ borderTop: '4px solid #4f46e5' }}>
          <div>
            <p className="stat-value">{products.length}</p>
            <p className="stat-label">Products Listed</p>
          </div>
        </div>
        <div className="stat-card" style={{ borderTop: '4px solid #10b981' }}>
          <div>
            <p className="stat-value">{totalStock}</p>
            <p className="stat-label">Total Stock Units</p>
          </div>
        </div>
        <div className="stat-card" style={{ borderTop: '4px solid #f59e0b' }}>
          <div>
            <p className="stat-value">${totalValue.toFixed(2)}</p>
            <p className="stat-label">Inventory Value</p>
          </div>
        </div>
      </div>

      <div className="seller-grid">
        {/* Add Product Form */}
        <div className="checkout-card">
          <h2 className="checkout-title">Add New Product</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Product Title</label>
              <input
                name="title"
                placeholder="e.g. Blue Cotton T-Shirt"
                value={form.title}
                onChange={handleChange}
                required
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div className="form-group">
                <label>Price ($)</label>
                <input
                  name="price" type="number" min="0" step="0.01"
                  placeholder="29.99" value={form.price} onChange={handleChange} required
                />
              </div>
              <div className="form-group">
                <label>Stock (units)</label>
                <input
                  name="stock" type="number" min="0"
                  placeholder="100" value={form.stock} onChange={handleChange}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Category</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                style={{
                  width: '100%', padding: '0.65rem 1rem',
                  border: '1.5px solid var(--border)', borderRadius: '0.625rem',
                  background: 'var(--bg)', color: 'var(--text)',
                  fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none',
                }}
              >
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>
                Image URL{' '}
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>(optional)</span>
              </label>
              <input
                name="image" type="url"
                placeholder="https://..." value={form.image} onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                name="description"
                placeholder="Describe your product..."
                value={form.description}
                onChange={handleChange}
                required
                rows={3}
                style={{
                  width: '100%', padding: '0.65rem 1rem',
                  border: '1.5px solid var(--border)', borderRadius: '0.625rem',
                  background: 'var(--bg)', color: 'var(--text)',
                  fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none',
                  resize: 'vertical',
                }}
              />
            </div>
            <button
              className="btn btn-primary"
              type="submit"
              disabled={submitting}
              style={{ width: '100%', padding: '0.75rem', fontSize: '0.95rem' }}
            >
              {submitting ? 'Listing...' : 'List Product'}
            </button>
          </form>
        </div>

        {/* My Products Table */}
        <div className="checkout-card">
          <h2 className="checkout-title">My Products ({products.length})</h2>
          {products.length === 0 ? (
            <div className="empty-state" style={{ padding: '2rem' }}>
              <span className="empty-icon">No products yet</span>
              <h3>Nothing listed</h3>
              <p>Use the form to list your first product.</p>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Category</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p._id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                          <img
                            src={p.image}
                            alt={p.title}
                            style={{
                              width: '36px', height: '36px', objectFit: 'contain',
                              borderRadius: '0.3rem', background: '#f8fafc',
                            }}
                          />
                          <span style={{ fontSize: '0.83rem' }}>
                            {p.title.length > 28 ? p.title.substring(0, 28) + '...' : p.title}
                          </span>
                        </div>
                      </td>
                      <td style={{ fontWeight: '600', color: 'var(--primary)' }}>
                        ${p.price.toFixed(2)}
                      </td>
                      <td>{p.stock}</td>
                      <td>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                          {p.category}
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn btn-danger"
                          style={{ fontSize: '0.75rem', padding: '0.3rem 0.7rem' }}
                          onClick={() => handleDelete(p._id)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;
