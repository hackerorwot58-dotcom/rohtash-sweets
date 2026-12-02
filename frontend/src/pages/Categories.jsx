import CategoryCard from '../components/CategoryCard';
import useCatalog from '../hooks/useCatalog';

export default function Categories() {
  const { categories } = useCatalog();
  return (
    <>
      <section className="page-hero"><div><span className="eyebrow" style={{ color: '#f2ca83' }}>A sweet for every taste</span><h1>Shop by Category</h1></div></section>
      <section className="section"><div className="container"><div className="card-grid category-grid">{categories.map((category) => <CategoryCard key={category.id} category={category} />)}</div></div></section>
    </>
  );
}
