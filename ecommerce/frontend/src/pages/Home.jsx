import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';

const CATEGORIES = [
  'all',
  "men's clothing",
  "women's clothing",
  'electronics',
  'jewelery',
];

// Reshape a seller product so it has the same fields as a FakeStore product
const normalizeSeller = (p) => ({
  id:              p._id,           // use MongoDB _id as the card key
  title:           p.title,
  price:           p.price,
  image:           p.image,
  category:        p.category,
  description:     p.description,
  stock:           p.stock,
  sellerName:      p.seller?.name || 'Seller',
  isSellerProduct: true,            // flag so the card knows not to link to FakeStore
  rating:          { rate: 0, count: 0 },
});

const Home = ({ search }) => {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState('');
  const [category, setCategory]       = useState('all');
  const [sort, setSort]               = useState('default');

  useEffect(() => {
    const fetchAll = async () => {
      try {
        // Fetch both sources in parallel
        const [fakeRes, sellerRes] = await Promise.all([
          fetch('https://fakestoreapi.com/products'),
          fetch('http://localhost:5000/api/products'),
        ]);

        if (!fakeRes.ok) throw new Error('Failed to fetch products');

        const fakeData   = await fakeRes.json();
        const sellerData = sellerRes.ok ? await sellerRes.json() : [];

        // Merge: FakeStore products first, then seller products normalized to same shape
        setAllProducts([...fakeData, ...sellerData.map(normalizeSeller)]);
      } catch {
        setError('Failed to load products. Please check your connection.');
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  // Apply category filter → text search → sort — all on the merged list
  const filtered = allProducts
    .filter((p) => category === 'all' || p.category === category)
    .filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === 'low')  return a.price - b.price;
      if (sort === 'high') return b.price - a.price;
      return 0;
    });

  if (loading) return <Loader />;
  if (error)   return <p className="error-msg">{error}</p>;

  return (
    <>
      {/* Filter Bar */}
      <div className="filter-bar">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`category-chip ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat === 'all' ? 'All' : cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}

        <select
          className="sort-select"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="Sort products"
        >
          <option value="default">Sort: Featured</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      {/* Unified product grid */}
      <div className="page">
        {filtered.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">No results</span>
            <h3>No products found</h3>
            <p>Try a different search term or category</p>
          </div>
        ) : (
          <div className="product-grid">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Home;
