import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

const ROLE_COLORS = {
  admin:  { bg: '#fef3c7', color: '#92400e' },
  seller: { bg: '#d1fae5', color: '#065f46' },
  user:   { bg: '#e0e7ff', color: '#3730a3' },
};

const Navbar = ({ search, setSearch }) => {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const roleStyle = user ? ROLE_COLORS[user.role] || ROLE_COLORS.user : null;

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <Link to="/" className="nav-logo">
          Shop<span>Ease</span>
        </Link>

        {/* Search Input */}
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search products"
          />
        </div>

        {/* Actions */}
        <div className="nav-actions">
          {/* Dark / Light mode toggle */}
          <button
            className="icon-btn theme-btn"
            onClick={toggleTheme}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle theme"
          >
            {isDark ? 'Light' : 'Dark'}
          </button>

          {/* Cart text link with item count badge */}
          <Link to="/cart" className="icon-btn" title="Cart" aria-label="Go to cart">
            Cart
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </Link>

          {/* Logged-in state */}
          {user ? (
            <>
              <span
                className="role-badge"
                style={{ background: roleStyle.bg, color: roleStyle.color }}
              >
                {user.role}
              </span>

              {user.role === 'admin' && (
                <Link to="/admin" className="btn btn-outline" style={{ fontSize: '0.8rem' }}>
                  Admin Panel
                </Link>
              )}
              {user.role === 'seller' && (
                <Link to="/seller" className="btn btn-outline" style={{ fontSize: '0.8rem' }}>
                  Dashboard
                </Link>
              )}
              {user.role === 'user' && (
                <Link to="/orders" className="btn btn-outline" style={{ fontSize: '0.8rem' }}>
                  My Orders
                </Link>
              )}

              <span className="nav-user">Hi, {user.name.split(' ')[0]}</span>
              <button className="btn btn-outline" onClick={handleLogout} style={{ fontSize: '0.8rem' }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline">Login</Link>
              <Link to="/signup" className="btn btn-primary">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
