import React, { createContext, useContext, useEffect, useState } from 'react';
import { socket } from '../socket';
import type { GameState } from '../types';

interface GameContextType {
    gameState: GameState | null;
    isConnected: boolean;
    playerId: string | null;
    createRoom: (name: string) => Promise<void>;
    joinRoom: (code: string, name: string) => Promise<void>;
    startGame: () => void;
    leaveRoom: () => void;
    placeBid: (points: number) => void;
    passBid: () => void;
    foldCard: (cardId: string) => void;
    openThuruppu: () => void;
    playCard: (cardId: string) => void;
    acknowledgeThuruppu: () => void;
    restartGame: () => void;
}

const GameContext = createContext<GameContextType | null>(null);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [gameState, setGameState] = useState<GameState | null>(null);
    const [isConnected, setIsConnected] = useState(socket.connected);
    const [playerId, setPlayerId] = useState<string | null>(null);

    useEffect(() => {
        function onConnect() {
            setIsConnected(true);
        }
        function onDisconnect() {
            setIsConnected(false);
        }
        function onRoomState(state: GameState) {
            console.log("Room state update:", state);
            setGameState(state);
        }

        socket.on('connect', onConnect);
        socket.on('disconnect', onDisconnect);
        socket.on('room_state', onRoomState);

        return () => {
            socket.off('connect', onConnect);
            socket.off('disconnect', onDisconnect);
            socket.off('room_state', onRoomState);
        };
    }, []);

    const createRoom = (name: string): Promise<void> => {
        return new Promise((resolve, reject) => {
            socket.connect();
            socket.emit('create_room', { playerName: name }, (response: any) => {
                if (response.error) {
                    console.error(response.error);
                    reject(response.error);
                    return;
                }
                setPlayerId(response.playerId);
                resolve();
            });
        });
    };

    const joinRoom = (code: string, name: string): Promise<void> => {
        return new Promise((resolve, reject) => {
            socket.connect();
            socket.emit('join_room', { roomCode: code, playerName: name }, (response: any) => {
                if (response.error) {
                    reject(response.error);
                    return;
                }
                setPlayerId(response.playerId);
                resolve();
            });
        });
    };

    const startGame = () => {
        if (gameState?.roomCode) {
            socket.emit('start_game', { roomCode: gameState.roomCode });
        }
    };

    const leaveRoom = () => {
        socket.disconnect();
        setGameState(null);
        setPlayerId(null);
    }

    const placeBid = (points: number) => {
        if (gameState?.roomCode) {
            socket.emit('place_bid', { roomCode: gameState.roomCode, points });
        }
    };

    const passBid = () => {
        if (gameState?.roomCode) {
            socket.emit('pass_bid', { roomCode: gameState.roomCode });
        }
    };

    const foldCard = (cardId: string) => {
        if (gameState?.roomCode) {
            socket.emit('fold_card', { roomCode: gameState.roomCode, cardId });
        }
    };

    const openThuruppu = () => {
        if (gameState?.roomCode) {
            socket.emit('open_thuruppu', { roomCode: gameState.roomCode });
        }
    };

    const playCard = (cardId: string) => {
        if (gameState?.roomCode) {
            socket.emit('play_card', { roomCode: gameState.roomCode, cardId });
        }
    };

    const acknowledgeThuruppu = () => {
        if (gameState?.roomCode) {
            socket.emit('acknowledge_thuruppu', { roomCode: gameState.roomCode });
        }
    };

    const restartGame = () => {
        if (gameState?.roomCode) {
            socket.emit('restart_game', { roomCode: gameState.roomCode });
        }
    };

    return (
        <GameContext.Provider value={{ gameState, isConnected, playerId, createRoom, joinRoom, startGame, leaveRoom, placeBid, passBid, foldCard, openThuruppu, playCard, acknowledgeThuruppu, restartGame }}>
            {children}
        </GameContext.Provider>
    );
};

export const useGame = () => {
    const context = useContext(GameContext);
    if (!context) throw new Error("useGame must be used within GameProvider");
    return context;
};
