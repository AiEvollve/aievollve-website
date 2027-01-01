import { Route, Routes } from 'react-router-dom';
import { Footer, Header, NotFound } from './components/ui';
import { useMotion } from './lib/motion';
import About from './pages/About';
import Company from './pages/Company';
import Contact from './pages/Contact';
import Founders from './pages/Founders';
import Home from './pages/Home';
import { Privacy, Terms } from './pages/Legal';
import Product from './pages/Product';

export default function App() {
  useMotion();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <span className="progress" aria-hidden="true" />
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products/:id" element={<Product />} />
          <Route path="/about" element={<About />} />
          <Route path="/founders" element={<Founders />} />
          <Route path="/company" element={<Company />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
