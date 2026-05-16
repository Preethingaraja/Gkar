import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import RegisteredWith from './pages/RegisteredWith';
import MissionVision from './pages/MissionVision';
import DirectorMessage from './pages/DirectorMessage';
import AboutUs from './pages/AboutUs';
import Products from './pages/Products';
import WhyUs from './pages/WhyUs';
import Clientele from './pages/Clientele';
import Gallery from './pages/Gallery';
import ContactUs from './pages/ContactUs';
import ScrollToTop from './components/ScrollToTop';
import PageTransition from './components/PageTransition';
import './App.css';

const AnimatedRoutes = () => {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/registered" element={<PageTransition><RegisteredWith /></PageTransition>} />
        <Route path="/mission-vision" element={<PageTransition><MissionVision /></PageTransition>} />
        <Route path="/director" element={<PageTransition><DirectorMessage /></PageTransition>} />
        <Route path="/about" element={<PageTransition><AboutUs /></PageTransition>} />
        <Route path="/products" element={<PageTransition><Products /></PageTransition>} />
        <Route path="/why-us" element={<PageTransition><WhyUs /></PageTransition>} />
        <Route path="/clientele" element={<PageTransition><Clientele /></PageTransition>} />
        <Route path="/gallery" element={<PageTransition><Gallery /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><ContactUs /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="app-wrapper">
        <Header />
        <main className="main-content">
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
