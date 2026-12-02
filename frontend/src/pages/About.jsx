import { Award, Leaf, PackageCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <>
      <section className="page-hero"><div><span className="eyebrow" style={{ color: '#f2ca83' }}>A celebration of mithai</span><h1>About Rohtash Sweets</h1></div></section>
      <section className="section"><div className="container split">
        <div className="split-image" />
        <div><span className="eyebrow">Our approach</span><h2 className="section-title">Tradition, made for sharing</h2><p style={{ color: '#715f57', lineHeight: 1.85 }}>At Rohtash Sweets, we believe the best celebrations are shared with something sweet. Our collection brings together well-loved Indian mithai for everyday treats, family gatherings, and thoughtful gifts. We aim to make choosing sweets feel as special as sharing them.</p></div>
      </div></section>
      <section className="section" style={{ background: 'white' }}><div className="container"><div style={{ textAlign: 'center' }}><span className="eyebrow">What guides us</span><h2 className="section-title">Mission & Vision</h2></div><div className="features"><article className="feature"><div className="feature-icon"><Leaf /></div><h3>Our Mission</h3><p>To make authentic, fresh and carefully prepared sweets accessible for every celebration.</p></article><article className="feature"><div className="feature-icon"><Award /></div><h3>Our Quality</h3><p>Reliable ingredients, consistent preparation and attention to every final detail.</p></article><article className="feature"><div className="feature-icon"><PackageCheck /></div><h3>Our Vision</h3><p>To become a trusted name for gifts and Indian mithai in homes across the region.</p></article></div></div></section>
      <section className="section"><div className="container offer-banner"><div className="offer-content"><span className="eyebrow" style={{ color: '#f2ca83' }}>Celebrate with us</span><h2>Fresh sweetness, delivered</h2><Link className="btn btn-saffron" to="/products">Explore Sweets</Link></div></div></section>
    </>
  );
}
