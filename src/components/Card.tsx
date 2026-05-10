import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';

interface CardProps {
    id: string; // e.g., "H_J"
    onClick?: () => void;
    isSelected?: boolean;
    disabled?: boolean;
}

const suitMap: Record<string, { symbol: string, color: string }> = {
    'H': { symbol: '♥', color: '#ef4444' }, // red-500
    'D': { symbol: '♦', color: '#ef4444' }, // red-500
    'C': { symbol: '♣', color: '#1e293b' }, // slate-800
    'S': { symbol: '♠', color: '#1e293b' }, // slate-800
};

export const Card: React.FC<CardProps> = ({ id, onClick, isSelected, disabled }) => {
    const [suitCode, rank] = id.split('_');
    const suit = suitMap[suitCode] || { symbol: '?', color: '#6b7280' };

    return (
        <TouchableOpacity
            onPress={onClick}
            disabled={disabled || !onClick}
            activeOpacity={0.8}
            style={[
                styles.card,
                isSelected && styles.selectedCard,
                { transform: [{ translateY: isSelected ? -20 : 0 }] }
            ]}
        >
            <View style={styles.topRank}>
                <Text style={[styles.rankText, { color: suit.color }]}>{rank}</Text>
            </View>
            <View style={styles.centerSuit}>
                <Text style={[styles.suitText, { color: suit.color }]}>{suit.symbol}</Text>
            </View>
            <View style={styles.bottomRank}>
                <Text style={[styles.rankText, { color: suit.color, transform: [{ rotate: '180deg' }] }]}>{rank}</Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        width: 60,
        height: 90,
        backgroundColor: '#fff',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#e5e7eb',
        padding: 4,
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
        position: 'relative',
    },
    selectedCard: {
        borderColor: '#f97316', // orange-500
        borderWidth: 2,
        shadowColor: '#f97316',
        shadowOpacity: 0.5,
        elevation: 8,
        zIndex: 10,
    },
    topRank: {
        alignSelf: 'flex-start',
    },
    bottomRank: {
        alignSelf: 'flex-end',
    },
    rankText: {
        fontSize: 14,
        fontWeight: 'bold',
    },
    centerSuit: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
    },
    suitText: {
        fontSize: 32,
    },
});
