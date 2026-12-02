import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { clearCart } from '../redux/cartSlice';
import { api } from '../services/api';

export default function Checkout() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = subtotal === 0 || subtotal >= 999 ? 0 : 75;

  useEffect(() => {
    api.get('/auth/me')
      .then(() => setAuthenticated(true))
      .catch(() => setAuthenticated(false))
      .finally(() => setCheckingAuth(false));
  }, []);

  const submit = async (data) => {
    if (!items.length) { toast.error('Your cart is empty'); return; }
    if (!authenticated) {
      toast.error('Please log in before placing your order');
      navigate('/login', { state: { from: '/checkout' } });
      return;
    }

    setSubmitting(true);
    try {
      const { data: response } = await api.post('/orders', {
        orderItems: items.map((item) => ({ product: item.id, weight: item.weight, quantity: item.quantity })),
        shippingAddress: {
          name: data.name,
          email: data.email,
          phone: data.phone,
          address: data.address,
          city: data.city,
          state: data.state,
          pinCode: data.pin,
        },
        paymentMethod: 'cod',
      });
      sessionStorage.setItem('rohtash-last-order', JSON.stringify({
        ...response.order,
        orderId: response.order._id,
        items: response.order.orderItems,
        total: response.order.totalAmount,
        address: { ...response.order.shippingAddress, pin: response.order.shippingAddress.pinCode },
      }));
      dispatch(clearCart());
      toast.success('Order placed successfully');
      navigate('/order-success');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to place order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (checkingAuth) return <div className="loading"><span className="spinner" /></div>;
  if (!authenticated) return (
    <section className="section"><div className="container" style={{ maxWidth: 620 }}>
      <div className="panel" style={{ textAlign: 'center' }}>
        <h1 style={{ color: 'var(--maroon)' }}>Sign in to checkout</h1>
        <p style={{ color: '#715f57', marginBottom: 20 }}>Your cart will be saved while you sign in. Orders are securely stored with your account.</p>
        <Link className="btn btn-primary" to="/login" state={{ from: '/checkout' }}>Login to Continue</Link>
      </div>
    </div></section>
  );

  return (
    <section className="section"><div className="container">
      <h1 className="section-title">Checkout</h1>
      <form onSubmit={handleSubmit(submit)} className="checkout-grid">
        <div className="panel">
          <h2>Delivery Details</h2>
          <div className="form-grid">
            <div className="field"><label>Full name</label><input className="input" {...register('name', { required: 'Name is required' })} />{errors.name && <small style={{ color: '#a32929' }}>{errors.name.message}</small>}</div>
            <div className="field"><label>Email</label><input className="input" type="email" {...register('email', { required: 'Email is required' })} />{errors.email && <small style={{ color: '#a32929' }}>{errors.email.message}</small>}</div>
            <div className="field"><label>Mobile number</label><input className="input" inputMode="numeric" {...register('phone', { required: 'Mobile number is required', pattern: { value: /^[6-9]\d{9}$/, message: 'Enter a valid 10-digit number' } })} />{errors.phone && <small style={{ color: '#a32929' }}>{errors.phone.message}</small>}</div>
            <div className="field"><label>PIN code</label><input className="input" inputMode="numeric" {...register('pin', { required: 'PIN code is required', pattern: { value: /^\d{6}$/, message: 'Enter a valid 6-digit PIN code' } })} />{errors.pin && <small style={{ color: '#a32929' }}>{errors.pin.message}</small>}</div>
            <div className="field field-full"><label>Full address</label><textarea className="input" {...register('address', { required: 'Address is required' })} />{errors.address && <small style={{ color: '#a32929' }}>{errors.address.message}</small>}</div>
            <div className="field"><label>City</label><input className="input" {...register('city', { required: 'City is required' })} />{errors.city && <small style={{ color: '#a32929' }}>{errors.city.message}</small>}</div>
            <div className="field"><label>State</label><input className="input" {...register('state', { required: 'State is required' })} />{errors.state && <small style={{ color: '#a32929' }}>{errors.state.message}</small>}</div>
          </div>
          <h3 style={{ marginTop: 26 }}>Payment Method</h3>
          <div style={{ display: 'grid', gap: 4, padding: 14, border: '1px solid #dfcdb1', borderRadius: 10 }}>
            <strong>Cash on Delivery</strong>
            <small style={{ color: '#806f64' }}>Pay when your order arrives.</small>
          </div>
        </div>
        <aside className="panel" style={{ height: 'fit-content' }}>
          <h2>Order Summary</h2>
          {items.map((item) => <div key={`${item.id}-${item.weight}`} style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 12, fontSize: 13 }}><span>{item.name} × {item.quantity}<br /><small>{item.weight}</small></span><strong>₹{item.price * item.quantity}</strong></div>)}
          <hr style={{ border: 0, borderTop: '1px solid #eee4d6' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}><span>Subtotal</span><strong>₹{subtotal}</strong></div><div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}><span>Delivery</span><strong>{delivery ? `₹${delivery}` : 'Free'}</strong></div><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 18 }}><strong>Total</strong><strong style={{ color: 'var(--maroon)' }}>₹{subtotal + delivery}</strong></div>
          <button className="btn btn-primary" type="submit" disabled={submitting || !items.length} style={{ width: '100%', marginTop: 20, opacity: submitting || !items.length ? .65 : 1 }}>{submitting ? 'Placing Order…' : 'Place Order'}</button>
        </aside>
      </form>
    </div></section>
  );
}
