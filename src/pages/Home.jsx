import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Search, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import EquipmentCard from '../components/EquipmentCard';

export default function Home() {
  const { equipment } = useApp();
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Ethiopia's rental marketplace</span>
          <h1>Find the right equipment for every job.</h1>
          <p>Browse verified listings, compare prices, and send rental requests from one simple platform.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/marketplace">Browse Equipment <ArrowRight size={18} /></Link>
            <Link className="button button-outline" to="/register">List Your Equipment</Link>
          </div>
        </div>
        <div className="hero-panel">
          <img src={equipment[0]?.image} alt="Construction equipment" />
          <div className="hero-stat"><strong>{equipment.length}+</strong><span>Equipment listings</span></div>
        </div>
      </section>
      <section className="section">
        <div className="section-heading"><div><span className="eyebrow">Popular equipment</span><h2>Ready when you are</h2></div><Link to="/marketplace">View all <ArrowRight size={16} /></Link></div>
        <div className="equipment-grid">
          {equipment.filter((item) => item.status === 'approved').slice(0, 4).map((item) => <EquipmentCard key={item.id} item={item} />)}
        </div>
      </section>
      <section className="feature-strip">
        <article><Search /><h3>Easy search</h3><p>Find equipment by category, location or availability.</p></article>
        <article><BadgeCheck /><h3>Clear listings</h3><p>Review condition, price and owner details before renting.</p></article>
        <article><ShieldCheck /><h3>Demo transparency</h3><p>All data stays in this browser for safe demonstration.</p></article>
      </section>
    </>
  );
}
