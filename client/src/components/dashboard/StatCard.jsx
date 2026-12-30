import { motion } from 'framer-motion';
import Card from '../ui/Card.jsx';
import Badge from '../ui/Badge.jsx';

export default function StatCard({ label, value, change }) {
  return (
    <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.16 }}>
      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{label}</span>
          <Badge color="#10b981">{change}</Badge>
        </div>
        <div style={{ fontSize: '1.75rem', fontWeight: 800 }} className="gradient-text">
          {value}
        </div>
      </Card>
    </motion.div>
  );
}

