import React from 'react';
import { StyleSheet, Image } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Home from '../screens/Main/Home/Home';
import Gallery from '../screens/Main/Gallery/Gallery';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false , tabBarShowLabel: false, tabBarStyle: styles.tabBar, }}>
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              style={[styles.icon,{ tintColor: focused ? '#283D60' : '#808080' },]}
              source={require('../assets/home.png')}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Gallery"
        component={Gallery}
        options={{
          tabBarIcon: ({ focused }) => (
            <Image
              style={[styles.icon,{ tintColor: focused ? '#283D60' : '#808080' },]}
              source={require('../assets/image.png')}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;

const styles = StyleSheet.create({
  tabBar: {
    height: 44,
    width: '80%',
    borderRadius: 50,
    borderTopWidth: 0,
    backgroundColor: 'white',
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
    marginLeft: '10%',
  },

  icon: {
    width: 28,
    height: 28,
  },
});
