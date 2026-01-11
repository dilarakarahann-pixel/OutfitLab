
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Wardrobe from './pages/Wardrobe';
import OutfitCreator from './pages/OutfitCreator';
import Features from './pages/Features';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Features />} />
        <Route path="/wardrobe" element={<Wardrobe />} />
        {/* Outfit Creator might need full screen, but for now putting it in layout or we can make it standalone */}
      </Route>
      <Route path="/outfit-creator" element={
        <>
          <Navbar />
          <div className="pt-20 bg-pink-50 dark:bg-zinc-900 min-h-screen">
            <OutfitCreator />
          </div>
        </>
      } />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Login />} /> {/* Reusing Login for now as it handles both visual style */}
    </Routes>
  );
}

export default App;
