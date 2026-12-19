import React from 'react';
import { StyleSheet, View, Text, ActivityIndicator } from 'react-native';

const SplashScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.logoText}>Product App</Text> 
      <ActivityIndicator size="small" color="#007AFF" style={styles.spinner} />
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F1F4F8',
  },
  logoText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'black',
  },
  spinner: {
    marginTop: 20,
  },
});


