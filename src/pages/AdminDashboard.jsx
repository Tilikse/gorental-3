import { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function AdminDashboard() {
  const { users, setUsers, equipment, setEquipment, requests, setRequests, addNotification } = useApp();
  const [tab, setTab] = useState('users');
  const [search, setSearch] = useState('');

  const filteredUsers = users.filter((item) => `${item.name} ${item.email} ${item.role}`.toLowerCase().includes(search.toLowerCase()));
  const toggleUser = (id, field) => setUsers((items) => items.map((item) => item.id === id ? { ...item, [field]: !item[field] } : item));
  const deleteUser = (id) => {
    if (id === 'u-admin' || !window.confirm('Delete this demo user?')) return;
    setUsers((items) => items.filter((item) => item.id !== id));
  };
  const approveEquipment = (item, status) => {
    setEquipment((items) => items.map((entry) => entry.id === item.id ? { ...entry, status } : entry));
    addNotification(`Equipment ${status}`, `${item.name} was ${status}.`, status === 'approved' ? 'success' : 'warning');
  };
  const deleteEquipment = (id) => {
    if (!window.confirm('Delete this equipment listing?')) return;
    setEquipment((items) => items.filter((item) => item.id !== id));
  };

  return (
    <section className="dashboard section">
      <div className="page-heading"><span className="eyebrow">Demo administration</span><h1>Admin Dashboard</h1></div>
      <div className="stats-grid">
        {[['Users', users.length], ['Equipment Owners', users.filter((item) => item.role === 'owner').length], ['Equipment', equipment.length], ['Requests', requests.length], ['Completed', requests.filter((item) => item.status === 'completed').length], ['Pending Approvals', equipment.filter((item) => item.status === 'pending').length]].map(([label, value]) => <article className="stat-card" key={label}><strong>{value}</strong><span>{label}</span></article>)}
      </div>
      <div className="admin-toolbar"><div className="tabs">{['users', 'equipment', 'requests'].map((item) => <button type="button" className={tab === item ? 'active' : ''} key={item} onClick={() => setTab(item)}>{item}</button>)}</div>{tab === 'users' && <input aria-label="Search users" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search users" />}</div>
      {tab === 'users' && <div className="panel table-wrap"><table><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Actions</th></tr></thead><tbody>{filteredUsers.map((item) => <tr key={item.id}><td>{item.name}</td><td>{item.email}</td><td>{item.role}</td><td><span className={`badge ${item.active === false ? 'rejected' : 'accepted'}`}>{item.active === false ? 'Inactive' : 'Active'}</span></td><td><button type="button" className="text-button" onClick={() => toggleUser(item.id, 'active')}>{item.active === false ? 'Activate' : 'Deactivate'}</button><button type="button" className="text-button" onClick={() => toggleUser(item.id, 'blocked')}>{item.blocked ? 'Unblock' : 'Block'}</button><button type="button" className="text-button danger" onClick={() => deleteUser(item.id)}>Delete</button></td></tr>)}</tbody></table></div>}
      {tab === 'equipment' && <div className="panel table-wrap"><table><thead><tr><th>Equipment</th><th>Owner</th><th>Location</th><th>Status</th><th>Actions</th></tr></thead><tbody>{equipment.map((item) => <tr key={item.id}><td>{item.name}</td><td>{item.ownerName}</td><td>{item.location}</td><td><span className={`badge ${item.status}`}>{item.status}</span></td><td>{item.status === 'pending' && <><button type="button" className="text-button" onClick={() => approveEquipment(item, 'approved')}>Approve</button><button type="button" className="text-button danger" onClick={() => approveEquipment(item, 'rejected')}>Reject</button></>}<button type="button" className="text-button danger" onClick={() => deleteEquipment(item.id)}>Delete</button></td></tr>)}</tbody></table></div>}
      {tab === 'requests' && <div className="panel table-wrap"><table><thead><tr><th>Equipment</th><th>Customer</th><th>Dates</th><th>Status</th><th>Actions</th></tr></thead><tbody>{requests.map((request) => <tr key={request.id}><td>{request.equipmentName}</td><td>{request.customerName}</td><td>{request.startDate} – {request.endDate}</td><td><span className={`badge ${request.status}`}>{request.status}</span></td><td><select aria-label="Request status" value={request.status} onChange={(e) => setRequests((items) => items.map((item) => item.id === request.id ? { ...item, status: e.target.value } : item))}>{['pending', 'accepted', 'rejected', 'completed', 'cancelled'].map((status) => <option key={status}>{status}</option>)}</select></td></tr>)}</tbody></table>{!requests.length && <div className="empty-state small"><p>No rental requests.</p></div>}</div>}
    </section>
  );
}
