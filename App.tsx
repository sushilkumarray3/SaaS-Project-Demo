/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StyleSheet, Text, View, SafeAreaView } from 'react-native';
import Config from 'react-native-config';

function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>WLSample App</Text>
        <View style={styles.infoContainer}>
          <Text style={styles.label}>Environment :</Text>
          <Text style={styles.value}>{Config.NODE_ENV || 'Not set'}</Text>
        </View>
        <View style={styles.infoContainer}>
          <Text style={styles.label}>App Name :</Text>
          <Text style={styles.value}>{Config.APP_NAME || 'WLSample'}</Text>
        </View>
        <Text style={styles.status}>✅ App is running successfully!</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 30,
    textAlign: 'center',
  },
  infoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    flex: 1,
  },
  value: {
    fontSize: 16,
    fontWeight: '500',
    color: '#007AFF',
    flex: 2,
    textAlign: 'right',
  },
  status: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginTop: 30,
    textAlign: 'center',
  },
});

export default App;
