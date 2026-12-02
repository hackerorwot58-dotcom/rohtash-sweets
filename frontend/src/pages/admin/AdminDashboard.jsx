import { useEffect, useState } from 'react';
import { IndianRupee, Package, ShoppingBag, Users } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../services/api';

export default function AdminDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/dashboard')
      .then(({ data }) => setDashboard(data))
      .catch((error) => toast.error(error.response?.data?.message || 'Unable to load dashboard'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading"><span className="spinner" /></div>;
  const stats = [
    ['Total Products', dashboard?.stats.products ?? 0, <Package key="products" />],
    ['Total Orders', dashboard?.stats.orders ?? 0, <ShoppingBag key="orders" />],
    ['Total Customers', dashboard?.stats.customers ?? 0, <Users key="customers" />],
    ['Total Revenue', `₹${dashboard?.stats.revenue ?? 0}`, <IndianRupee key="revenue" />],
  ];

  return (
    <div>
      <h1 style={{ marginTop: 0, color: 'var(--maroon)' }}>Dashboard</h1>
      <div className="stats-grid">{stats.map(([label, value, icon]) => <article className="stat-card" key={label}><div style={{ color: 'var(--gold)' }}>{icon}</div><span>{label}</span><strong>{value}</strong></article>)}</div>
      <div className="table-wrap"><table><thead><tr><th>Order</th><th>Customer</th><th>Amount</th><th>Status</th></tr></thead><tbody>
        {(dashboard?.recentOrders || []).map((order) => <tr key={order._id}><td><strong>{order._id.slice(-8).toUpperCase()}</strong></td><td>{order.shippingAddress?.name || order.user?.name || 'Customer'}</td><td>₹{order.totalAmount}</td><td><span className="status">{order.orderStatus.replaceAll('-', ' ')}</span></td></tr>)}
        {!dashboard?.recentOrders?.length && <tr><td colSpan="4">No orders have been placed yet.</td></tr>}
      </tbody></table></div>
    </div>
  );
}
