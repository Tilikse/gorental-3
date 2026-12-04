import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { isValidEmail, isStrongPassword } from '../utils/validation';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');

  const submit = (event) => {
    event.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.password) return setError('All fields are required.');
    if (!isValidEmail(form.email)) return setError('Enter a valid email address.');
    if (!isStrongPassword(form.password)) return setError('Password must be 8+ characters with a capital letter and number.');
    if (form.password !== form.confirmPassword) return setError('Passwords do not match.');
    try {
      register({ name: form.name, email: form.email, phone: form.phone, password: form.password, role: 'customer' });
      navigate('/role-selection');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="auth-layout">
      <div className="auth-panel">
        <img src="/logo.svg" alt="GoRental" />
        <h1>Create your account</h1>
        <p>Join GoRental as a demo user.</p>
        {error && <div className="alert error">{error}</div>}
        <form className="form" onSubmit={submit}>
          <label>Full Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
          <label>Email Address<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
          <label>Phone Number<input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
          <label>Password<div className="password-input"><input type={show ? 'text' : 'password'} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /><button type="button" onClick={() => setShow(!show)}>{show ? <EyeOff /> : <Eye />}</button></div></label>
          <label>Confirm Password<input type={show ? 'text' : 'password'} value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} /></label>
          <button className="button button-primary" type="submit">Create Account</button>
        </form>
        <p className="auth-switch">Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </section>
  );
}
