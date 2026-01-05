
import React from 'react';
import { Player, PlayerStats } from '../types';
import StatControl from './StatControl';

interface PlayerStatCardProps {
  player: Player;
  onUpdateStat: (playerId: string, statKey: keyof PlayerStats, delta: number) => void;
  onToggleCourt: (playerId: string) => void;
}

const PlayerStatCard: React.FC<PlayerStatCardProps> = ({ player, onUpdateStat, onToggleCourt }) => {
  const calculatePercent = (made: number, attempt: number) => {
    if (attempt === 0) return '0%';
    return `${Math.round((made / attempt) * 100)}%`;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-md p-8 transition-all">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-400">
            <span className="material-icons text-4xl">account_circle</span>
          </div>
          <div>
            <h3 className="text-2xl font-display font-black text-gray-900 dark:text-white uppercase">{player.name}</h3>
            <span className="inline-block mt-1 text-xs font-bold px-3 py-1 rounded-md bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 uppercase tracking-widest">
              {player.role}
            </span>
          </div>
        </div>
        <button 
          onClick={() => onToggleCourt(player.id)}
          className={`flex items-center gap-3 px-5 py-3 rounded-xl border transition-all ${
            player.isOnCourt 
            ? 'bg-blue-50 border-blue-200 text-blue-600 dark:bg-blue-900/20 dark:border-blue-800' 
            : 'bg-gray-50 border-gray-200 text-gray-400'
          }`}
        >
          <span className="material-icons">{player.isOnCourt ? 'check_box' : 'check_box_outline_blank'}</span>
          <span className="text-sm font-bold uppercase tracking-tight">On Court</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-2">
        {/* Column 1 - Left Labels */}
        <div className="space-y-1">
          <StatControl label="Points" value={player.stats.points} onIncrement={() => onUpdateStat(player.id, 'points', 1)} onDecrement={() => onUpdateStat(player.id, 'points', -1)} />
          <StatControl label="Steals" value={player.stats.steals} onIncrement={() => onUpdateStat(player.id, 'steals', 1)} onDecrement={() => onUpdateStat(player.id, 'steals', -1)} />
          <StatControl label="FT (Made)" value={player.stats.ftMade} onIncrement={() => onUpdateStat(player.id, 'ftMade', 1)} onDecrement={() => onUpdateStat(player.id, 'ftMade', -1)} />
          <StatControl label="FG (Made)" value={player.stats.fgMade} onIncrement={() => onUpdateStat(player.id, 'fgMade', 1)} onDecrement={() => onUpdateStat(player.id, 'fgMade', -1)} />
          <StatControl label="3P (Made)" value={player.stats.threePMade} onIncrement={() => onUpdateStat(player.id, 'threePMade', 1)} onDecrement={() => onUpdateStat(player.id, 'threePMade', -1)} />
        </div>

        {/* Column 2 - Right Labels */}
        <div className="space-y-1">
          <StatControl label="Rebounds" value={player.stats.rebounds} onIncrement={() => onUpdateStat(player.id, 'rebounds', 1)} onDecrement={() => onUpdateStat(player.id, 'rebounds', -1)} labelPosition="right" />
          <StatControl label="Blocks" value={player.stats.blocks} onIncrement={() => onUpdateStat(player.id, 'blocks', 1)} onDecrement={() => onUpdateStat(player.id, 'blocks', -1)} labelPosition="right" />
          <StatControl label="FTA" value={player.stats.fta} onIncrement={() => onUpdateStat(player.id, 'fta', 1)} onDecrement={() => onUpdateStat(player.id, 'fta', -1)} labelPosition="right" />
          <StatControl label="FGA" value={player.stats.fga} onIncrement={() => onUpdateStat(player.id, 'fga', 1)} onDecrement={() => onUpdateStat(player.id, 'fga', -1)} labelPosition="right" />
          <StatControl label="3PA" value={player.stats.threePA} onIncrement={() => onUpdateStat(player.id, 'threePA', 1)} onDecrement={() => onUpdateStat(player.id, 'threePA', -1)} labelPosition="right" />
        </div>

        {/* Column 3 - Teamwork & Efficiency */}
        <div className="space-y-1">
          <StatControl label="Assists" value={player.stats.assists} onIncrement={() => onUpdateStat(player.id, 'assists', 1)} onDecrement={() => onUpdateStat(player.id, 'assists', -1)} labelPosition="right" />
          <StatControl label="Turnovers" value={player.stats.turnovers} onIncrement={() => onUpdateStat(player.id, 'turnovers', 1)} onDecrement={() => onUpdateStat(player.id, 'turnovers', -1)} labelPosition="right" />
          
          <div className="flex items-center gap-4 justify-end h-12">
            <div className="w-28 h-10 flex items-center justify-center rounded-lg bg-blue-600 text-white shadow-sm font-bold text-sm">
              {calculatePercent(player.stats.ftMade, player.stats.fta)}
            </div>
            <span className="text-[10px] font-bold text-gray-500 uppercase min-w-[100px]">FT% Efficiency</span>
          </div>
          <div className="flex items-center gap-4 justify-end h-12">
            <div className="w-28 h-10 flex items-center justify-center rounded-lg bg-indigo-600 text-white shadow-sm font-bold text-sm">
              {calculatePercent(player.stats.fgMade, player.stats.fga)}
            </div>
            <span className="text-[10px] font-bold text-gray-500 uppercase min-w-[100px]">FG% Field Goals</span>
          </div>
          <div className="flex items-center gap-4 justify-end h-12">
            <div className="w-28 h-10 flex items-center justify-center rounded-lg bg-purple-600 text-white shadow-sm font-bold text-sm">
              {calculatePercent(player.stats.threePMade, player.stats.threePA)}
            </div>
            <span className="text-[10px] font-bold text-gray-500 uppercase min-w-[100px]">3P% Outside</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerStatCard;
