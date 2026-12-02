import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

export default function OrderSuccess() {
  let order = null;
  try { order = JSON.parse(sessionStorage.getItem('rohtash-last-order')); } catch {}
  if (!order) return <div className="empty"><div><h1>No recent order</h1><Link className="btn btn-primary" to="/products">Continue Shopping</Link></div></div>;

  return (
    <section className="section"><div className="container" style={{ maxWidth: 760 }}>
      <div className="panel" style={{ textAlign: 'center' }}>
        <CheckCircle2 size={64} style={{ color: '#34713e', margin: '0 auto 12px' }} /><span className="eyebrow">Order Confirmed</span>
        <h1 style={{ color: 'var(--maroon)', margin: '8px 0' }}>Thank you for your order!</h1>
        <p style={{ color: '#715f57' }}>Your sweets are being prepared with care.</p>
        <div style={{ margin: '24px 0', padding: 18, borderRadius: 12, background: '#fff8ed' }}><small>Order ID</small><strong style={{ display: 'block', fontSize: 20 }}>{order.orderId}</strong></div>
        <div style={{ textAlign: 'left', display: 'grid', gap: 10 }}>{order.items.map((item) => <div key={`${item.id}-${item.weight}`} style={{ display: 'flex', justifyContent: 'space-between' }}><span>{item.name} × {item.quantity} <small>({item.weight})</small></span><strong>₹{item.price * item.quantity}</strong></div>)}</div>
        <hr style={{ border: 0, borderTop: '1px solid #eee4d6', margin: '18px 0' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 20 }}><strong>Total</strong><strong style={{ color: 'var(--maroon)' }}>₹{order.total}</strong></div>
        <div style={{ marginTop: 18, padding: 14, borderRadius: 10, background: '#f8f5ef', textAlign: 'left' }}><strong>Delivery to</strong><p style={{ margin: '6px 0 0', fontSize: 13 }}>{order.address.name}, {order.address.address}, {order.address.city}, {order.address.state} - {order.address.pin}</p></div>
        <Link className="btn btn-primary" to="/products" style={{ marginTop: 24 }}>Continue Shopping</Link>
      </div>
    </div></section>
  );
}
