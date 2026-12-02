import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { api } from '../services/api';

export default function Login() {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const submit = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    try {
      const { data } = await api.post('/auth/login', {
        email: form.get('email'),
        password: form.get('password'),
      });
      localStorage.setItem('rohtash-user', JSON.stringify(data.user));
      toast.success('Login successful');
      navigate(data.user.role === 'admin' ? '/admin' : (location.state?.from || '/'));
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to login');
    }
  };
  return (
    <section className="section"><div className="container" style={{ maxWidth: 480 }}>
      <div className="panel"><span className="eyebrow">Welcome back</span><h1 style={{ color: 'var(--maroon)', margin: '8px 0 24px' }}>Sign in</h1>
        <form onSubmit={submit} className="form-grid" style={{ gridTemplateColumns: '1fr' }}>
          <div className="field"><label>Email</label><input className="input" type="email" name="email" required /></div>
          <div className="field"><label>Password</label><div style={{ position: 'relative' }}><input className="input" type={show ? 'text' : 'password'} name="password" required /><button type="button" onClick={() => setShow((value) => !value)} style={{ position: 'absolute', right: 12, top: 13, border: 0, background: 'transparent' }}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</button></div></div>
          <button className="btn btn-primary" type="submit" style={{ marginTop: 8 }}>Login</button>
        </form>
        <p style={{ textAlign: 'center', fontSize: 13, marginTop: 18 }}>New customer? <Link to="/register" style={{ color: 'var(--maroon)', fontWeight: 700 }}>Create an account</Link></p>
      </div>
    </div></section>
  );
}
