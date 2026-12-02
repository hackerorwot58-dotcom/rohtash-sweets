import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { api } from '../services/api';

export default function Register() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const submit = async (values) => {
    try {
      await api.post('/auth/register', values);
      toast.success('Account created successfully');
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to create account');
    }
  };

  return (
    <section className="section"><div className="container" style={{ maxWidth: 520 }}>
      <div className="panel"><span className="eyebrow">Join the family</span><h1 style={{ color: 'var(--maroon)', margin: '8px 0 24px' }}>Create Account</h1>
        <form onSubmit={handleSubmit(submit)} className="form-grid" style={{ gridTemplateColumns: '1fr' }}>
          <div className="field"><label>Full name</label><input className="input" {...register('name', { required: 'Name is required' })} />{errors.name && <small style={{ color: '#a32929' }}>{errors.name.message}</small>}</div>
          <div className="field"><label>Email</label><input className="input" type="email" {...register('email', { required: 'Email is required' })} />{errors.email && <small style={{ color: '#a32929' }}>{errors.email.message}</small>}</div>
          <div className="field"><label>Mobile number</label><input className="input" {...register('phone', { required: 'Mobile number is required', pattern: { value: /^[6-9]\d{9}$/, message: 'Enter a valid 10-digit number' } })} />{errors.phone && <small style={{ color: '#a32929' }}>{errors.phone.message}</small>}</div>
          <div className="field"><label>Password</label><input className="input" type="password" {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Use at least 6 characters' } })} />{errors.password && <small style={{ color: '#a32929' }}>{errors.password.message}</small>}</div>
          <div className="field"><label>Confirm password</label><input className="input" type="password" {...register('confirmPassword', { validate: (value, values) => value === values.password || 'Passwords do not match' })} />{errors.confirmPassword && <small style={{ color: '#a32929' }}>{errors.confirmPassword.message}</small>}</div>
          <button className="btn btn-primary" type="submit">Create Account</button>
        </form>
        <p style={{ textAlign: 'center', fontSize: 13, marginTop: 18 }}>Already have an account? <Link to="/login" style={{ color: 'var(--maroon)', fontWeight: 700 }}>Login</Link></p>
      </div>
    </div></section>
  );
}
