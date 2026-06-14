import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from '../components/Layout';
import Home from '../pages/Home';
import Minigames from '../pages/Minigames';
import CMS from '../pages/CMS';

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Todas as rotas dentro de Layout herdarão a Navbar fixa */}
        <Route path="/" element={<Layout />}>
          {/* Note o 'index' como atributo da tag Route */}
          <Route index element={<Home />} />
          <Route path="minigames" element={<Minigames />} />
          <Route path="cms" element={<CMS />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}