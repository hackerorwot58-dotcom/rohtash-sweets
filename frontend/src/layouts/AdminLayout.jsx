import { useEffect, useState } from 'react';
import { LayoutDashboard, Package, Tags, ShoppingCart, Users, LogOut } from 'lucide-react';
import { Navigate, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import toast from 'react-hot-toast';

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [access, setAccess] = useState('checking');

  useEffect(() => {
    let active = true;
    api.get('/auth/me')
      .then(({ data }) => {
        if (active) setAccess(data.user.role === 'admin' ? 'granted' : 'denied');
      })
      .catch(() => {
        if (active) setAccess('denied');
      });
    return () => { active = false; };
  }, []);

  const logout = async () => {
    try {
      await api.post('/auth/logout');
      localStorage.removeItem('rohtash-user');
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Logout request failed');
      navigate('/login');
    }
  };

  if (access === 'checking') return <div className="loading"><span className="spinner" /></div>;
  if (access !== 'granted') return <Navigate to="/login" replace state={{ from: location.pathname }} />;

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">ROHTASH ADMIN</div>
        <nav className="admin-nav">
          <NavLink to="/admin" end><LayoutDashboard size={18} /> Dashboard</NavLink>
          <NavLink to="/admin/products"><Package size={18} /> Products</NavLink>
          <NavLink to="/admin/categories"><Tags size={18} /> Categories</NavLink>
          <NavLink to="/admin/orders"><ShoppingCart size={18} /> Orders</NavLink>
          <NavLink to="/admin/customers"><Users size={18} /> Customers</NavLink>
          <button type="button" onClick={logout} style={{ display: 'flex', alignItems: 'center', gap: 10, border: 0, color: '#d9cfc6', background: 'transparent', padding: '12px 14px', cursor: 'pointer' }}><LogOut size={18} /> Logout</button>
        </nav>
      </aside>
      <div className="admin-main">
        <header className="admin-header"><strong>Administration</strong><button className="icon-button" onClick={() => navigate('/')}>RS</button></header>
        <div className="admin-content"><Outlet /></div>
      </div>
    </div>
  );
}
