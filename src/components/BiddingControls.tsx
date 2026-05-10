import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useGame } from '../context/GameContext';

export const BiddingControls: React.FC = () => {
    const { gameState, playerId, placeBid, passBid } = useGame();

    if (!gameState || (gameState.phase !== 'BIDDING' && gameState.phase !== 'BIDDING_PHASE_B' && gameState.phase !== 'BIDDING_PHASE_C')) return null;

    const myPlayer = gameState.players.find(p => p.id === playerId);
    if (!myPlayer) return null;

    const isMyTurn = gameState.currentTurnSeat === myPlayer.seat;
    const currentHighBid = gameState.currentBid?.points || 13; // default below 14

    // Filter Options based on Phase
    let availableOptions: number[] = [];
    if (gameState.phase === 'BIDDING') { // Phase 1
        availableOptions = [14, 15, 16, 17, 18, 19];
    } else { // Phase 2 (B or C)
        availableOptions = [24, 28];
    }

    if (!isMyTurn) {
        return (
            <View style={styles.waitingContainer}>
                <Text style={styles.waitingLabel}>Waiting for</Text>
                <Text style={styles.waitingPlayer}>
                    Seat {gameState.currentTurnSeat}
                </Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Place Your Bid</Text>

            <View style={styles.optionsGrid}>
                {availableOptions.map(points => {
                    const isDisabled = points <= currentHighBid;
                    return (
                        <TouchableOpacity
                            key={points}
                            onPress={() => placeBid(points)}
                            disabled={isDisabled}
                            style={[
                                styles.bidButton,
                                isDisabled ? styles.disabledBidButton : styles.activeBidButton
                            ]}
                        >
                            <Text style={[
                                styles.bidButtonText,
                                isDisabled ? styles.disabledBidButtonText : styles.activeBidButtonText
                            ]}>
                                {points}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>

            <TouchableOpacity
                onPress={passBid}
                style={styles.passButton}
            >
                <Text style={styles.passButtonText}>Pass</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'rgba(0,0,0,0.8)',
        padding: 20,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        width: '100%',
    },
    title: {
        textAlign: 'center',
        color: 'rgba(255,255,255,0.8)',
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: 2,
        fontSize: 12,
        marginBottom: 16,
    },
    optionsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
        marginBottom: 20,
        justifyContent: 'center',
    },
    bidButton: {
        width: '22%',
        aspectRatio: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
    },
    activeBidButton: {
        backgroundColor: '#2563eb',
    },
    disabledBidButton: {
        backgroundColor: 'rgba(255,255,255,0.05)',
    },
    bidButtonText: {
        fontWeight: '900',
        fontSize: 18,
    },
    activeBidButtonText: {
        color: '#fff',
    },
    disabledBidButtonText: {
        color: 'rgba(255,255,255,0.2)',
    },
    passButton: {
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        borderWidth: 1,
        borderColor: 'rgba(239, 68, 68, 0.2)',
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: 'center',
    },
    passButtonText: {
        color: '#ef4444',
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    waitingContainer: {
        backgroundColor: 'rgba(0,0,0,0.4)',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        alignItems: 'center',
    },
    waitingLabel: {
        color: '#9ca3af',
        fontSize: 12,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    waitingPlayer: {
        color: '#eab308', // yellow-500
        fontSize: 20,
        fontWeight: 'bold',
        marginTop: 4,
    },
});
