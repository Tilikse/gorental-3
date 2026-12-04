import { useNavigate } from 'react-router-dom';
import { PackagePlus, ShoppingBag } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

export default function RoleSelection() {
  const { currentUser, updateCurrentUser } = useAuth();
  const { setUsers, addNotification } = useApp();
  const navigate = useNavigate();

  const selectRole = (role) => {
    const updated = { ...currentUser, role };
    setUsers((items) => items.some((item) => item.id === updated.id)
      ? items.map((item) => item.id === updated.id ? updated : item)
      : [...items, updated]);
    updateCurrentUser(updated);
    addNotification('Role selected', `Demo role changed to ${role}.`, 'success');
    navigate(role === 'owner' ? '/owner/register' : '/customer/register');
  };

  return (
    <section className="role-layout">
      <span className="eyebrow">Choose your role</span>
      <h1>How would you like to use GoRental?</h1>
      <div className="role-grid">
        <button type="button" className="role-card" onClick={() => selectRole('owner')}>
          <PackagePlus /><h2>I WANT TO RENT OUT MY EQUIPMENT</h2><p>Register equipment and manage listings and requests.</p>
        </button>
        <button type="button" className="role-card" onClick={() => selectRole('customer')}>
          <ShoppingBag /><h2>I WANT TO RENT EQUIPMENT</h2><p>Browse, save and request available equipment.</p>
        </button>
      </div>
    </section>
  );
}
