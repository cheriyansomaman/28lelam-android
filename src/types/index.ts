export interface Player {
    id: string;
    name: string;
    seat: number | null;
    ready: boolean;
    isHost: boolean;
    hand: string[]; // List of Card IDs like "H_J", "D_9"
    avatar?: string;
    connected: boolean;
}

export interface GameState {
    roomCode: string;
    players: Player[];
    deck: string[];
    thuruppu: { card: string | null; ownerSeat: number | null; open: boolean };
    thuruppuRevealAck: string[];
    // Phase logic:
    // LOBBY: waiting for 4 players
    // DEAL_PHASE_1: 4 cards dealt, bidding starts
    // BIDDING: players bid 14-19
    // DEAL_PHASE_2: 4 more cards dealing
    // BIDDING_PHASE_B: 24/28 calls
    // PLAY: trick taking
    // SCORING: round end
    phase: 'LOBBY' | 'DEAL_PHASE_1' | 'BIDDING' | 'THURUPPU_SELECTION' | 'DEAL_PHASE_2' | 'BIDDING_PHASE_B' | 'BIDDING_PHASE_C' | 'PLAY' | 'SCORING';
    currentBid: { points: number; bidderSeat: number; team: string } | null;
    currentTurnSeat: number;
    trick: { seat: number; card: string }[];
    scores: { teamA: number; teamB: number };
    matchScore: { teamA: number; teamB: number };
    coconuts: { teamA: number; teamB: number };
}
