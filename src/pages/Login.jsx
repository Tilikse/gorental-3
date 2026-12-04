import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { initialData } from '../data/initialData';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ email: '', password: '', remember: false });
  const [error, setError] = useState('');
  const [resetEmail, setResetEmail] = useState('');
  const [resetOpen, setResetOpen] = useState(false);
  const [message, setMessage] = useState('');

  const submit = (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    if (!form.email || !form.password) return setError('Email address and password are required.');
    const user = login(form.email, form.password, form.remember);
    if (!user) return setError('Invalid demo credentials or inactive account.');
    if (user.role === 'admin') navigate('/admin');
    else if (user.role === 'owner') navigate('/owner');
    else if (user.role === 'customer') navigate('/customer');
    else navigate('/role-selection');
  };

  const submitReset = (event) => {
    event.preventDefault();
    setMessage('');
    if (!resetEmail) return setError('Enter the email address for the account.');
    const users = JSON.parse(localStorage.getItem('gorental_users') || 'null') || initialData.users;
    const exists = users.some((item) => item.email.toLowerCase() === resetEmail.trim().toLowerCase());
    if (!exists) return setError('No demo account exists with this email.');
    setError('');
    setMessage('Password reset request submitted successfully.');
  };

  return (
    <section className="auth-layout">
      <div className="auth-panel">
        <img src="/logo.svg" alt="GoRental" />
        <h1>Welcome back</h1>
        <p className="login-status"><span></span> Demo Login: Active</p>
        <p>Use the same email and password you entered when creating your account.</p>
        {error && <div className="alert error">{error}</div>}
        {message && <div className="alert">{message}</div>}
        <form className="form" onSubmit={submit}>
          <label>Email Address<input type="email" required autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
          <label>Password<div className="password-input"><input type={show ? 'text' : 'password'} required autoComplete="current-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /><button type="button" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(!show)}>{show ? <EyeOff /> : <Eye />}</button></div></label>
          <div className="form-options"><label><input type="checkbox" checked={form.remember} onChange={(e) => setForm({ ...form, remember: e.target.checked })} /> Remember Me</label><button type="button" className="link-button" onClick={() => { setResetOpen(!resetOpen); setError(''); setMessage(''); }}>Forgot Password?</button></div>
          <button className="button button-primary" type="submit">Login</button>
        </form>
        {resetOpen && (
          <form className="form reset-form" onSubmit={submitReset}>
            <label>Reset Email Address<input type="email" required value={resetEmail} onChange={(e) => setResetEmail(e.target.value)} /></label>
            <button className="button button-outline" type="submit">Request Demo Reset</button>
          </form>
        )}
        <p className="auth-switch">No account? <Link to="/register">Create Account</Link></p>
      </div>
    </section>
  );
}
