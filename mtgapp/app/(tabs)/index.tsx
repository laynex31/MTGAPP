import { View, StyleSheet, Pressable, Text } from 'react-native';
import { router } from 'expo-router';

export default function HomeScreen() {
  const sections = [
    { id: '1', title: 'about', route: '/about', color: '#FF6B6B' },
    { id: '2', title: 'Modal Two', route: '/', color: '#4ECDC4' },
    { id: '3', title: 'Modal Three', route: '/', color: '#45B7D1' },
    { id: '4', title: 'Modal Four', route: '/', color: '#96CEB4' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {sections.slice(0, 2).map((item) => (
          <Pressable 
            key={item.id} 
            style={[styles.box, { backgroundColor: item.color }]} 
            onPress={() => router.push(item.route as any)}
          >
            <Text style={styles.text}>{item.title}</Text>
          </Pressable>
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
  text: { color: 'white', fontWeight: 'bold' }
});