import { useEffect, useState } from 'react';
import api from '../config/api';
import GameCard from '../components/GameCard';
import { RefreshCw, AlertCircle } from 'lucide-react';
import type { Post } from '../interfaces';

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  // Função responsável por buscar os dados da API
  const fetchPosts = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get<Post[]>('/posts');
      setPosts(response.data);
    } catch (err) {
      console.error(err);
      setError('Não foi possível carregar os posts. Verifique se o Back-end está rodando.');
    } finally {
      setLoading(false);
    }
  };

  // Dispara a busca assim que a página é montada na tela
  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="space-y-8">
      {/* Cabeçalho da Página */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-100 sm:text-4xl">
            Feed de Notícias
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Acompanhe as últimas atualizações do mundo dos jogos e eSports.
          </p>
        </div>

        {/* Botão de Atualizar manualmente */}
        <button
          onClick={fetchPosts}
          disabled={loading}
          className="flex items-center gap-2 self-start md:self-center px-4 py-2 bg-slate-800 hover:bg-slate-700 active:bg-slate-600 disabled:opacity-50 text-sm font-medium rounded-lg border border-slate-700 transition-colors"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Atualizar
        </button>
      </div>

      {/* Estado de Carregamento */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-400 text-sm font-medium">Buscando novidades no servidor...</p>
        </div>
      )}

      {/* Estado de Erro */}
      {error && !loading && (
        <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl flex items-start gap-3 max-w-2xl mx-auto">
          <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-semibold text-rose-400">Erro de Conectividade</h3>
            <p className="text-xs text-rose-300/80 mt-1">{error}</p>
          </div>
        </div>
      )}

      {/* Lista de Cards Modulares */}
      {!loading && !error && (
        <>
          {posts.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-slate-800 rounded-2xl">
              <p className="text-slate-500">Nenhum post encontrado no banco de dados.</p>
            </div>
          ) : (
            <div className="space-y-10">

              {/* POST DESTAQUE PRINCIPAL (HERO) */}
              <div className="w-full">
                <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 p-6 md:p-10 flex flex-col md:flex-row gap-6 items-center shadow-2xl">
                  <div className="w-full md:w-1/2 h-64 md:h-80 rounded-xl overflow-hidden shadow-lg">
                    <img
                      src={posts[0].imageUrl || (posts[0].category.slug === 'retro-game' ? 'https://unsplash.com' : 'https://unsplash.com')}
                      alt={posts[0].title}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="w-full md:w-1/2 space-y-4 flex flex-col justify-center">
                    <span className="self-start text-xs font-bold px-3 py-1 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-md uppercase tracking-wider">
                      Destaque: {posts[0].category.name}
                    </span>
                    <h2 className="text-2xl md:text-3xl font-black text-slate-100 leading-tight">
                      {posts[0].title}
                    </h2>
                    <p className="text-sm md:text-base text-slate-400 leading-relaxed line-clamp-4">
                      {posts[0].content}
                    </p>
                    <div className="text-xs text-slate-500 pt-2 font-medium">
                      Publicado em: {new Date(posts[0].createdAt).toLocaleDateString('pt-BR')}
                    </div>
                  </div>
                </div>
              </div>

              {/* FEED SECUNDÁRIO (GRID) */}
              <div>
                <h2 className="text-xl font-bold text-slate-300 mb-6 flex items-center gap-2">
                  <span className="w-2 h-5 bg-indigo-500 rounded-sm inline-block"></span>
                  Mais Publicações
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Filtra removendo o primeiro post, que já está no Hero */}
                  {posts.slice(1).map((post) => (
                    <GameCard key={post.id} post={post} />
                  ))}
                </div>
              </div>

            </div>
          )}
        </>
      )}

    </div>
  );
}