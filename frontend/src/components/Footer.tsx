import { Code2, Tv, Video, Flame } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-800/60 mt-20 text-slate-400 text-sm">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Coluna 1: Sobre */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-slate-200 font-bold tracking-wider">
            <Flame className="w-5 h-5 text-indigo-500" />
            PORTAL DE GAMES
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Sua plataforma definitiva de notícias de eSports, análises de lançamentos e clássicos dos minigames em 8-bits.
          </p>
        </div>

        {/* Coluna 2: Links Rápidos */}
        <div className="space-y-2">
          <h4 className="text-slate-200 font-semibold text-xs uppercase tracking-wider">Navegação</h4>
          <ul className="space-y-1.5 text-xs">
            <li><a href="/" className="hover:text-indigo-400 transition-colors">Feed Principal</a></li>
            <li><a href="/minigames" className="hover:text-amber-400 transition-colors">Jogar Arcade</a></li>
            <li><a href="/cms" className="hover:text-rose-400 transition-colors">Área do Administrador</a></li>
          </ul>
        </div>

        {/* Coluna 3: Redes Sociais / Comunidade */}
        <div className="flex gap-4">
          {/* Link de Código (Substituindo o GitHub) */}
          <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 bg-slate-900 hover:bg-indigo-600 hover:text-white rounded-lg transition-colors" title="Código Fonte">
            <Code2 className="w-4 h-4" />
          </a>
          {/* Link de Live Streams (Mantendo o Tv) */}
          <a href="#" className="p-2 bg-slate-900 hover:bg-purple-600 hover:text-white rounded-lg transition-colors" title="Live Streams">
            <Tv className="w-4 h-4" />
          </a>
          {/* Link de Vídeos (Substituindo o YouTube) */}
          <a href="#" className="p-2 bg-slate-900 hover:bg-red-600 hover:text-white rounded-lg transition-colors" title="Vídeos e Gameplays">
            <Video className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Faixa de Direitos Autorais */}
      <div className="border-t border-slate-900 py-4 text-center text-xs text-slate-600 bg-black/20">
        &copy; {currentYear} Portal de Games. Desenvolvido com React, TypeScript e Spring Boot.
      </div>
    </footer>
  );
}