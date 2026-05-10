import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    SafeAreaView,
    ScrollView,
    Dimensions,
    Alert,
    Platform
} from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import { useGame } from '../context/GameContext';
import { Hand } from './Hand';
import { Card } from './Card';
import { BiddingControls } from './BiddingControls';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const GameTable: React.FC = () => {
    const { gameState, leaveRoom, playerId, startGame, foldCard, openThuruppu, playCard, acknowledgeThuruppu, restartGame } = useGame();
    const [confirmation, setConfirmation] = useState<{
        title: string;
        message: string;
        onConfirm: () => void;
    } | null>(null);

    const [isCopied, setIsCopied] = useState(false);

    if (!gameState) return null;

    const copyInviteLink = () => {
        const link = `https://lelam.onrender.com/?room=${gameState.roomCode}`;
        Clipboard.setString(link);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
        Alert.alert('Link Copied', 'Invite link copied to clipboard');
    };

    const myPlayer = gameState.players.find(p => p.id === playerId);
    const mySeat = myPlayer?.seat || 1;
    const isMyTurn = gameState.currentTurnSeat === mySeat;

    const getPlayerAtRelativeSeat = (offset: number) => {
        const targetSeat = ((mySeat - 1 + offset) % 4) + 1;
        return gameState.players.find(p => p.seat === targetSeat);
    };

    const leftPlayer = getPlayerAtRelativeSeat(1);
    const topPlayer = getPlayerAtRelativeSeat(2);
    const rightPlayer = getPlayerAtRelativeSeat(3);

    const handlePlay = (cardId: string) => {
        if (gameState.phase === 'THURUPPU_SELECTION') {
            setConfirmation({
                title: 'Fold Card',
                message: 'Are you sure you want to fold this card as Thuruppu?',
                onConfirm: () => {
                    foldCard(cardId);
                    setConfirmation(null);
                }
            });
            return;
        }

        if (gameState.phase === 'PLAY') {
            if (isMyTurn) {
                playCard(cardId);
            }
        }
    };

    const isTeamA = mySeat === 1 || mySeat === 3;
    const myTeamScore = isTeamA ? gameState.scores.teamA : gameState.scores.teamB;
    const opponentTeamScore = isTeamA ? gameState.scores.teamB : gameState.scores.teamA;
    const myTeamCredits = isTeamA ? (gameState.matchScore?.teamA || 0) : (gameState.matchScore?.teamB || 0);
    const opponentTeamCredits = isTeamA ? (gameState.matchScore?.teamB || 0) : (gameState.matchScore?.teamA || 0);
    const myTeamCoconuts = isTeamA ? (gameState.coconuts?.teamA || 0) : (gameState.coconuts?.teamB || 0);
    const opponentTeamCoconuts = isTeamA ? (gameState.coconuts?.teamB || 0) : (gameState.coconuts?.teamA || 0);

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <Text style={styles.logoText}>LELAM</Text>
                    <View style={styles.roomCodeContainer}>
                        <Text style={styles.roomCodeLabel}>ROOM</Text>
                        <Text style={styles.roomCode}>{gameState.roomCode}</Text>
                    </View>
                </View>

                <View style={styles.headerCenter}>
                    <View style={styles.scoreboard}>
                        <View style={styles.scoreItem}>
                            <Text style={[styles.scoreValue, { color: '#4ade80' }]}>{myTeamScore}</Text>
                            <Text style={styles.scoreSub}>CR:{myTeamCredits}</Text>
                        </View>
                        <Text style={styles.scoreDivider}>/</Text>
                        <View style={styles.scoreItem}>
                            <Text style={[styles.scoreValue, { color: '#f87171' }]}>{opponentTeamScore}</Text>
                            <Text style={styles.scoreSub}>CR:{opponentTeamCredits}</Text>
                        </View>
                    </View>
                </View>

                <TouchableOpacity style={styles.exitButton} onPress={leaveRoom}>
                    <Text style={styles.exitButtonText}>✕</Text>
                </TouchableOpacity>
            </View>

            {/* Table Area */}
            <View style={styles.mainArea}>
                <View style={styles.feltTable}>
                    {/* Trick Area */}
                    <View style={styles.trickArea}>
                        {gameState.trick.length === 0 && (
                            <Text style={styles.trickPlaceholder}>TRICK AREA</Text>
                        )}
                        {gameState.trick.map((play, idx) => {
                            const relativeSeat = (play.seat - mySeat + 4) % 4;
                            let cardStyle: any = {};
                            switch (relativeSeat) {
                                case 0: cardStyle = { bottom: 10, alignSelf: 'center' }; break;
                                case 1: cardStyle = { left: 10, top: '40%' }; break;
                                case 2: cardStyle = { top: 10, alignSelf: 'center' }; break;
                                case 3: cardStyle = { right: 10, top: '40%' }; break;
                            }
                            return (
                                <View key={idx} style={[styles.trickCard, cardStyle]}>
                                    <Card id={play.card} />
                                </View>
                            );
                        })}
                    </View>

                    {/* Players */}
                    {/* Top Player */}
                    <View style={[styles.playerSeat, styles.topSeat]}>
                        <View style={[styles.avatar, !topPlayer?.connected && styles.disconnectedAvatar]}>
                            <Text style={styles.avatarText}>{topPlayer?.name?.charAt(0) || '?'}</Text>
                        </View>
                        <Text style={styles.playerName}>{topPlayer?.name || 'Empty'}</Text>
                    </View>

                    {/* Left Player */}
                    <View style={[styles.playerSeat, styles.leftSeat]}>
                        <View style={[styles.avatar, !leftPlayer?.connected && styles.disconnectedAvatar]}>
                            <Text style={styles.avatarText}>{leftPlayer?.name?.charAt(0) || '?'}</Text>
                        </View>
                        <Text style={styles.playerName}>{leftPlayer?.name || 'Empty'}</Text>
                    </View>

                    {/* Right Player */}
                    <View style={[styles.playerSeat, styles.rightSeat]}>
                        <View style={[styles.avatar, !rightPlayer?.connected && styles.disconnectedAvatar]}>
                            <Text style={styles.avatarText}>{rightPlayer?.name?.charAt(0) || '?'}</Text>
                        </View>
                        <Text style={styles.playerName}>{rightPlayer?.name || 'Empty'}</Text>
                    </View>

                    {/* Me (Bottom) */}
                    <View style={[styles.playerSeat, styles.bottomSeat]}>
                        <View style={[styles.avatar, styles.myAvatar]}>
                            <Text style={styles.avatarText}>{myPlayer?.name?.charAt(0)}</Text>
                        </View>
                        <Text style={styles.playerName}>Me</Text>
                    </View>

                    {/* Trump Pile */}
                    <TouchableOpacity
                        style={styles.trumpPile}
                        onPress={() => {
                            if (gameState.phase === 'PLAY' && isMyTurn && gameState.thuruppu.card && !gameState.thuruppu.open) {
                                setConfirmation({
                                    title: 'Open Thuruppu',
                                    message: 'Are you sure you want to open the Thuruppu (Trump) card?',
                                    onConfirm: () => openThuruppu()
                                });
                            }
                        }}
                    >
                        {gameState.thuruppu.card && !gameState.thuruppu.open ? (
                            <View style={styles.closedTrump}>
                                <Text style={{ fontSize: 24 }}>🐲</Text>
                            </View>
                        ) : gameState.thuruppu.card && gameState.thuruppu.open ? (
                            <Card id={gameState.thuruppu.card} />
                        ) : (
                            <Text style={styles.trumpPlaceholder}>TRUMP</Text>
                        )}
                    </TouchableOpacity>

                    {/* Phase Info */}
                    <View style={styles.phaseInfo}>
                        <Text style={styles.phaseLabel}>PHASE</Text>
                        <Text style={styles.phaseValue}>{gameState.phase.replace(/_/g, ' ')}</Text>
                        {gameState.currentBid && (
                            <View style={styles.activeBidContainer}>
                                <Text style={styles.bidPoints}>{gameState.currentBid.points}</Text>
                                <Text style={styles.bidTeam}>{gameState.currentBid.team}</Text>
                            </View>
                        )}
                    </View>

                    {/* Turn Indicator */}
                    <View style={styles.turnIndicator}>
                        <View style={styles.turnDot} />
                        <Text style={styles.turnText}>
                            {gameState.players.find(p => p.seat === gameState.currentTurnSeat)?.name || `Seat ${gameState.currentTurnSeat}`}
                        </Text>
                    </View>

                    {/* Bidding Controls Overlay */}
                    <View style={styles.biddingOverlay}>
                        <BiddingControls />
                    </View>
                </View>

                {/* Lobby Modal */}
                {gameState.phase === 'LOBBY' && (
                    <View style={styles.overlayModal}>
                        <View style={styles.modalContent}>
                            <Text style={styles.modalTitle}>Waiting for Players</Text>
                            <View style={styles.lobbyCount}>
                                <Text style={styles.lobbyCountBig}>{gameState.players.length}</Text>
                                <Text style={styles.lobbyCountSmall}>/ 4 JOINED</Text>
                            </View>

                            <View style={styles.lobbyPlayers}>
                                {[0, 1, 2, 3].map(i => {
                                    const p = gameState.players[i];
                                    return (
                                        <View key={i} style={styles.lobbyPlayerItem}>
                                            <View style={[styles.lobbyAvatar, p ? (p.connected ? styles.pConnected : styles.pDisconnected) : styles.pEmpty]}>
                                                <Text style={styles.lobbyAvatarText}>{p ? p.name.charAt(0) : '?'}</Text>
                                            </View>
                                            <Text style={styles.lobbyPlayerName} numberOfLines={1}>{p ? p.name : 'Empty'}</Text>
                                        </View>
                                    );
                                })}
                            </View>

                            <View style={styles.inviteContainer}>
                                <Text style={styles.inviteLabel}>Invite Link</Text>
                                <View style={styles.inviteLinkRow}>
                                    <Text style={styles.inviteLinkText} numberOfLines={1}>
                                        lelam.onrender.com/?room={gameState.roomCode}
                                    </Text>
                                    <TouchableOpacity style={styles.copyBtn} onPress={copyInviteLink}>
                                        <Text style={styles.copyBtnText}>{isCopied ? 'Copied' : 'Copy'}</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>

                            {myPlayer?.isHost && gameState.players.length === 4 ? (
                                <TouchableOpacity style={styles.startBtn} onPress={startGame}>
                                    <Text style={styles.startBtnText}>Start Game</Text>
                                </TouchableOpacity>
                            ) : (
                                <Text style={styles.waitingText}>
                                    {gameState.players.length < 4 ? 'Waiting for more players...' : 'Waiting for host to start...'}
                                </Text>
                            )}
                        </View>
                    </View>
                )}

                {/* Scoring Modal */}
                {gameState.phase === 'SCORING' && (
                    <View style={styles.overlayModal}>
                        <View style={styles.modalContent}>
                            <Text style={styles.scoreTitle}>Round Over</Text>
                            <View style={styles.scoringGrid}>
                                <View style={styles.scoringItem}>
                                    <Text style={styles.scoringLabel}>Team A</Text>
                                    <Text style={[styles.scoringValue, gameState.scores.teamA >= (gameState.currentBid?.points || 0) && { color: '#fbbf24' }]}>{gameState.scores.teamA}</Text>
                                </View>
                                <View style={styles.scoringItem}>
                                    <Text style={styles.scoringLabel}>Team B</Text>
                                    <Text style={[styles.scoringValue, gameState.scores.teamB >= (gameState.currentBid?.points || 0) && { color: '#fbbf24' }]}>{gameState.scores.teamB}</Text>
                                </View>
                            </View>
                            <TouchableOpacity style={styles.nextBtn} onPress={restartGame}>
                                <Text style={styles.nextBtnText}>Play Next Game</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}

                {/* Trump Reveal Modal */}
                {gameState.thuruppu.open && gameState.thuruppu.card && !gameState.thuruppuRevealAck?.includes(playerId || '') && (
                    <View style={styles.overlayModal}>
                        <View style={styles.modalContent}>
                            <Text style={styles.modalTitle}>Trump Revealed!</Text>
                            <View style={{ marginVertical: 30 }}>
                                <Card id={gameState.thuruppu.card} />
                            </View>
                            <TouchableOpacity style={styles.ackBtn} onPress={acknowledgeThuruppu}>
                                <Text style={styles.ackBtnText}>I Have Seen It</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}

                {/* Confirmation Alert */}
                {confirmation && (
                    <View style={styles.overlayModal}>
                        <View style={styles.modalContent}>
                            <Text style={styles.confirmTitle}>{confirmation.title}</Text>
                            <Text style={styles.confirmMessage}>{confirmation.message}</Text>
                            <View style={styles.confirmActions}>
                                <TouchableOpacity style={styles.secondaryBtn} onPress={() => setConfirmation(null)}>
                                    <Text style={styles.secondaryBtnText}>Cancel</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.primaryBtn} onPress={confirmation.onConfirm}>
                                    <Text style={styles.primaryBtnText}>Confirm</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                )}
            </View>

            {/* Hand Area */}
            <View style={styles.handArea}>
                <Hand cards={myPlayer?.hand || []} onPlay={handlePlay} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f172a',
    },
    header: {
        height: 60,
        backgroundColor: 'rgba(0,0,0,0.4)',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.05)',
    },
    headerLeft: {
        flex: 1,
    },
    logoText: {
        color: '#60a5fa',
        fontWeight: '900',
        fontSize: 18,
    },
    roomCodeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    roomCodeLabel: {
        color: '#6b7280',
        fontSize: 8,
        fontWeight: 'bold',
    },
    roomCode: {
        color: '#eab308',
        fontSize: 12,
        fontWeight: 'bold',
        fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    },
    headerCenter: {
        flex: 2,
        alignItems: 'center',
    },
    scoreboard: {
        flexDirection: 'row',
        backgroundColor: 'rgba(0,0,0,0.4)',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 10,
        alignItems: 'center',
        gap: 12,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    scoreItem: {
        alignItems: 'center',
    },
    scoreValue: {
        fontSize: 18,
        fontWeight: '900',
    },
    scoreSub: {
        fontSize: 8,
        color: '#9ca3af',
        fontWeight: 'bold',
    },
    scoreDivider: {
        color: 'rgba(255,255,255,0.2)',
        fontSize: 18,
    },
    exitButton: {
        width: 32,
        height: 32,
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(239, 68, 68, 0.2)',
    },
    exitButtonText: {
        color: '#f87171',
        fontSize: 16,
        fontWeight: 'bold',
    },
    mainArea: {
        flex: 1,
        padding: 10,
        justifyContent: 'center',
    },
    feltTable: {
        width: '100%',
        aspectRatio: 1,
        backgroundColor: '#1a4731',
        borderRadius: 100,
        borderWidth: 10,
        borderColor: '#251810',
        position: 'relative',
        justifyContent: 'center',
        alignItems: 'center',
    },
    trickArea: {
        width: '50%',
        aspectRatio: 1,
        borderRadius: 100,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        backgroundColor: 'rgba(255,255,255,0.05)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    trickPlaceholder: {
        color: 'rgba(255,255,255,0.1)',
        fontWeight: 'bold',
        fontSize: 10,
        letterSpacing: 2,
    },
    trickCard: {
        position: 'absolute',
    },
    playerSeat: {
        position: 'absolute',
        alignItems: 'center',
        zIndex: 20,
    },
    topSeat: { top: -25, alignSelf: 'center' },
    bottomSeat: { bottom: -25, alignSelf: 'center' },
    leftSeat: { left: -25, top: '45%' },
    rightSeat: { right: -25, top: '45%' },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#334155',
        borderWidth: 3,
        borderColor: '#251810',
        justifyContent: 'center',
        alignItems: 'center',
    },
    myAvatar: {
        backgroundColor: '#2563eb',
    },
    disconnectedAvatar: {
        opacity: 0.5,
        backgroundColor: '#4b5563',
    },
    avatarText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    playerName: {
        color: '#fff',
        fontSize: 10,
        backgroundColor: 'rgba(0,0,0,0.6)',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
        marginTop: 4,
    },
    trumpPile: {
        position: 'absolute',
        top: '15%',
        left: '15%',
        width: 50,
        height: 70,
        borderRadius: 6,
        borderWidth: 1,
        borderStyle: 'dashed',
        borderColor: 'rgba(251, 191, 36, 0.3)',
        justifyContent: 'center',
        alignItems: 'center',
        transform: [{ rotate: '-15deg' }],
    },
    closedTrump: {
        width: '100%',
        height: '100%',
        backgroundColor: '#1e3a8a',
        borderRadius: 6,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    trumpPlaceholder: {
        color: 'rgba(251, 191, 36, 0.3)',
        fontSize: 8,
        fontWeight: 'bold',
    },
    phaseInfo: {
        position: 'absolute',
        top: '10%',
        right: '10%',
        alignItems: 'flex-end',
    },
    phaseLabel: {
        color: '#9ca3af',
        fontSize: 8,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    phaseValue: {
        color: '#fbbf24',
        fontSize: 12,
        fontWeight: 'bold',
    },
    activeBidContainer: {
        backgroundColor: 'rgba(37, 99, 235, 0.2)',
        padding: 4,
        borderRadius: 6,
        marginTop: 4,
        alignItems: 'flex-end',
        borderWidth: 1,
        borderColor: 'rgba(37, 99, 235, 0.3)',
    },
    bidPoints: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '900',
    },
    bidTeam: {
        color: '#93c5fd',
        fontSize: 8,
        fontWeight: 'bold',
    },
    turnIndicator: {
        position: 'absolute',
        top: '25%',
        alignSelf: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.6)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        gap: 6,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    turnDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#22c55e',
    },
    turnText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    biddingOverlay: {
        position: 'absolute',
        width: '80%',
        zIndex: 50,
    },
    overlayModal: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.7)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 100,
        padding: 20,
    },
    modalContent: {
        backgroundColor: '#0f172a',
        borderRadius: 20,
        padding: 24,
        width: '100%',
        maxWidth: 320,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    modalTitle: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    lobbyCount: {
        backgroundColor: 'rgba(0,0,0,0.3)',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'flex-end',
        marginBottom: 24,
    },
    lobbyCountBig: {
        color: '#3b82f6',
        fontSize: 32,
        fontWeight: '900',
    },
    lobbyCountSmall: {
        color: '#6b7280',
        fontSize: 12,
        fontWeight: 'bold',
        marginLeft: 6,
        marginBottom: 6,
    },
    lobbyPlayers: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        marginBottom: 32,
    },
    lobbyPlayerItem: {
        alignItems: 'center',
        width: '24%',
    },
    lobbyAvatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
    },
    pConnected: { backgroundColor: '#2563eb', borderColor: '#60a5fa' },
    pDisconnected: { backgroundColor: '#4b5563', borderColor: '#6b7280', opacity: 0.5 },
    pEmpty: { backgroundColor: '#1e293b', borderColor: '#334155', borderStyle: 'dashed' },
    lobbyAvatarText: { color: '#fff', fontWeight: 'bold' },
    lobbyPlayerName: { color: '#9ca3af', fontSize: 8, marginTop: 4 },
    startBtn: {
        backgroundColor: '#10b981',
        paddingVertical: 14,
        width: '100%',
        borderRadius: 12,
        alignItems: 'center',
    },
    startBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
    waitingText: { color: '#3b82f6', fontSize: 12, fontWeight: 'medium' },
    handArea: {
        height: 150,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    confirmTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
    confirmMessage: { color: '#9ca3af', fontSize: 14, textAlign: 'center', marginBottom: 24 },
    confirmActions: { flexDirection: 'row', gap: 12, width: '100%' },
    primaryBtn: { flex: 1, backgroundColor: '#2563eb', paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
    primaryBtnText: { color: '#fff', fontWeight: 'bold' },
    secondaryBtn: { flex: 1, backgroundColor: 'rgba(255,255,255,0.05)', paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
    secondaryBtnText: { color: '#fff', fontWeight: 'bold' },
    scoreTitle: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
    scoringGrid: { flexDirection: 'row', gap: 40, marginBottom: 32 },
    scoringItem: { alignItems: 'center' },
    scoringLabel: { color: '#6b7280', fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase' },
    scoringValue: { color: '#fff', fontSize: 40, fontWeight: '900' },
    nextBtn: { backgroundColor: '#10b981', paddingVertical: 14, width: '100%', borderRadius: 12, alignItems: 'center' },
    nextBtnText: { color: '#fff', fontWeight: 'bold' },
    ackBtn: { backgroundColor: '#fbbf24', paddingVertical: 14, width: '100%', borderRadius: 12, alignItems: 'center' },
    ackBtnText: { color: '#000', fontWeight: 'bold' },
    inviteContainer: {
        width: '100%',
        backgroundColor: 'rgba(0,0,0,0.3)',
        padding: 12,
        borderRadius: 12,
        marginBottom: 24,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    inviteLabel: {
        color: '#6b7280',
        fontSize: 8,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        marginBottom: 8,
    },
    inviteLinkRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    inviteLinkText: {
        flex: 1,
        color: '#9ca3af',
        fontSize: 10,
        fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    },
    copyBtn: {
        backgroundColor: 'rgba(255,255,255,0.1)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
    },
    copyBtnText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: 'bold',
    },
});
