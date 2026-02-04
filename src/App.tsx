import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Auth from './pages/Auth';
import Blockchain from './pages/Blockchain';
import PlaceholderPage from './components/PlaceholderPage';
import InteractiveMap from './components/InteractiveMap';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Contact from './pages/Contact';
import './App.css';
import Reports from './pages/Reports';
import { LanguageProvider } from './context/LangContext';

const MapPage = () => (
  <div className="h-[calc(100vh-64px)] w-full relative">
    <InteractiveMap />
    <div className="absolute top-4 left-4 z-[1000] bg-white p-4 rounded-lg shadow-lg max-w-xs">
      <h1 className="text-xl font-bold text-gray-800 mb-2">Global Food Map</h1>
      <p className="text-sm text-gray-600">
        Live visualization of food shortages, surpluses, and active supply chain routes.
      </p>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <LanguageProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/predictions" element={<PlaceholderPage title="AI Predictions" />} />
            <Route path="/ledger" element={<Blockchain />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Layout>
      </LanguageProvider>
    </Router>
  );
}

export default App;
