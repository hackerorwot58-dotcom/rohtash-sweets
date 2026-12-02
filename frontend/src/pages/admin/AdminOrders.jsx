import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { api } from '../../services/api';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    api.get('/admin/orders')
      .then(({ data }) => { if (active) setOrders(data.orders); })
      .catch((error) => { if (active) toast.error(error.response?.data?.message || 'Unable to load orders'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);
  const update = async (id, orderStatus) => {
    try {
      const { data } = await api.patch(`/admin/orders/${id}/status`, { orderStatus });
      setOrders((items) => items.map((item) => item._id === id ? data.order : item));
      toast.success('Order status updated');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to update order status');
    }
  };
  const label = (status) => status.replaceAll('-', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
  return (
    <div><h1 style={{ marginTop: 0, color: 'var(--maroon)' }}>Orders</h1>{loading ? <div className="loading"><span className="spinner" /></div> : <div className="table-wrap"><table><thead><tr><th>Order ID</th><th>Customer</th><th>Amount</th><th>Payment</th><th>Status</th><th>Update</th></tr></thead><tbody>{orders.map((order) => <tr key={order._id}><td><strong>{order._id.slice(-8).toUpperCase()}</strong></td><td>{order.shippingAddress?.name || order.user?.name || 'Customer'}</td><td>₹{order.totalAmount}</td><td>{label(order.paymentStatus)}</td><td><span className="status">{label(order.orderStatus)}</span></td><td><select className="input" style={{ height: 38, maxWidth: 170 }} value={order.orderStatus} onChange={(event) => update(order._id, event.target.value)}><option value="confirmed">Confirmed</option><option value="preparing">Preparing</option><option value="out-for-delivery">Out for Delivery</option><option value="delivered">Delivered</option><option value="cancelled">Cancelled</option></select></td></tr>)}{!orders.length && <tr><td colSpan="6">No customer orders yet.</td></tr>}</tbody></table></div>}</div>
  );
}
