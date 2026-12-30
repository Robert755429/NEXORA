import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Heart } from 'lucide-react';
import { marketplaceApi } from '../../api/marketplaceApi.js';
import { formatPrice } from '../../utils/formatters.js';
import { ROUTES } from '../../config/routes.js';
import Card from '../../components/ui/Card.jsx';
import Badge from '../../components/ui/Badge.jsx';
import Button from '../../components/ui/Button.jsx';

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    marketplaceApi.getById(id).then((res) => setProduct(res.product)).catch(() => setProduct(null));
  }, [id]);

  if (!product) {
    return (
      <Card>
        <p style={{ marginBottom: '12px' }}>Prodotto non trovato.</p>
        <Link to={ROUTES.MARKETPLACE} className="btn-ghost">
          <ArrowLeft size={15} />
          <span>Torna al Marketplace</span>
        </Link>
      </Card>
    );
  }

  return (
    <div style={{ maxWidth: '680px', display: 'grid', gap: '16px' }}>
      <Link to={ROUTES.MARKETPLACE} className="btn-ghost" style={{ width: 'fit-content' }}>
        <ArrowLeft size={15} />
        <span>Torna al Marketplace</span>
      </Link>

      <Card style={{ display: 'grid', gap: '14px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Badge>{product.category}</Badge>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>★ {product.rating}</span>
        </div>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>{product.title}</h1>
        <p style={{ color: 'var(--text-secondary)' }}>{product.description}</p>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Autore: {product.seller}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
          <span style={{ fontSize: '1.4rem', fontWeight: 800 }}>{formatPrice(product.price)}</span>
          <Button>
            <Heart size={16} />
            <span>Aggiungi ai preferiti</span>
          </Button>
        </div>
      </Card>
    </div>
  );
}
