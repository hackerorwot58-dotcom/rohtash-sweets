import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import useCatalog from '../hooks/useCatalog';
import ProductCard from '../components/ProductCard';

export default function Products() {
  const catalog = useCatalog();
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState('featured');
  const [maxPrice, setMaxPrice] = useState(1000);

  const filtered = useMemo(() => {
    let result = catalog.products.filter((product) =>
      product.name.toLowerCase().includes(query.toLowerCase()) &&
      (category === 'All' || product.category === category) &&
      product.variants[0].price <= maxPrice
    );
    if (sort === 'low') result = [...result].sort((a,b) => a.variants[0].price - b.variants[0].price);
    if (sort === 'high') result = [...result].sort((a,b) => b.variants[0].price - a.variants[0].price);
    if (sort === 'name') result = [...result].sort((a,b) => a.name.localeCompare(b.name));
    return result;
  }, [catalog.products, query, category, sort, maxPrice]);

  return (
    <>
      <section className="page-hero"><div><span className="eyebrow" style={{ color: '#f2ca83' }}>Fresh from our kitchen</span><h1>Our Sweets</h1></div></section>
      <section className="section">
        <div className="container">
          <div className="panel product-filters">
            <div style={{ position: 'relative' }}><Search size={17} style={{ position: 'absolute', left: 14, top: 15, color: '#997b62' }} /><input className="input" style={{ paddingLeft: 40 }} placeholder="Search sweets..." value={query} onChange={(event) => setQuery(event.target.value)} /></div>
            <select className="input" value={category} onChange={(event) => setCategory(event.target.value)}><option>All</option>{catalog.categories.map((item) => <option key={item.id}>{item.name}</option>)}</select>
            <select className="input" value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option><option value="name">Name: A to Z</option></select>
            <div className="field" style={{ gridColumn: '1 / -1' }}><label>Maximum price: ₹{maxPrice}</label><input type="range" min="180" max="1000" step="20" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} /></div>
          </div>
          <p style={{ marginBottom: 18, color: '#7a695f' }}>{filtered.length} products found</p>
          {filtered.length ? <div className="card-grid">{filtered.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty panel"><div><h2>No sweets found</h2><button className="btn btn-primary" onClick={() => { setQuery(''); setCategory('All'); setMaxPrice(1000); }}>Clear Filters</button></div></div>}
        </div>
      </section>
    </>
  );
}
