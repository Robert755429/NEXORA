import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Search } from 'lucide-react';
import { marketplaceApi } from '../../api/marketplaceApi.js';
import { MARKETPLACE_CATEGORIES } from '../../config/constants.js';
import { formatPrice } from '../../utils/formatters.js';
import { useDebounce } from '../../hooks/useDebounce.js';
import { useToast } from '../../hooks/useToast.js';
import Card from '../../components/ui/Card.jsx';
import Badge from '../../components/ui/Badge.jsx';

export default function MarketplacePage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tutti');
  const debouncedSearch = useDebounce(search, 250);
  const { addToast } = useToast();

  const loadProducts = async () => {
    try {
      const res = await marketplaceApi.getProducts({ search: debouncedSearch, category });
      setProducts(res.products || []);
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  useEffect(() => {
    loadProducts();
  }, [debouncedSearch, category]);

  const handleFavorite = async (id) => {
    try {
      await marketplaceApi.toggleFavorite(id);
      loadProducts();
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  return (
    <div style={{ display: 'grid', gap: '20px' }}>
      <div>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>NEXORA Marketplace</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Risorse, UI kit, template e pacchetti AI pronti all’uso.
        </p>
      </div>

      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1, minWidth: '220px' }}>
          <Search size={16} color="var(--text-muted)" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cerca prodotti..."
            style={{
              width: '100%',
              padding: '10px 12px',
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(15, 10, 28, 0.72)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)'
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {MARKETPLACE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={category === cat ? 'btn-primary' : 'btn-ghost'}
              style={{ padding: '8px 14px', fontSize: '0.84rem' }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
        {products.map((prd) => (
          <Card key={prd.id} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <Badge>{prd.category}</Badge>
                <button
                  onClick={() => handleFavorite(prd.id)}
                  className="btn-ghost"
                  style={{ padding: '6px 10px' }}
                  aria-label="Preferito"
                >
                  <Heart size={15} color={prd.isFavorite ? '#f43f5e' : 'currentColor'} />
                </button>
              </div>
              <Link to={`/marketplace/${prd.id}`}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '6px' }}>{prd.title}</h3>
              </Link>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{prd.description}</p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '10px', borderTop: '1px solid var(--border-subtle)' }}>
              <span style={{ fontWeight: 800, fontSize: '1.05rem' }}>{formatPrice(prd.price)}</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>★ {prd.rating}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
