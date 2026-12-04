import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

export default function OwnerDashboard() {
  const { currentUser } = useAuth();
  const { equipment, setEquipment, requests, updateRequest, addNotification } = useApp();
  const [editId, setEditId] = useState(null);
  const [price, setPrice] = useState('');
  const ownerEquipment = equipment.filter((item) => item.ownerId === currentUser.id);
  const ownerRequests = requests.filter((item) => item.ownerId === currentUser.id);
  const stats = [
    ['Total Equipment', ownerEquipment.length],
    ['Available', ownerEquipment.reduce((sum, item) => sum + item.availableQuantity, 0)],
    ['Pending Requests', ownerRequests.filter((item) => item.status === 'pending').length],
    ['Accepted', ownerRequests.filter((item) => item.status === 'accepted').length],
  ];

  const deleteEquipment = (id) => {
    if (!window.confirm('Delete this demo equipment listing?')) return;
    setEquipment((items) => items.filter((item) => item.id !== id));
  };

  const savePrice = (item) => {
    setEquipment((items) => items.map((entry) => entry.id === item.id ? { ...entry, price: Number(price) || entry.price } : entry));
    setEditId(null);
  };

  const changeStatus = (request, status) => {
    updateRequest(request.id, status);
    addNotification(`Request ${status}`, `${request.equipmentName} request is now ${status}.`, status === 'accepted' ? 'success' : 'info');
  };

  return (
    <section className="dashboard section">
      <div className="dashboard-heading"><div><span className="eyebrow">Owner dashboard</span><h1>Welcome, {currentUser.name}</h1></div><Link className="button button-primary" to="/owner/register">Add Equipment</Link></div>
      <div className="stats-grid">{stats.map(([label, value]) => <article className="stat-card" key={label}><strong>{value}</strong><span>{label}</span></article>)}</div>
      <div className="dashboard-grid">
        <section className="panel"><h2>My Equipment</h2>
          {ownerEquipment.length ? <div className="table-wrap"><table><thead><tr><th>Equipment</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead><tbody>{ownerEquipment.map((item) => <tr key={item.id}><td>{item.name}</td><td>{editId === item.id ? <input className="table-input" type="number" value={price} onChange={(e) => setPrice(e.target.value)} /> : `${item.price} ETB`}</td><td><span className={`badge ${item.status}`}>{item.status}</span></td><td><button type="button" className="text-button" onClick={() => { setEditId(item.id); setPrice(item.price); }}>Edit</button>{editId === item.id && <button type="button" className="text-button" onClick={() => savePrice(item)}>Save</button>}<button type="button" className="text-button danger" onClick={() => deleteEquipment(item.id)}>Delete</button></td></tr>)}</tbody></table></div> : <div className="empty-state small"><p>No equipment listed yet.</p></div>}
        </section>
        <section className="panel"><h2>Rental Requests</h2>
          {ownerRequests.length ? <div className="request-list">{ownerRequests.map((request) => <article key={request.id}><div><strong>{request.equipmentName}</strong><p>{request.customerName} · {request.quantity} unit(s)</p></div><span className={`badge ${request.status}`}>{request.status}</span><div className="request-actions">{request.status === 'pending' && <><button type="button" onClick={() => changeStatus(request, 'accepted')}>Accept</button><button type="button" onClick={() => changeStatus(request, 'rejected')}>Reject</button></>}{request.status === 'accepted' && <button type="button" onClick={() => changeStatus(request, 'completed')}>Complete</button>}</div></article>)}</div> : <div className="empty-state small"><p>No rental requests.</p></div>}
        </section>
      </div>
    </section>
  );
}
