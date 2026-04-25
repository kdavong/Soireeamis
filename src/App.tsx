import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import NewSoireePage from './pages/NewSoireePage';
import SoireePage from './pages/SoireePage';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/soiree/nouvelle" element={<NewSoireePage />} />
        <Route path="/soiree/:id" element={<SoireePage />} />
      </Routes>
    </Layout>
  );
}
