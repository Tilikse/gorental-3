import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function CustomerRegistration() {
  const { currentUser, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: currentUser?.name || '', email: currentUser?.email || '', phone: currentUser?.phone || '',
    region: '', address: '', password: '', confirmPassword: '',
  });
  const [error, setError] = useState('');
  const submit = (event) => {
    event.preventDefault();
    if (!form.name || !form.region || !form.address) return setError('Required fields are missing.');
    if (form.password && form.password !== form.confirmPassword) return setError('Passwords do not match.');
    navigate('/customer');
  };
  return (
    <section className="form-page">
      <div className="page-heading"><span className="eyebrow">Customer setup</span><h1>Complete Your Profile</h1></div>
      {error && <div className="alert error">{error}</div>}
      <form className="wide-form" onSubmit={submit}>
        <fieldset><legend>Customer Information</legend>
          <label>Full Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
          <label>Email Address<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
          <label>Phone Number<input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
          <label>Region or City<input value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })} /></label>
          <label>Residential Address<input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></label>
          <label>National ID Attachment<input type="file" accept="image/*,.pdf" /></label>
          <label>Profile Image<input type="file" accept="image/*" /></label>
        </fieldset>
        <button className="button button-primary" type="submit">Save Customer Profile</button>
      </form>
      <p className="demo-note">Demo warning: do not upload real identity documents or sensitive files.</p>
    </section>
  );
}
