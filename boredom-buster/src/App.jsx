/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { Search, Gamepad2, X, Maximize2, ExternalLink, LayoutGrid, Flame, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import gamesData from './data/games.json';

export default function App() {
  const [games, setGames] = useState([]);
  const [selectedGame, setSelectedGame] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    setGames(gamesData);
  }, []);

  const categories = useMemo(() => {
    const cats = new Set(games.map(g => g.category));
    return ['All', ...Array.from(cats)];
  }, [games]);

  const filteredGames = useMemo(() => {
    return games.filter(game => {
      const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          game.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || game.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [games, searchQuery, selectedCategory]);

  const handleGameSelect = (game) => {
    setSelectedGame(game);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeGame = () => {
    setSelectedGame(null);
    setIsFullscreen(false);
  };

  return (
    <div className="min-h-screen bg-[#08090b] text-slate-200">
      {/* Header / Nav */}
      <nav className="sticky top-0 z-40 bg-[#0d0f14] border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setSelectedGame(null)}>
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-blue-600/20">
              B
            </div>
            <span className="text-xl font-black tracking-tighter text-white uppercase italic">
              BOREDOM<span className="text-blue-500">BUSTER</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-widest text-slate-400">
            <button 
              onClick={() => {setSelectedGame(null); setSelectedCategory('All'); setSearchQuery('');}} 
              className={`hover:text-white transition-colors pb-1 ${!selectedGame && selectedCategory === 'All' && !searchQuery ? 'text-white border-b-2 border-blue-500' : ''}`}
            >
              Discovery
            </button>
            <button className="hover:text-white transition-colors">Popular</button>
            <button className="hover:text-white transition-colors">Request</button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative group flex items-center">
            <Search className="absolute left-3 w-4 h-4 text-slate-500 group-focus-within:text-blue-500 transition-colors" />
            <input
              type="text"
              placeholder="Search 500+ games..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-slate-900 border border-white/10 rounded-full py-1.5 l-10 pr-4 text-xs w-48 md:w-64 focus:outline-none focus:border-blue-500 transition-all font-medium"
            />
          </div>
          <div className="w-8 h-8 rounded-full bg-slate-800 border border-white/10 hidden sm:block"></div>
        </div>
      </nav>

      <main className="max-w-[1440px] mx-auto p-6 md:p-8 flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        {!selectedGame && (
          <aside className="w-full lg:w-64 flex flex-col gap-6 shrink-0">
            <div className="bg-slate-900/60 backdrop-blur-xl border border-white/5 rounded-2xl p-5 flex flex-col gap-1 shadow-2xl">
              <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-2 mb-3">Categories</h3>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                    selectedCategory === cat
                      ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20'
                      : 'hover:bg-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${selectedCategory === cat ? 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]' : 'bg-slate-700'}`}></span>
                  {cat}
                </button>
              ))}
            </div>

            <div className="bg-slate-900/60 backdrop-blur-xl border border-white/5 rounded-2xl p-6 shadow-2xl">
              <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-5">System Pulse</h3>
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">Live Players</span>
                    <span className="text-sm font-mono font-bold text-green-400">1,242</span>
                  </div>
                  <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div className="w-2/3 h-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]"></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">Proxy Uptime</span>
                    <span className="text-sm font-mono font-bold text-blue-400">99.9%</span>
                  </div>
                  <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div className="w-[99%] h-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.4)]"></div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        )}

        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            {selectedGame ? (
              <motion.div
                key="player"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                className="space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0d0f14] p-5 rounded-3xl border border-white/5 shadow-2xl">
                  <div className="flex items-center gap-5">
                    <button
                      onClick={closeGame}
                      className="p-2.5 hover:bg-white/10 rounded-2xl transition-all bg-white/5 border border-white/5 active:scale-95"
                    >
                      <X className="w-5 h-5 text-slate-400" />
                    </button>
                    <div>
                      <h2 className="text-2xl font-black text-white tracking-tight">{selectedGame.title}</h2>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-[10px] bg-blue-600/20 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded-md font-black uppercase tracking-widest">
                          {selectedGame.category}
                        </span>
                        <span className="text-xs text-slate-500 font-medium">{selectedGame.description}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setIsFullscreen(!isFullscreen)}
                      className="px-5 py-2.5 bg-slate-900 border border-white/10 hover:border-blue-500/30 rounded-2xl transition-all flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      {isFullscreen ? 'Exit' : 'Full'}
                    </button>
                    <a
                      href={selectedGame.iframeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2.5 bg-white text-black hover:bg-slate-200 rounded-2xl transition-all flex items-center gap-2 text-[10px] font-black uppercase tracking-widest shadow-xl shadow-white/5 active:scale-95"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Launch
                    </a>
                  </div>
                </div>

                <div
                  className={`bg-[#0d0f14] rounded-[2rem] overflow-hidden border border-white/10 shadow-[0_32px_64px_rgba(0,0,0,0.5)] transition-all duration-500 ${
                    isFullscreen ? 'fixed inset-0 z-50 rounded-none' : 'aspect-video w-full'
                  }`}
                >
                  {isFullscreen && (
                    <button
                      onClick={() => setIsFullscreen(false)}
                      className="absolute top-8 right-8 z-50 p-4 bg-black/80 backdrop-blur-md rounded-full text-white hover:bg-black border border-white/10 shadow-2xl"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  )}
                  <iframe
                    src={selectedGame.iframeUrl}
                    className="w-full h-full border-none"
                    title={selectedGame.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>

                <div className="pt-12">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-1.5 h-6 bg-blue-500 rounded-full"></div>
                    <h3 className="text-xl font-black uppercase tracking-tight">More Encounters</h3>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                    {games
                      .filter(g => g.id !== selectedGame.id)
                      .slice(0, 5)
                      .map(game => (
                        <GameCard key={game.id} game={game} onClick={() => handleGameSelect(game)} />
                      ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="listing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-10"
              >
                {/* Hero Section */}
                {searchQuery === '' && selectedCategory === 'All' && (
                   <div className="relative h-[480px] rounded-[3rem] overflow-hidden group border border-white/5 shadow-[0_32px_64px_rgba(0,0,0,0.4)]">
                     <div className="absolute inset-0 bg-gradient-to-t from-[#08090b] via-black/30 to-transparent z-10"></div>
                     <img
                       src={games[0]?.thumbnail}
                       alt={games[0]?.title}
                       className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out opacity-80 group-hover:opacity-100"
                       referrerPolicy="no-referrer"
                     />
                     <div className="absolute bottom-0 left-0 p-10 md:p-14 z-20 w-full flex flex-col md:flex-row justify-between items-end gap-8">
                       <div className="max-w-xl">
                         <span className="px-3 py-1.5 rounded-lg bg-blue-600 text-[10px] font-black uppercase tracking-[0.2em] mb-5 inline-block shadow-lg shadow-blue-600/20">Trending Protocol</span>
                         <h1 className="text-5xl md:text-7xl font-black text-white leading-[0.9] tracking-tighter drop-shadow-2xl italic uppercase">
                           {games[0]?.title}
                         </h1>
                         <p className="text-slate-400 text-base mt-4 font-medium leading-relaxed opacity-90 drop-shadow-md">
                           {games[0]?.description}
                         </p>
                       </div>
                       <button 
                        onClick={() => handleGameSelect(games[0])}
                        className="px-12 py-5 bg-white text-black text-xs font-black rounded-full hover:scale-105 transition-all shadow-2xl shadow-white/5 uppercase tracking-[0.2em] active:scale-95 whitespace-nowrap">
                         EXECUTE MISSION
                       </button>
                     </div>
                   </div>
                )}

                <section>
                  <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-6 bg-blue-500 rounded-full"></div>
                      <h2 className="text-2xl font-black uppercase tracking-tight">
                        {searchQuery ? `Search Results` : selectedCategory === 'All' ? 'System Feed' : `${selectedCategory} Sector`}
                      </h2>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredGames.map(game => (
                      <GameCard key={game.id} game={game} onClick={() => handleGameSelect(game)} />
                    ))}
                  </div>

                  {filteredGames.length === 0 && (
                    <div className="text-center py-32 bg-slate-900/40 rounded-[2.5rem] border border-dashed border-slate-800/50">
                      <div className="w-20 h-20 bg-slate-900 border border-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Search className="w-8 h-8 text-slate-700" />
                      </div>
                      <h3 className="text-xl font-black uppercase tracking-widest text-slate-500 italic">No Data Found</h3>
                      <button 
                        onClick={() => {setSearchQuery(''); setSelectedCategory('All');}}
                        className="mt-6 px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-all"
                      >
                        Reset Terminal
                      </button>
                    </div>
                  )}
                </section>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <footer className="mt-32 py-10 border-t border-white/5 bg-[#0d0f14] text-slate-500 px-8">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-6 text-[9px] font-black uppercase tracking-[0.3em]">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
              <span>Proxy: <span className="text-slate-300">ACTIVE</span></span>
            </div>
            <span className="w-1 h-1 bg-slate-800 rounded-full"></span>
            <span>SECURE ENCRYPTED SESSION</span>
          </div>
          
          <div className="flex items-center gap-10 text-[9px] font-black uppercase tracking-[0.3em]">
            <a href="#" className="hover:text-blue-500 transition-colors">Privileged</a>
            <a href="#" className="hover:text-blue-500 transition-colors">Compliance</a>
            <a href="#" className="hover:text-blue-500 transition-colors">Direct Link</a>
          </div>

          <div className="flex items-center gap-3">
             <div className="w-6 h-6 bg-slate-800 border border-white/10 rounded flex items-center justify-center text-[8px] font-black">V</div>
             <span className="text-[9px] font-black tracking-[0.4em] text-slate-600">VOID.SYS.402</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function GameCard({ game, onClick }) {
  return (
    <motion.div
      layout
      whileHover={{ y: -8, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="group cursor-pointer bg-slate-900/40 backdrop-blur-xl border border-white/5 rounded-3xl p-4 transition-all duration-300 hover:border-blue-500/40 hover:bg-slate-900/80 shadow-xl"
    >
      <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-5 bg-slate-950 border border-white/5">
        <img
          src={game.thumbnail}
          alt={game.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-70 group-hover:opacity-100"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </div>
      <div className="px-1">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h4 className="text-base font-black text-white group-hover:text-blue-400 transition-colors truncate tracking-tight uppercase italic">{game.title}</h4>
          <span className="shrink-0 text-[8px] font-black uppercase tracking-tighter text-blue-500 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
            {game.category}
          </span>
        </div>
        <p className="text-[11px] text-slate-500 group-hover:text-slate-400 line-clamp-2 leading-relaxed transition-colors font-medium">
          {game.description}
        </p>
      </div>
    </motion.div>
  );
}
