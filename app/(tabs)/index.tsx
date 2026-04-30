import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function Index() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      
      <Text style={styles.title}>
        Hello, my name is BAMIDELE OLORUNISHOLA GABRIEL
      </Text>

      <Text style={styles.subtitle}>
        This is my first React Native App 🚀
      </Text>

      <Text style={styles.counter}>
        You clicked {count} times
      </Text>

      <View style={styles.buttonContainer}>
        <Button 
          title="Click Me"
          onPress={() => setCount(count + 1)}
          color="#007AFF"
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    color: '#666',
  },
  counter: {
    fontSize: 18,
    marginBottom: 20,
    color: 'blue',
    fontWeight: '600',
  },
  buttonContainer: {
    width: '80%',
  },
}); 