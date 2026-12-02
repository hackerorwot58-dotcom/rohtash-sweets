import { ArrowRight, Gift, HeartHandshake, PackageCheck, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';
import useCatalog from '../hooks/useCatalog';
import { getPublicImageUrl } from '../utils/assets';
import { api } from '../services/api';

export default function Home() {
  const { categories, products, demoMode, loading } = useCatalog();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);
  const subscribe = async (event) => {
    event.preventDefault();
    setSubscribing(true);
    try {
      await api.post('/contact', {
        name: newsletterEmail.split('@')[0],
        email: newsletterEmail,
        subject: 'Newsletter subscription',
        message: 'Please add this email address to the Rohtash Sweets newsletter list.',
      });
      setNewsletterEmail('');
      toast.success('Thanks for subscribing!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to subscribe right now');
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <>
      <section className="hero">
        <div className="container hero-layout">
          <div className="hero-content">
            <div className="hero-kicker"><span /> Handcrafted mithai, rooted in tradition</div>
            <h1>A taste of<br /><em>royalty.</em></h1>
            <p>Time-honoured recipes, carefully chosen ingredients, and the finest Indian sweets for life’s most memorable celebrations.</p>
            <div className="hero-actions">
              <Link className="btn btn-saffron" to="/products">Shop the collection <ArrowRight size={17} /></Link>
              <Link className="hero-text-link" to="/categories">Discover our selection <span><ArrowRight size={15} /></span></Link>
            </div>
            <div className="hero-note">
              <span className="hero-note-icon"><PackageCheck size={18} /></span>
              <span>Presented with care<br /><strong>made for sharing</strong></span>
              <span className="hero-note-divider" />
              <span className="hero-note-icon"><HeartHandshake size={18} /></span>
              <span>Recipes inspired<br /><strong>by tradition</strong></span>
            </div>
          </div>

          <div className="hero-visual" aria-label="Freshly made Indian sweets">
            <div className="hero-photo-frame">
              <img src={getPublicImageUrl('/images/gulab-jamun.jpg')} alt="Golden gulab jamun, freshly prepared and dusted with pistachio" />
            </div>
            <div className="hero-photo-inset">
              <img src={getPublicImageUrl('/images/kaju-katli.jpg')} alt="Kaju katli and cashew sweets on a festive platter" />
            </div>
            <div className="hero-stamp"><Sparkles size={16} /><span>Tradition<br /><strong>in every bite</strong></span></div>
            <div className="hero-vertical-label">A heritage of Indian sweets</div>
          </div>
        </div>
        <div className="hero-bottom-line" aria-hidden="true" />
      </section>

      <section className="promise-strip" aria-label="The Rohtash Sweets promise">
        <div className="container promise-grid">
          <div><span className="promise-icon"><Sparkles size={17} /></span><span>Made fresh, every day</span></div>
          <div><span className="promise-icon"><HeartHandshake size={17} /></span><span>Recipes worth remembering</span></div>
          <div><span className="promise-icon"><Gift size={17} /></span><span>Beautifully ready to gift</span></div>
        </div>
      </section>

      <section className="section home-categories">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">An assortment for every occasion</span>
              <h2 className="section-title">The mithai <em>collection</em></h2>
            </div>
            <p>Explore time-honoured favourites, delicate milk sweets, and rich nut-filled treats, prepared for sharing.</p>
          </div>
          <div className="card-grid category-grid">
            {categories.slice(0, 4).map((category) => <CategoryCard key={category.id} category={category} />)}
          </div>
        </div>
      </section>

      <section className="section home-products">
        <div className="container">
          <div className="section-head">
            <div><span className="eyebrow">Selected house favourites</span><h2 className="section-title">A legacy of <em>sweetness</em></h2></div>
            <Link className="btn btn-secondary" to="/products">Shop all sweets <ArrowRight size={16} /></Link>
          </div>
          <div className="card-grid">{products.slice(0, 8).map((product) => <ProductCard key={product.id} product={product} />)}</div>
        </div>
      </section>

      <div className="container">
        <section className="offer-banner">
          <div className="offer-content">
            <span className="eyebrow">A thoughtful gift for every occasion</span>
            <h2>Share the art<br />of mithai.</h2>
            <p>Beautifully presented sweet boxes, made for celebrations, family gatherings and gracious gifting.</p>
            <Link className="btn btn-saffron" to="/products">Find a gift <Gift size={17} /></Link>
          </div>
          <div className="offer-caption"><span>Made for sharing</span><span>Fit for every celebration</span></div>
        </section>
      </div>

      <section className="section home-story">
        <div className="container split">
          <div className="split-image" role="img" aria-label="An assorted Indian mithai gift box" />
          <div className="story-copy">
            <span className="eyebrow">A tradition worth sharing</span>
            <h2 className="section-title">The sweetest things<br />are made <em>together.</em></h2>
            <p>Rohtash Sweets brings the warmth of authentic Indian mithai to modern celebrations. Every batch is prepared with trusted ingredients, careful craftsmanship and a commitment to freshness.</p>
            <Link className="btn btn-primary" to="/about">Get to know us <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="section promise-section">
        <div className="container">
          <div className="section-heading-centered">
            <span className="eyebrow">The Rohtash promise</span><h2 className="section-title">A little care makes <em>all the difference</em></h2>
          </div>
          <div className="features">
            <article className="feature"><div className="feature-icon"><HeartHandshake /></div><h3>Made with love</h3><p>Authentic recipes, thoughtful hands, and care in every batch.</p></article>
            <article className="feature"><div className="feature-icon"><PackageCheck /></div><h3>Fresh &amp; hygienic</h3><p>Prepared with care and packed to protect every flavour.</p></article>
            <article className="feature"><div className="feature-icon"><Gift /></div><h3>Ready to delight</h3><p>Beautifully presented sweets for sharing and gifting.</p></article>
          </div>
        </div>
      </section>

      <section className="section newsletter-section">
        <div className="container newsletter-inner">
          <div>
            <span className="eyebrow">A little sweetness in your inbox</span>
            <h2 className="section-title">Come join our <em>sweet circle.</em></h2>
            <p>Seasonal specials, new treats and thoughtful gifting ideas—delivered occasionally, never too often.</p>
            {demoMode && !loading && <p className="newsletter-note" role="status">Newsletter sign-ups are unavailable until the store database is connected.</p>}
          </div>
          <form onSubmit={subscribe} className="newsletter-form">
            <input className="input" type="email" placeholder="Your email address" aria-label="Your email address" required value={newsletterEmail} onChange={(event) => setNewsletterEmail(event.target.value)} disabled={subscribing || loading || demoMode} />
            <button type="submit" className="btn btn-primary" disabled={subscribing || loading || demoMode}>{subscribing ? 'Joining…' : demoMode ? 'Unavailable in demo mode' : 'Count me in'} <ArrowRight size={16} /></button>
          </form>
        </div>
      </section>
    </>
  );
}
