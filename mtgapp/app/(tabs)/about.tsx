import { View, StyleSheet, Pressable, Text, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { create } from 'zustand';


  type State = {
    player1: number,
    player2: number,

  };

  type Action = {
    updatePlayer1health:(player1: State['player1']) => void
    updatePlayer2health:(player1: State['player2']) => void
  }

  const playerhealth = create<State & Action>((set) =>({
    player1: 40,
    player2: 40,
    updatePlayer1health: (player1) => set(()=> ({
      player1: player1
    })),
    updatePlayer2health: (player2) => set(()=> ({
      player2: player2
    })),


  }))

export default function gamescreen() {
const updateplayer1heath =playerhealth((state) => state.updatePlayer1health)

  const sections = [
    { id: '1', title: 'player1', route: '/about', color: '#FF6B6B', health: playerhealth((state) => state.player1)},
    { id: '2', title: 'player2', route: '/modal2', color: '#4ECDC4', health: '40' },
    { id: '3', title: 'player3', route: '/modal3', color: '#45B7D1', health: '40' },
    { id: '4', title: 'player4', route: '/modal4', color: '#96CEB4', health: '40' },
  ];


  return (
    <View style={styles.container}>
  <View style={styles.row}>
    {sections.slice(0, 2).map((item) => (
      /* The parent element for each item in the map */
      <View
        key={item.id} 
        style={[styles.box, { backgroundColor: item.color }]} 
        
      >
        <TouchableOpacity style={styles.health} onPress={() => router.push(item.route as any)} >
          <Text style={styles.text}>{item.health}</Text>
        </TouchableOpacity>
      </View>
    ))}
  </View>
      <View style={styles.row}>
        {sections.slice(2, 4).map((item) => (
          <Pressable 
            key={item.id} 
            style={[styles.box, { backgroundColor: item.color }]} 
            onPress={() => router.push(item.route as any)}
          >
            <Text style={styles.text}>{item.title}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  row: { flex: 1, flexDirection: 'row' },
  box: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5,
    borderRadius: 10,
  },
  text: { color: 'white', fontWeight: 'bold' },
   health: {
    width: 100,
    height: 100,
    backgroundColor: 'blue',
  },
});