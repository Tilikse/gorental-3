import { NavLink } from 'react-router-dom';

export default function Sidebar({ items = [] }) {
  return (
    <aside className="conversation-list">
      {items.map((item) => (
        <NavLink key={item.to} to={item.to}>{item.label}</NavLink>
      ))}
    </aside>
  );
}
