import type { Post } from "../interfaces";

interface GameCardProps {
  post: Post;
}

export default function GameCard({ post }: GameCardProps) {
  const isRetro = post.category.slug === 'retro-game';
  
  // Imagens padrão temáticas caso o back-end venha sem imageUrl
  const defaultImage = isRetro 
    ? 'https://unsplash.com' // Imagem de fitas/consoles antigos
    : 'https://unsplash.com'; // Imagem de Setup Moderno/eSports

  const imageSrc = post.imageUrl || defaultImage;

  if (isRetro) {
    // Estética Pixel / Nostálgica (Inspirado no Grid do MUI Blog, mas Retro)
    return (
      <div className="flex flex-col bg-black border-4 border-emerald-500 shadow-[6px_6px_0px_0px_rgba(16,185,129,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-150 h-full">
        {/* Área da Imagem Retro */}
        <div className="relative w-full h-48 bg-slate-900 border-b-4 border-emerald-500 overflow-hidden">
          <img 
            src={imageSrc} 
            alt={post.title} 
            className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-300"
          />
          <span className="absolute top-3 left-3 text-xs bg-emerald-500 text-black px-2 py-0.5 font-mono font-bold uppercase tracking-widest">
            {post.category.name}
          </span>
        </div>

        {/* Conteúdo */}
        <div className="p-5 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-emerald-400 font-mono tracking-tight">
              &gt; {post.title}
            </h3>
            <p className="text-xs text-slate-400 mt-2 font-mono leading-relaxed line-clamp-3">
              {post.content}
            </p>
          </div>
          <div className="text-[10px] text-emerald-600 font-mono mt-4 pt-3 border-t border-emerald-900/50">
            POSTED: {new Date(post.createdAt).toLocaleDateString('pt-BR')}
          </div>
        </div>
      </div>
    );
  }

  // Estética "New Game" (Moderna / Clean / Design Fluido do MUI)
  return (
    <div className="group flex flex-col bg-slate-800/30 border border-slate-800/80 rounded-2xl shadow-xl hover:shadow-indigo-500/5 hover:border-indigo-500/40 transition-all duration-300 overflow-hidden h-full backdrop-blur-sm">
      {/* Área da Imagem Moderna */}
      <div className="relative w-full h-48 overflow-hidden bg-slate-950">
        <img 
          src={imageSrc} 
          alt={post.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
        <span className="absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 bg-indigo-600 text-indigo-50 rounded-md shadow-md">
          {post.category.name}
        </span>
      </div>

      {/* Conteúdo */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold text-slate-100 tracking-wide group-hover:text-indigo-400 transition-colors line-clamp-2">
            {post.title}
          </h3>
          <p className="text-sm text-slate-400 mt-2 leading-relaxed line-clamp-3">
            {post.content}
          </p>
        </div>
        
        {/* Rodapé do Card (Simulando Metadados do MUI Blog) */}
        <div className="flex items-center justify-between text-xs text-slate-500 mt-6 pt-4 border-t border-slate-800/60">
          <span className="font-medium hover:text-slate-300 cursor-pointer">Redação Portal</span>
          <span>{new Date(post.createdAt).toLocaleDateString('pt-BR')}</span>
        </div>
      </div>
    </div>
  );
}