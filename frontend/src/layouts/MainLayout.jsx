import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import useCatalog from '../hooks/useCatalog';
import DemoNotice from '../components/DemoNotice';

export default function MainLayout() {
  const { demoMode, loading } = useCatalog();
  return (
    <>
      <Navbar />
      <DemoNotice visible={!loading && demoMode} />
      <main><Outlet /></main>
      <Footer />
    </>
  );
}
