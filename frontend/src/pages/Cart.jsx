import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { removeFromCart, updateQuantity } from '../redux/cartSlice';
import { getPublicImageUrl } from '../utils/assets';

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = subtotal === 0 || subtotal >= 999 ? 0 : 75;

  if (!items.length) return <section className="container empty"><div><ShoppingBag size={46} style={{ margin: '0 auto 16px', color: 'var(--gold)' }} /><h1>Your cart is empty</h1><p>Discover freshly prepared sweets for every celebration.</p><Link className="btn btn-primary" to="/products">Continue Shopping</Link></div></section>;

  return (
    <section className="section"><div className="container">
      <h1 className="section-title">Your Shopping Cart</h1>
      <div className="cart-layout">
        <div className="panel">
          {items.map((item) => (
            <div className="cart-row" key={`${item.id}-${item.weight}`}>
              <img src={getPublicImageUrl(item.image)} alt={item.name} style={{ width: 80, height: 80, borderRadius: 10, objectFit: 'cover' }} />
              <div><strong>{item.name}</strong><div style={{ color: '#806f64', fontSize: 12, marginTop: 5 }}>{item.weight}</div></div>
              <div className="quantity"><button onClick={() => dispatch(updateQuantity({ id: item.id, weight: item.weight, quantity: item.quantity - 1 }))}><Minus size={14} /></button><span>{item.quantity}</span><button disabled={item.stock && item.quantity >= item.stock} onClick={() => dispatch(updateQuantity({ id: item.id, weight: item.weight, quantity: item.quantity + 1 }))}><Plus size={14} /></button></div>
              <strong style={{ color: 'var(--maroon)' }}>₹{item.price * item.quantity}</strong>
              <button className="icon-button" onClick={() => dispatch(removeFromCart({ id: item.id, weight: item.weight }))} aria-label={`Remove ${item.name}`}><Trash2 size={16} /></button>
            </div>
          ))}
          <Link className="btn btn-secondary" to="/products" style={{ marginTop: 18 }}>Continue Shopping</Link>
        </div>
        <aside className="panel" style={{ height: 'fit-content' }}>
          <h2 style={{ marginTop: 0 }}>Order Summary</h2>
          <div style={{ display: 'grid', gap: 12, fontSize: 14 }}><div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Subtotal</span><strong>₹{subtotal}</strong></div><div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Delivery</span><strong>{delivery ? `₹${delivery}` : 'Free'}</strong></div><hr style={{ border: 0, borderTop: '1px solid #eee4d6', width: '100%' }} /><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18 }}><strong>Total</strong><strong style={{ color: 'var(--maroon)' }}>₹{subtotal + delivery}</strong></div></div>
          <Link className="btn btn-primary" to="/checkout" style={{ width: '100%', marginTop: 20 }}>Proceed to Checkout</Link>
          {subtotal < 999 && <p style={{ color: '#806f64', fontSize: 12, textAlign: 'center' }}>Add ₹{999 - subtotal} more for free delivery</p>}
        </aside>
      </div>
    </div></section>
  );
}
