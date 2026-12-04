import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { MapPin, Star, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { calculateRentalPrice } from '../utils/priceCalculator';

export default function EquipmentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { equipment, requests, addRequest, addNotification } = useApp();
  const { currentUser } = useAuth();
  const item = equipment.find((entry) => entry.id === id);
  const [form, setForm] = useState({ startDate: '', endDate: '', quantity: 1, note: '' });
  const [message, setMessage] = useState('');

  if (!item) return <div className="empty-state"><h1>Equipment not found</h1></div>;
  const total = calculateRentalPrice(item.price, form.startDate, form.endDate, item.pricingType);

  const submit = (event) => {
    event.preventDefault();
    if (!currentUser) return navigate('/login');
    if (!form.startDate || !form.endDate) return setMessage('Select start and end dates.');
    if (new Date(form.endDate) < new Date(form.startDate)) return setMessage('End date must be after start date.');
    if (Number(form.quantity) > item.availableQuantity) return setMessage('Requested quantity exceeds available quantity.');
    const conflict = requests.some((request) => request.equipmentId === item.id &&
      ['pending', 'accepted', 'active'].includes(request.status) &&
      form.startDate <= request.endDate && form.endDate >= request.startDate);
    if (conflict) return setMessage('These dates conflict with another demo reservation.');
    addRequest({ equipmentId: item.id, equipmentName: item.name, ownerId: item.ownerId, customerId: currentUser.id, customerName: currentUser.name, ...form, quantity: Number(form.quantity), total });
    addNotification('New rental request', `A request was sent for ${item.name}.`, 'info');
    setMessage('Rental request sent successfully.');
  };

  return (
    <section className="details-layout">
      <div className="details-gallery"><img src={item.image} alt={item.name} /></div>
      <div className="details-info">
        <p className="category">{item.category}</p>
        <h1>{item.name}</h1>
        <p className="location"><MapPin size={17} /> {item.location}</p>
        <p className="quality"><Star size={17} /> {item.quality} quality</p>
        <p>{item.description}</p>
        <div className="owner-card"><ShieldCheck /><div><small>Demo owner</small><strong>{item.ownerName}</strong></div></div>
        <h2>{item.price.toLocaleString()} ETB <small>/ {item.pricingType.replace('Per ', '').toLowerCase()}</small></h2>
        <p><strong>{item.availableQuantity}</strong> of {item.quantity} currently available</p>
      </div>
      <aside className="rental-card">
        <h2>Request Rental</h2>
        {message && <div className="alert">{message}</div>}
        <form className="form" onSubmit={submit}>
          <label>Start Date<input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} /></label>
          <label>Expected Return<input type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} /></label>
          <label>Quantity<input type="number" min="1" max={item.availableQuantity} value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} /></label>
          <label>Additional Information<textarea rows="3" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} /></label>
          <div className="total-row"><span>Estimated Total</span><strong>{total.toLocaleString()} ETB</strong></div>
          <button className="button button-primary" type="submit">Send Rental Request</button>
        </form>
      </aside>
    </section>
  );
}
