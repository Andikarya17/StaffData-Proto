
import React, { useState, useCallback, useMemo } from 'react';
import { AppStep, MatchInfo, MatchType, Player, PlayerRole, PlayerStats } from './types';
import { INITIAL_PLAYERS } from './constants';
import PlayerStatCard from './components/PlayerStatCard';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>("INFO");
  const [matchInfo, setMatchInfo] = useState<MatchInfo>({
    date: new Date().toISOString().split('T')[0],
    opponent: "Dallas Mavericks",
    venue: "Crypto.com Arena",
    type: MatchType.RESMI
  });
  const [players, setPlayers] = useState<Player[]>(INITIAL_PLAYERS);
  const [viewMode, setViewMode] = useState<"ON_COURT" | "BENCH">("ON_COURT");
  const [error, setError] = useState<string | null>(null);

  const starterCount = useMemo(() => players.filter(p => p.role === PlayerRole.STARTER).length, [players]);

  const handleUpdateStat = useCallback((playerId: string, statKey: keyof PlayerStats, delta: number) => {
    setPlayers(prev => prev.map(p => {
      if (p.id !== playerId) return p;
      const newValue = Math.max(0, p.stats[statKey] + delta);
      return {
        ...p,
        stats: { ...p.stats, [statKey]: newValue }
      };
    }));
  }, []);

  const handleToggleCourt = useCallback((playerId: string) => {
    setPlayers(prev => prev.map(p => 
      p.id === playerId ? { ...p, isOnCourt: !p.isOnCourt } : p
    ));
  }, []);

  const handleUpdateRole = useCallback((playerId: string, newRole: PlayerRole) => {
    setPlayers(prev => {
      const currentStarters = prev.filter(p => p.role === PlayerRole.STARTER);
      const currentPlayer = prev.find(p => p.id === playerId);
      
      if (newRole === PlayerRole.STARTER && currentPlayer?.role !== PlayerRole.STARTER && currentStarters.length >= 5) {
        const playerToSwapOut = currentStarters[0];
        return prev.map(p => {
          if (p.id === playerId) return { ...p, role: PlayerRole.STARTER };
          if (p.id === playerToSwapOut.id) return { ...p, role: PlayerRole.CADANGAN };
          return p;
        });
      }
      return prev.map(p => p.id === playerId ? { ...p, role: newRole } : p);
    });
    setError(null);
  }, []);

  const goToStats = () => {
    if (starterCount !== 5) {
      setError(`Harus memilih tepat 5 pemain sebagai STARTER! (Saat ini: ${starterCount})`);
      return;
    }
    setError(null);
    setPlayers(prev => prev.map(p => ({
      ...p,
      isOnCourt: p.role === PlayerRole.STARTER
    })));
    setStep("STATS");
  };

  const onCourtPlayers = players.filter(p => p.isOnCourt);
  const benchPlayers = players.filter(p => !p.isOnCourt);

  // Synchronized styles for white input columns
  // Reduced width from 380px to 280px as requested for better proportionality
  const inputContainerWidth = "w-full md:w-[280px]";
  const inputBaseClass = `w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-right px-6 py-2 rounded-2xl border-none focus:ring-2 focus:ring-blue-400 font-bold shadow-md transition-all h-11 flex items-center justify-end`;

  const renderInfoStep = () => (
    <main className="w-full max-w-4xl bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100 dark:border-gray-700">
      <div className="flex justify-center mb-10">
        <div className="bg-gray-50 dark:bg-gray-700 px-12 py-5 rounded-2xl shadow-inner w-full max-w-lg text-center border-b-4 border-gray-100 dark:border-gray-600">
          <h1 className="text-xl font-display font-black text-gray-800 dark:text-gray-100 uppercase tracking-widest">Informasi Pertandingan</h1>
        </div>
      </div>
      
      <div className="space-y-4">
        {/* Date Row */}
        <div className="bg-gray-500 dark:bg-gray-600 rounded-3xl flex flex-col md:flex-row items-center justify-between px-8 py-4 gap-4 md:gap-0 shadow-sm">
          <label className="text-white font-black text-[10px] uppercase tracking-[0.2em] md:w-1/3 text-left w-full">Tanggal Pertandingan</label>
          <div className={`${inputContainerWidth} relative`}>
            <input 
              type="date" 
              value={matchInfo.date} 
              onChange={(e) => setMatchInfo({...matchInfo, date: e.target.value})}
              className={`${inputBaseClass} cursor-pointer block text-sm`} 
            />
          </div>
        </div>

        {/* Opponent Row */}
        <div className="bg-gray-500 dark:bg-gray-600 rounded-3xl flex flex-col md:flex-row items-center justify-between px-8 py-4 gap-4 md:gap-0 shadow-sm">
          <label className="text-white font-black text-[10px] uppercase tracking-[0.2em] md:w-1/3 text-left w-full">Lawan Tanding</label>
          <div className={`${inputContainerWidth}`}>
            <input 
              type="text" 
              placeholder="Tim Lawan"
              value={matchInfo.opponent} 
              onChange={(e) => setMatchInfo({...matchInfo, opponent: e.target.value})}
              className={`${inputBaseClass} placeholder:text-gray-300 dark:placeholder:text-gray-600 text-sm`} 
            />
          </div>
        </div>

        {/* Venue Row */}
        <div className="bg-gray-500 dark:bg-gray-600 rounded-3xl flex flex-col md:flex-row items-center justify-between px-8 py-4 gap-4 md:gap-0 shadow-sm">
          <label className="text-white font-black text-[10px] uppercase tracking-[0.2em] md:w-1/3 text-left w-full">Tempat</label>
          <div className={`${inputContainerWidth}`}>
            <input 
              type="text" 
              placeholder="Lokasi"
              value={matchInfo.venue} 
              onChange={(e) => setMatchInfo({...matchInfo, venue: e.target.value})}
              className={`${inputBaseClass} placeholder:text-gray-300 dark:placeholder:text-gray-600 text-sm`} 
            />
          </div>
        </div>

        {/* Match Type Row */}
        <div className="bg-gray-500 dark:bg-gray-600 rounded-3xl flex flex-col md:flex-row items-center justify-between px-8 py-4 gap-4 md:gap-0 shadow-sm">
          <label className="text-white font-black text-[10px] uppercase tracking-[0.2em] md:w-1/3 text-left w-full">Jenis Pertandingan</label>
          <div className={`${inputContainerWidth} relative`}>
            <select 
              value={matchInfo.type}
              onChange={(e) => setMatchInfo({...matchInfo, type: e.target.value as MatchType})}
              className={`${inputBaseClass} appearance-none pr-10 cursor-pointer block text-sm`}
            >
              {Object.values(MatchType).map(val => (
                <option key={val} value={val} className="text-gray-800">{val}</option>
              ))}
            </select>
            {/* Single chevron icon, perfectly centered vertically */}
            <span className="material-icons absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 dark:text-gray-500 text-xl leading-none">expand_more</span>
          </div>
        </div>
      </div>

      <div className="mt-12 flex justify-end">
        <button 
          onClick={() => setStep("ROSTER")}
          className="bg-[#1F2937] hover:bg-black text-white font-black py-4 px-10 rounded-2xl flex items-center shadow-2xl transition-all active:scale-95 group"
        >
          Lanjut Roster <span className="material-icons ml-3 group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </button>
      </div>
    </main>
  );

  const renderRosterStep = () => (
    <main className="w-full max-w-4xl bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100 dark:border-gray-700">
      <div className="flex flex-col items-center mb-10">
        <div className="bg-gray-100 dark:bg-gray-700 px-12 py-5 rounded-2xl shadow-inner w-full max-w-lg text-center mb-6">
          <h1 className="text-xl font-display font-black text-gray-800 dark:text-gray-100 uppercase tracking-widest">Starter & Cadangan</h1>
        </div>
        <div className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest border-2 transition-all ${starterCount === 5 ? 'bg-green-50 border-green-500 text-green-600' : 'bg-red-50 border-red-500 text-red-600'}`}>
          Pemain Terpilih: {starterCount} / 5
        </div>
      </div>

      {error && (
        <div className="mb-8 p-4 bg-red-50 border-2 border-red-200 text-red-600 rounded-2xl text-center text-sm font-bold animate-bounce shadow-sm">
          {error}
        </div>
      )}

      <div className="space-y-3 mb-12 max-h-[460px] overflow-y-auto pr-2 custom-scrollbar">
        {players.map(player => {
          const isStarter = player.role === PlayerRole.STARTER;
          const isBench = player.role === PlayerRole.CADANGAN;
          
          return (
            <div key={player.id} className="bg-gray-500 dark:bg-gray-600 text-white rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between shadow-md transition-all hover:translate-y-[-2px] hover:shadow-lg">
              <div className="flex items-center space-x-5 w-full sm:w-1/2 mb-4 sm:mb-0 pl-4 border-l-4 border-white/20">
                <span className="material-icons text-white/50">person</span>
                <span className="font-display font-bold text-lg uppercase tracking-tight">{player.name}</span>
              </div>
              
              <div className="flex items-center bg-black/10 dark:bg-gray-900/40 p-1.5 rounded-2xl gap-2 w-full sm:w-auto">
                <button 
                  onClick={() => handleUpdateRole(player.id, PlayerRole.STARTER)}
                  className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-black uppercase text-xs tracking-tighter transition-all duration-300 ${
                    isStarter 
                    ? 'bg-blue-600 text-white shadow-lg scale-105' 
                    : 'bg-transparent text-white/40 hover:text-white/70'
                  }`}
                >
                  <span className="material-icons text-sm">{isStarter ? 'check_circle' : 'circle'}</span>
                  Starter
                </button>

                <button 
                  onClick={() => handleUpdateRole(player.id, PlayerRole.CADANGAN)}
                  className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-black uppercase text-xs tracking-tighter transition-all duration-300 ${
                    isBench 
                    ? 'bg-amber-600 text-white shadow-lg scale-105' 
                    : 'bg-transparent text-white/40 hover:text-white/70'
                  }`}
                >
                  <span className="material-icons text-sm">{isBench ? 'check_circle' : 'circle'}</span>
                  Cadangan
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-between items-center border-t border-gray-100 dark:border-gray-700 pt-10">
        <button 
          onClick={() => setStep("INFO")}
          className="text-gray-400 hover:text-gray-600 font-black py-2 flex items-center uppercase text-xs tracking-widest transition-colors"
        >
          <span className="material-icons mr-2 text-sm">arrow_back</span> Kembali
        </button>
        <button 
          onClick={goToStats}
          className={`flex items-center gap-3 py-5 px-12 rounded-2xl font-black uppercase text-sm tracking-widest shadow-2xl transition-all active:scale-95 ${
            starterCount === 5 
            ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer' 
            : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
          }`}
        >
          Mulai Tracking <span className="material-icons">sports_basketball</span>
        </button>
      </div>
    </main>
  );

  const renderStatsStep = () => (
    <main className="max-w-7xl mx-auto space-y-8 pb-20">
      <header className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-display font-black text-gray-900 dark:text-white mb-2 uppercase tracking-tight">Realtime Tracker</h1>
          <div className="flex items-center gap-3 text-sm font-bold text-gray-400 uppercase tracking-widest">
            <span className="text-gray-800 dark:text-gray-200">{matchInfo.opponent}</span>
            <span>•</span>
            <span>{matchInfo.venue}</span>
            <span>•</span>
            <span className="text-blue-500">{matchInfo.date}</span>
          </div>
        </div>
        <nav className="flex p-1.5 bg-gray-100 dark:bg-gray-700 rounded-2xl self-start md:self-center">
          <button 
            onClick={() => setViewMode("ON_COURT")}
            className={`px-8 py-3 rounded-xl font-black uppercase text-xs transition-all ${viewMode === "ON_COURT" ? 'bg-white dark:bg-gray-800 text-blue-600 shadow-lg' : 'text-gray-400 hover:text-gray-600'}`}
          >
            On Court ({onCourtPlayers.length})
          </button>
          <button 
            onClick={() => setViewMode("BENCH")}
            className={`px-8 py-3 rounded-xl font-black uppercase text-xs transition-all ${viewMode === "BENCH" ? 'bg-white dark:bg-gray-800 text-blue-600 shadow-lg' : 'text-gray-400 hover:text-gray-600'}`}
          >
            Bench ({benchPlayers.length})
          </button>
        </nav>
      </header>

      <div className="grid grid-cols-1 gap-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
        {(viewMode === "ON_COURT" ? onCourtPlayers : benchPlayers).map(player => (
          <PlayerStatCard 
            key={player.id} 
            player={player} 
            onUpdateStat={handleUpdateStat}
            onToggleCourt={handleToggleCourt}
          />
        ))}
        {(viewMode === "ON_COURT" ? onCourtPlayers : benchPlayers).length === 0 && (
          <div className="text-center py-32 bg-white dark:bg-gray-800 rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-700 flex flex-col items-center">
            <span className="material-icons text-8xl text-gray-100 dark:text-gray-700 mb-6">group_off</span>
            <p className="text-gray-400 font-black uppercase tracking-widest">Tidak ada pemain di {viewMode === "ON_COURT" ? "lapangan" : "bangku cadangan"}</p>
          </div>
        )}
      </div>

      <div className="flex justify-center pt-10">
        <button 
          onClick={() => setStep("ROSTER")}
          className="text-gray-400 hover:text-blue-500 font-black uppercase text-xs tracking-widest flex items-center transition-all group px-6 py-3 rounded-full hover:bg-white dark:hover:bg-gray-800 shadow-sm hover:shadow-md"
        >
          <span className="material-icons mr-2 text-sm group-hover:rotate-180 transition-transform duration-700">settings</span> Pengaturan Roster Ulang
        </button>
      </div>

      <div className="fixed bottom-8 right-8 flex flex-col gap-4">
        <button className="p-5 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 hover:scale-110 active:scale-95 transition-all text-gray-800 dark:text-white" onClick={() => document.documentElement.classList.toggle('dark')}>
          <span className="material-icons">brightness_6</span>
        </button>
      </div>
    </main>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col items-center justify-center p-4 md:p-12 font-sans selection:bg-blue-100">
      {step === "INFO" && renderInfoStep()}
      {step === "ROSTER" && renderRosterStep()}
      {step === "STATS" && renderStatsStep()}
    </div>
  );
};

export default App;
