import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getPublicImageUrl } from '../utils/assets';

export default function CategoryCard({ category }) {
  return (
    <Link className="category-card" to={`/products?category=${encodeURIComponent(category.name)}`}>
      <img src={getPublicImageUrl(category.image)} alt={category.name} />
      <div className="category-card-content">
        <h3>{category.name}</h3>
        <span>{category.count}</span>
      </div>
      <ArrowUpRight size={20} style={{ position: 'absolute', zIndex: 2, right: 18, bottom: 62, color: 'white' }} />
    </Link>
  );
}
