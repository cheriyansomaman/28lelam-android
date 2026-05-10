import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card } from './Card';

interface HandProps {
    cards: string[]; // e.g. ["H_J", "D_9"]
    onPlay?: (cardId: string) => void;
}

export const Hand: React.FC<HandProps> = ({ cards, onPlay }) => {
    return (
        <View style={styles.container}>
            <View style={styles.handContainer}>
                {cards.map((cardId, index) => (
                    <View
                        key={cardId}
                        style={[
                            styles.cardWrapper,
                            {
                                zIndex: index,
                                marginLeft: index === 0 ? 0 : -35,
                                transform: [
                                    { rotate: `${(index - (cards.length - 1) / 2) * 5}deg` },
                                    { translateY: Math.abs(index - (cards.length - 1) / 2) * 2 }
                                ]
                            }
                        ]}
                    >
                        <Card
                            id={cardId}
                            onClick={() => onPlay && onPlay(cardId)}
                        />
                    </View>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        height: 120,
        alignItems: 'center',
        justifyContent: 'flex-end',
        width: '100%',
    },
    handContainer: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        paddingBottom: 10,
    },
    cardWrapper: {
        // Shadow and animation will be handled by Card component or wrapper
    },
});
