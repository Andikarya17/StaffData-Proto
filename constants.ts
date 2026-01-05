
import { Player, PlayerRole } from './types';

export const INITIAL_PLAYERS: Player[] = [
  {
    id: '1',
    name: 'Lebron James',
    role: PlayerRole.STARTER,
    isOnCourt: true,
    stats: { points: 28, rebounds: 8, assists: 7, steals: 2, blocks: 3, turnovers: 1, ftMade: 6, fta: 7, fgMade: 10, fga: 18, threePMade: 3, threePA: 7 }
  },
  {
    id: '2',
    name: 'Anthony Davis',
    role: PlayerRole.STARTER,
    isOnCourt: true,
    stats: { points: 25, rebounds: 13, assists: 4, steals: 1, blocks: 2, turnovers: 2, ftMade: 5, fta: 6, fgMade: 11, fga: 20, threePMade: 1, threePA: 4 }
  },
  {
    id: '3',
    name: 'D\'Angelo Russel',
    role: PlayerRole.STARTER,
    isOnCourt: false,
    stats: { points: 12, rebounds: 2, assists: 8, steals: 1, blocks: 0, turnovers: 3, ftMade: 2, fta: 2, fgMade: 4, fga: 10, threePMade: 2, threePA: 6 }
  },
  {
    id: '4',
    name: 'Austin Reaves',
    role: PlayerRole.STARTER,
    isOnCourt: true,
    stats: { points: 15, rebounds: 4, assists: 5, steals: 1, blocks: 0, turnovers: 2, ftMade: 3, fta: 3, fgMade: 6, fga: 12, threePMade: 2, threePA: 5 }
  },
  {
    id: '5',
    name: 'Rui Hachimura',
    role: PlayerRole.STARTER,
    isOnCourt: false,
    stats: { points: 10, rebounds: 5, assists: 2, steals: 1, blocks: 1, turnovers: 1, ftMade: 3, fta: 4, fgMade: 4, fga: 9, threePMade: 1, threePA: 3 }
  },
  {
    id: '6',
    name: 'Taurean Prince',
    role: PlayerRole.CADANGAN,
    isOnCourt: false,
    stats: { points: 9, rebounds: 3, assists: 2, steals: 1, blocks: 1, turnovers: 1, ftMade: 2, fta: 2, fgMade: 3, fga: 8, threePMade: 1, threePA: 4 }
  },
  {
    id: '7',
    name: 'Max Christie',
    role: PlayerRole.CADANGAN,
    isOnCourt: false,
    stats: { points: 6, rebounds: 2, assists: 1, steals: 0, blocks: 1, turnovers: 1, ftMade: 1, fta: 2, fgMade: 2, fga: 6, threePMade: 1, threePA: 4 }
  }
];
