import React from 'react';
import { SafeAreaView, StatusBar, StyleSheet, View } from 'react-native';
import { GameProvider, useGame } from './src/context/GameContext';
import { Lobby } from './src/components/Lobby';
import { GameTable } from './src/components/GameTable';

const GameContent: React.FC = () => {
  const { gameState } = useGame();

  if (!gameState) {
    return <Lobby />;
  }

  return <GameTable />;
};

function App(): React.JSX.Element {
  return (
    <GameProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#000" />
        <View style={styles.content}>
          <GameContent />
        </View>
      </SafeAreaView>
    </GameProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  content: {
    flex: 1,
  },
});

export default App;
