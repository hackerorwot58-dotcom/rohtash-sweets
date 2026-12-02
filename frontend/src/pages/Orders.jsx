import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';

const formatStatus = (status) => status.replaceAll('-', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [retryCount, setRetryCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    api.get('/orders/my-orders')
      .then(({ data }) => { if (active) setOrders(data.orders); })
      .catch((error) => {
        if (!active) return;
        if (error.response?.status === 401) {
          navigate('/login', { state: { from: '/orders' }, replace: true });
        } else {
          setLoadError(error.response?.data?.message || 'Unable to load your orders');
        }
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [navigate, retryCount]);

  return (
    <section className="section"><div className="container">
      <h1 className="section-title">Your Orders</h1>
      {loading ? <div className="loading"><span className="spinner" /></div> : loadError ? (
        <div className="panel" role="alert" style={{ textAlign: 'center' }}>
          <h2>We could not load your orders</h2>
          <p>{loadError}</p>
          <button className="btn btn-primary" type="button" onClick={() => { setLoadError(''); setLoading(true); setRetryCount((count) => count + 1); }}>Try again</button>
        </div>
      ) : orders.length ? (
        <div style={{ display: 'grid', gap: 16 }}>
          {orders.map((order) => <article className="panel" key={order._id}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', marginBottom: 14 }}>
              <div><strong>Order #{order._id.slice(-8).toUpperCase()}</strong><div style={{ color: '#806f64', fontSize: 12, marginTop: 4 }}>{new Date(order.createdAt).toLocaleDateString()}</div></div>
              <span className="status">{formatStatus(order.orderStatus)}</span>
            </div>
            {order.orderItems.map((item, index) => <div key={`${item.product}-${item.weight}-${index}`} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, padding: '9px 0', borderTop: '1px solid #eee4d6', fontSize: 14 }}>
              <span>{item.name} · {item.weight} × {item.quantity}</span><strong>₹{item.price * item.quantity}</strong>
            </div>)}
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #eee4d6', marginTop: 4, paddingTop: 12 }}><span>Total</span><strong style={{ color: 'var(--maroon)' }}>₹{order.totalAmount}</strong></div>
          </article>)}
        </div>
      ) : <div className="panel" style={{ textAlign: 'center' }}><h2>No orders yet</h2><p style={{ marginBottom: 18 }}>Your future sweet orders will appear here.</p><Link className="btn btn-primary" to="/products">Browse Sweets</Link></div>}
    </div></section>
  );
}
