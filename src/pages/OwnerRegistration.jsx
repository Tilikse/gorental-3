import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { categories } from '../data/categories';

export default function OwnerRegistration() {
  const { currentUser } = useAuth();
  const { setEquipment, addNotification } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: currentUser?.name || '', email: currentUser?.email || '', phone: currentUser?.phone || '',
    region: '', address: '', equipmentName: '', category: categories[0], description: '',
    quality: 'Good', quantity: 1, location: '', price: '', pricingType: 'Per Day',
    startDate: '', endDate: '',
  });
  const [error, setError] = useState('');
  const [profilePreview, setProfilePreview] = useState('');
  const [equipmentPreview, setEquipmentPreview] = useState('');

  const preview = (event, setter) => {
    const file = event.target.files[0];
    if (!file) return;
    if (file.size > 800000) return setError('Please use an image smaller than 800 KB for demo LocalStorage.');
    const reader = new FileReader();
    reader.onload = () => setter(reader.result);
    reader.readAsDataURL(file);
  };

  const submit = (event) => {
    event.preventDefault();
    if (!form.name || !form.region || !form.equipmentName || !form.location || !form.price) return setError('Required fields are missing.');
    const quantity = Number(form.quantity);
    setEquipment((items) => [{
      id: `eq-${Date.now()}`,
      name: form.equipmentName,
      category: form.category,
      description: form.description,
      quality: form.quality,
      quantity,
      availableQuantity: quantity,
      location: form.location,
      price: Number(form.price),
      pricingType: form.pricingType,
      ownerId: currentUser.id,
      ownerName: form.name,
      status: 'pending',
      image: equipmentPreview || 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
      profileImage: profilePreview,
      createdAt: new Date().toISOString().slice(0, 10),
    }, ...items]);
    addNotification('Equipment added', `${form.equipmentName} was added for admin approval.`, 'success');
    navigate('/owner');
  };

  return (
    <section className="form-page">
      <div className="page-heading"><span className="eyebrow">Owner setup</span><h1>Register Your Equipment</h1></div>
      {error && <div className="alert error">{error}</div>}
      <form className="wide-form" onSubmit={submit}>
        <fieldset><legend>Personal Information</legend>
          <label>Full Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
          <label>Email Address<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
          <label>Phone Number<input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
          <label>Region or City<input value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })} /></label>
          <label>Residential Address<input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></label>
          <label>Profile Image<input type="file" accept="image/*" onChange={(e) => preview(e, setProfilePreview)} /></label>
          {profilePreview && <img className="image-preview" src={profilePreview} alt="Profile preview" />}
        </fieldset>
        <fieldset><legend>Equipment Information</legend>
          <label>Equipment Name<input value={form.equipmentName} onChange={(e) => setForm({ ...form, equipmentName: e.target.value })} /></label>
          <label>Category<select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Equipment Description<textarea rows="4" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
          <label>Quality<select value={form.quality} onChange={(e) => setForm({ ...form, quality: e.target.value })}>{['Excellent', 'Good', 'Fair', 'Needs Service'].map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Quantity<input type="number" min="1" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} /></label>
          <label>Equipment Location<input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></label>
          <label>Rental Price (ETB)<input type="number" min="0" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></label>
          <label>Pricing Type<select value={form.pricingType} onChange={(e) => setForm({ ...form, pricingType: e.target.value })}>{['Per Day', 'Per Week', 'Per Month', 'Per Year'].map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Equipment Image<input type="file" accept="image/*" onChange={(e) => preview(e, setEquipmentPreview)} /></label>
          {equipmentPreview && <img className="image-preview" src={equipmentPreview} alt="Equipment preview" />}
        </fieldset>
        <button className="button button-primary" type="submit">Save Equipment Listing</button>
      </form>
    </section>
  );
}
