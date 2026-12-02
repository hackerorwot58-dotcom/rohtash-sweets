import { useMemo, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { addToCart } from '../redux/cartSlice';
import ProductCard from '../components/ProductCard';
import useCatalog from '../hooks/useCatalog';
import { getPublicImageUrl } from '../utils/assets';

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { products, loading } = useCatalog();
  const product = products.find((item) => item.id === id);
  const [variantIndex, setVariantIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const related = useMemo(() => products.filter((item) => item.category === product?.category && item.id !== id).slice(0,4), [products, product, id]);

  if (!product && loading) return <div className="loading"><span className="spinner" /></div>;
  if (!product) return <div className="empty"><div><h1>Product not found</h1><Link className="btn btn-primary" to="/products">Back to Shop</Link></div></div>;
  const variant = product.variants[variantIndex];

  const addItem = (buyNow = false) => {
    if (variant.stock < 1) {
      toast.error(`${product.name} is currently out of stock`);
      return;
    }
    dispatch(addToCart({ id: product.id, name: product.name, image: product.image, weight: variant.weight, price: variant.price, stock: variant.stock, quantity: Math.min(quantity, variant.stock) }));
    toast.success(`${product.name} added to cart`);
    if (buyNow) navigate('/checkout');
  };

  return (
    <>
      <section className="section"><div className="container product-detail-grid">
        <div style={{ borderRadius: 20, overflow: 'hidden', minHeight: 520 }}><img src={getPublicImageUrl(product.image)} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
        <div>
          <span className="eyebrow">{product.category}</span><h1 style={{ color: 'var(--maroon)', fontSize: 48, margin: '10px 0 12px' }}>{product.name}</h1>
          <h2 style={{ color: 'var(--maroon)' }}>₹{variant.price}</h2>
          <p style={{ color: '#715f57', lineHeight: 1.8 }}>{product.description}</p>
          <p style={{ fontSize: 13, color: '#806f64' }}><strong>Ingredients:</strong> {product.ingredients}</p>
          <div style={{ marginTop: 24 }}><strong>Choose Weight</strong><div style={{ display: 'flex', gap: 8, marginTop: 10 }}>{product.variants.map((item, index) => <button key={item.weight} type="button" className="btn" style={{ background: variantIndex === index ? 'var(--maroon)' : 'white', color: variantIndex === index ? 'white' : 'var(--brown)', borderColor: '#dfcdb1' }} onClick={() => { setVariantIndex(index); setQuantity((value) => Math.min(value, Math.max(item.stock, 1))); }}>{item.weight}</button>)}</div></div>
          <div style={{ marginTop: 24, display: 'flex', alignItems: 'center', gap: 16 }}><strong>Quantity</strong><div className="quantity"><button onClick={() => setQuantity((value) => Math.max(1, value - 1))}><Minus size={15} /></button><span>{quantity}</span><button disabled={quantity >= variant.stock} onClick={() => setQuantity((value) => Math.min(variant.stock, value + 1))}><Plus size={15} /></button></div></div>
          <p style={{ color: variant.stock > 0 ? '#34713e' : '#a32929', fontSize: 13 }}>{variant.stock > 0 ? `${variant.stock} available • Freshly prepared` : 'Currently out of stock'}</p>
          <div style={{ display: 'flex', gap: 10, marginTop: 22 }}><button className="btn btn-primary" disabled={variant.stock < 1} onClick={() => addItem(false)}><ShoppingBag size={17} /> Add to Cart</button><button className="btn btn-saffron" disabled={variant.stock < 1} onClick={() => addItem(true)}>Buy Now</button></div>
        </div>
      </div></section>
      {related.length > 0 && <section className="section" style={{ background: 'white' }}><div className="container"><h2 className="section-title">You may also like</h2><div className="card-grid">{related.map((item) => <ProductCard key={item.id} product={item} />)}</div></div></section>}
    </>
  );
}
