import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import EquipmentCard from '../components/EquipmentCard';

export default function CustomerDashboard() {
  const { currentUser } = useAuth();
  const { requests, equipment, favorites } = useApp();
  const myRequests = requests.filter((item) => item.customerId === currentUser.id);
  const stats = [
    ['Total Requests', myRequests.length],
    ['Pending', myRequests.filter((item) => item.status === 'pending').length],
    ['Accepted', myRequests.filter((item) => item.status === 'accepted').length],
    ['Completed', myRequests.filter((item) => item.status === 'completed').length],
  ];
  return (
    <section className="dashboard section">
      <div className="dashboard-heading"><div><span className="eyebrow">Customer dashboard</span><h1>Welcome, {currentUser.name}</h1></div><Link className="button button-primary" to="/marketplace">Browse Equipment</Link></div>
      <div className="stats-grid">{stats.map(([label, value]) => <article className="stat-card" key={label}><strong>{value}</strong><span>{label}</span></article>)}</div>
      <div className="dashboard-grid">
        <section className="panel"><h2>Rental History</h2>{myRequests.length ? <div className="table-wrap"><table><thead><tr><th>Equipment</th><th>Dates</th><th>Total</th><th>Status</th></tr></thead><tbody>{myRequests.map((request) => <tr key={request.id}><td>{request.equipmentName}</td><td>{request.startDate} – {request.endDate}</td><td>{request.total} ETB</td><td><span className={`badge ${request.status}`}>{request.status}</span></td></tr>)}</tbody></table></div> : <div className="empty-state small"><p>No rentals yet.</p></div>}</section>
        <section className="panel"><h2>Saved Equipment</h2>{favorites.length ? <div className="saved-grid">{equipment.filter((item) => favorites.includes(item.id)).map((item) => <EquipmentCard key={item.id} item={item} />)}</div> : <div className="empty-state small"><p>No saved equipment.</p></div>}</section>
      </div>
    </section>
  );
}
