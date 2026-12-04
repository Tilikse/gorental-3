import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { categories } from '../data/categories';
import EquipmentCard from '../components/EquipmentCard';

export default function Marketplace() {
  const { equipment } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [location, setLocation] = useState('All');
  const [sort, setSort] = useState('Newest');
  const [visible, setVisible] = useState(6);

  const locations = [...new Set(equipment.map((item) => item.location))];
  const filtered = useMemo(() => {
    let items = equipment.filter((item) =>
      item.status === 'approved' &&
      (!search || `${item.name} ${item.category} ${item.location}`.toLowerCase().includes(search.toLowerCase())) &&
      (category === 'All' || item.category === category) &&
      (location === 'All' || item.location === location));
    if (sort === 'Lowest Price') items = [...items].sort((a, b) => a.price - b.price);
    if (sort === 'Highest Price') items = [...items].sort((a, b) => b.price - a.price);
    if (sort === 'Available Now') items = [...items].filter((item) => item.availableQuantity > 0);
    if (sort === 'Newest') items = [...items].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return items;
  }, [equipment, search, category, location, sort]);

  return (
    <section className="section marketplace">
      <div className="page-heading"><span className="eyebrow">Explore</span><h1>Equipment Marketplace</h1></div>
      <div className="search-filters">
        <label className="search-box"><Search size={19} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search equipment, category or location" /></label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}><option>All</option>{categories.map((item) => <option key={item}>{item}</option>)}</select>
        <select value={location} onChange={(e) => setLocation(e.target.value)}><option>All</option>{locations.map((item) => <option key={item}>{item}</option>)}</select>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>{['Newest', 'Available Now', 'Lowest Price', 'Highest Price'].map((item) => <option key={item}>{item}</option>)}</select>
      </div>
      {filtered.length ? (
        <>
          <div className="equipment-grid">{filtered.slice(0, visible).map((item) => <EquipmentCard key={item.id} item={item} />)}</div>
          {visible < filtered.length && <button className="button button-outline load-more" type="button" onClick={() => setVisible(visible + 6)}>Load More</button>}
        </>
      ) : <div className="empty-state"><h2>No equipment found</h2><p>Try changing the search or filters.</p></div>}
    </section>
  );
}
