import { Heart, ShoppingBag } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { addToCart } from '../redux/cartSlice';
import { useState } from 'react';
import { getPublicImageUrl } from '../utils/assets';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const [saved, setSaved] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('rohtash-wishlist') || '[]').includes(product.id);
    } catch {
      return false;
    }
  });
  const variant = product.variants[0];

  const addItem = (event) => {
    event.preventDefault();
    if (variant.stock < 1) {
      toast.error(`${product.name} is currently out of stock`);
      return;
    }
    dispatch(addToCart({
      id: product.id,
      name: product.name,
      image: product.image,
      weight: variant.weight,
      price: variant.price,
      stock: variant.stock,
      quantity: 1,
    }));
    toast.success(`${product.name} added to cart`);
  };
  const toggleWishlist = (event) => {
    event.preventDefault();
    try {
      const current = JSON.parse(localStorage.getItem('rohtash-wishlist') || '[]');
      const next = saved ? current.filter((id) => id !== product.id) : [...new Set([...current, product.id])];
      localStorage.setItem('rohtash-wishlist', JSON.stringify(next));
      setSaved(!saved);
      toast.success(saved ? 'Removed from wishlist' : 'Added to wishlist');
    } catch {
      toast.error('Unable to update wishlist');
    }
  };

  return (
    <article className="product-card">
      <div className="product-image">
        <Link className="product-image-link" to={`/product/${product.id}`} aria-label={`View ${product.name}`}>
          <img src={getPublicImageUrl(product.image)} alt={product.name} />
        </Link>
        {product.featured && <span className="product-badge">Bestseller</span>}
        <button type="button" className="icon-button wishlist" aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`} onClick={toggleWishlist}>
          <Heart size={17} fill={saved ? 'var(--maroon)' : 'none'} color={saved ? 'var(--maroon)' : 'currentColor'} />
        </button>
      </div>
      <div className="product-body">
        <div className="product-category">{product.category}</div>
        <Link to={`/product/${product.id}`}><h3 className="product-name">{product.name}</h3></Link>
        <div className="product-bottom">
          <div className="product-price">₹{variant.price} <span>/ {variant.weight}</span></div>
          <button type="button" className="icon-button" aria-label={`Add ${product.name} to cart`} onClick={addItem}>
            <ShoppingBag size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}
