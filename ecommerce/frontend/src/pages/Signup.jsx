import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axiosInstance from '../api/axiosInstance';
import { toast } from 'react-toastify';

const Signup = () => {
  const { login }    = useAuth();
  const navigate     = useNavigate();
  const [form, setForm]       = useState({ name: '', email: '', password: '', role: 'user' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters.', { position: 'top-center' });
      return;
    }
    setLoading(true);
    try {
      const { data } = await axiosInstance.post('/api/auth/register', form);
      login(data);
      toast.success('Account created! Happy shopping.', { position: 'top-center', autoClose: 2500 });
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Signup failed. Try again.', {
        position: 'top-center',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <h1 className="form-title">Create Account</h1>
        <p className="form-subtitle">Join ShopEase today — it's free!</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="signup-name">Full Name</label>
            <input
              id="signup-name"
              type="text"
              name="name"
              placeholder="John Doe"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Role Selector */}
          <div className="form-group">
            <label htmlFor="signup-role">I want to</label>
            <select
              id="signup-role"
              name="role"
              value={form.role}
              onChange={handleChange}
              style={{
                width: '100%', padding: '0.65rem 1rem',
                border: '1.5px solid var(--border)', borderRadius: '0.625rem',
                background: 'var(--bg)', color: 'var(--text)',
                fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none',
              }}
            >
              <option value="user">Shop — Buy products</option>
              <option value="seller">Sell — List my products</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="signup-email">Email Address</label>
            <input
              id="signup-email"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              type="password"
              name="password"
              placeholder="Minimum 6 characters"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            id="signup-submit"
            className="btn btn-primary"
            type="submit"
            disabled={loading}
            style={{ width: '100%', padding: '0.75rem', marginTop: '0.5rem', fontSize: '0.95rem' }}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <div className="form-footer">
          Already have an account?{' '}<Link to="/login">Login here</Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
