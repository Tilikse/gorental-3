import { Link, NavLink } from 'react-router-dom';
import { Bell, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const { notifications } = useApp();
  const unread = notifications.filter((item) => !item.read).length;

  return (
    <header className="navbar">
      <Link className="brand" to="/" onClick={() => setOpen(false)}>
        <img src="/logo.svg" alt="" />
        <span>GoRental</span>
      </Link>
      <button className="nav-toggle" type="button" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? 'nav-links open' : 'nav-links'}>
        <NavLink to="/marketplace" onClick={() => setOpen(false)}>Marketplace</NavLink>
        {currentUser?.role === 'owner' && <NavLink to="/owner" onClick={() => setOpen(false)}>Dashboard</NavLink>}
        {currentUser?.role === 'customer' && <NavLink to="/customer" onClick={() => setOpen(false)}>Dashboard</NavLink>}
        {currentUser?.role === 'admin' && <NavLink to="/admin" onClick={() => setOpen(false)}>Admin</NavLink>}
        {currentUser && <NavLink to="/messages" onClick={() => setOpen(false)}>Messages</NavLink>}
        {currentUser && <NavLink to="/settings" onClick={() => setOpen(false)}>Settings</NavLink>}
        {currentUser ? (
          <>
            <button className="icon-button notification-button" type="button" aria-label="Notifications">
              <Bell size={20} /><span>{unread}</span>
            </button>
            <button className="button button-light" type="button" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link className="button button-light" to="/login">Login</Link>
            <Link className="button button-primary" to="/register">Create Account</Link>
          </>
        )}
      </nav>
    </header>
  );
}
