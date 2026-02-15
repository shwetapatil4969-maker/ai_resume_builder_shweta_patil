import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Layout/Navbar';
import Home from './pages/Home';
import Builder from './pages/Builder';
import Preview from './pages/Preview';
import ProofPage from './pages/ProofPage';
import StepPage from './pages/StepPage';
import PremiumLayout from './components/Layout/PremiumLayout';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/builder" element={<Builder />} />
          <Route path="/preview" element={<Preview />} />
          <Route path="/rb" element={<PremiumLayout />}>
            <Route path="proof" element={<ProofPage />} />
            <Route path=":stepId" element={<StepPage />} />
          </Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
