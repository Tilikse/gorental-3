import { Link } from 'react-router-dom';
import { Heart, MapPin, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function EquipmentCard({ item }) {
  const { favorites, toggleFavorite } = useApp();
  const saved = favorites.includes(item.id);
  return (
    <article className="equipment-card">
      <div className="equipment-image">
        <img src={item.image} alt={item.name} />
        <button className={saved ? 'favorite active' : 'favorite'} type="button" onClick={() => toggleFavorite(item.id)} aria-label="Save equipment">
          <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
        </button>
        <span className={item.availableQuantity > 0 ? 'status available' : 'status unavailable'}>
          {item.availableQuantity > 0 ? 'Available' : 'Unavailable'}
        </span>
      </div>
      <div className="equipment-content">
        <p className="category">{item.category}</p>
        <h3>{item.name}</h3>
        <p className="location"><MapPin size={15} /> {item.location}</p>
        <p className="quality"><Star size={15} /> {item.quality} quality</p>
        <div className="price-row">
          <strong>{item.price.toLocaleString()} ETB</strong>
          <span>/ {item.pricingType.replace('Per ', '').toLowerCase()}</span>
        </div>
        <div className="card-actions">
          <Link className="button button-outline" to={`/equipment/${item.id}`}>View Details</Link>
          <Link className="button button-primary" to={`/equipment/${item.id}`}>Rent Now</Link>
        </div>
      </div>
    </article>
  );
}
