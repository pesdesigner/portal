import { Link, useLocation } from 'react-router-dom';
import { Gamepad2, LayoutDashboard, Home, Terminal } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  // Função auxiliar para verificar se a rota está ativa
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-slate-950/80 border-b border-slate-800/60 px-6 py-4 sticky top-0 z-50 backdrop-blur-md shadow-lg shadow-black/20">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        
        {/* Logo / Marca */}
        <Link 
          to="/" 
          className="text-xl font-black tracking-widest bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent flex items-center gap-2 hover:opacity-90 transition-opacity"
        >
          <Gamepad2 className="w-6 h-6 text-indigo-500 animate-pulse" />
          PORTAL_GAMES
        </Link>
        
        {/* Links de Navegação */}
        <div className="flex items-center gap-2 sm:gap-4 text-sm font-medium">
          <Link 
            to="/" 
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-all duration-200 ${
              isActive('/') 
                ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20' 
                : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900'
            }`}
          >
            <Home className="w-4 h-4" /> 
            <span className="hidden sm:inline">Home</span>
          </Link>

          <Link 
            to="/minigames" 
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-all duration-200 ${
              isActive('/minigames') 
                ? 'bg-amber-600/10 text-amber-400 border border-amber-500/20' 
                : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900'
            }`}
          >
            <Terminal className="w-4 h-4" /> 
            <span className="hidden sm:inline">Minigames</span>
          </Link>

          <Link 
            to="/cms" 
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-all duration-200 ${
              isActive('/cms') 
                ? 'bg-rose-600/10 text-rose-400 border border-rose-500/20' 
                : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" /> 
            <span className="hidden sm:inline">CMS Admin</span>
          </Link>
        </div>

      </div>
    </nav>
  );
}
