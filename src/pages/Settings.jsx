import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

export default function Settings() {
  const { currentUser } = useAuth();
  const { settings, setSettings, addNotification } = useApp();
  const [form, setForm] = useState({ ...settings, name: currentUser?.name || '', phone: currentUser?.phone || '' });
  const save = (event) => {
    event.preventDefault();
    setSettings({ platformName: form.platformName, description: form.description, contactEmail: form.contactEmail, contactPhone: form.contactPhone, currency: form.currency, language: form.language });
    addNotification('Settings saved', 'Demo platform settings were updated.', 'success');
  };
  return (
    <section className="form-page">
      <div className="page-heading"><span className="eyebrow">Preferences</span><h1>Settings</h1></div>
      <form className="wide-form" onSubmit={save}>
        <fieldset><legend>Platform Settings</legend>
          <label>Platform Name<input value={form.platformName} onChange={(e) => setForm({ ...form, platformName: e.target.value })} /></label>
          <label>Description<textarea rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
          <label>Contact Email<input type="email" value={form.contactEmail} onChange={(e) => setForm({ ...form, contactEmail: e.target.value })} /></label>
          <label>Contact Phone<input value={form.contactPhone} onChange={(e) => setForm({ ...form, contactPhone: e.target.value })} /></label>
          <label>Currency<select value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })}><option>ETB</option><option>USD</option></select></label>
          <label>Language<select value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })}><option>English</option><option>Amharic</option></select></label>
        </fieldset>
        <fieldset><legend>Account and Notifications</legend>
          <label>Update Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
          <label>Update Phone<input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
          <label className="check-label"><input type="checkbox" defaultChecked /> Rental request notifications</label>
          <label className="check-label"><input type="checkbox" defaultChecked /> Message notifications</label>
          <label className="check-label"><input type="checkbox" defaultChecked /> Rental status notifications</label>
          <label className="check-label"><input type="checkbox" /> Return date reminders</label>
        </fieldset>
        <button className="button button-primary" type="submit">Save Settings</button>
      </form>
    </section>
  );
}
