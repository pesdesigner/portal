import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer'; // Importando o novo componente

export default function Layout() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      {/* Navbar Fixa */}
      <Navbar />
      
      {/* Conteúdo Dinâmico das Páginas */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-6">
        <Outlet />
      </main>

      {/* Footer Fixo na Base */}
      <Footer />
    </div>
  );
}
