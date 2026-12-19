import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import BottomTabNavigator from './BottomTabNavigator'
import WishlistScreen from '../screens/Main/WishlistScreen';
import AddCart from '../screens/Main/AddCart';
import Profile from '../screens/Main/Profile/Profile';
import EditProfile from '../screens/Main/Profile/EditProfile';
import ProductDetails from '../screens/Main/ProductDetails';
import CameraScreen from '../screens/Main/Gallery/CameraScreen';
import ImagePreview from '../screens/Main/Gallery/ImagePreview';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="BottomTabNavigator" component={BottomTabNavigator} />
      <Stack.Screen name="WishlistScreen" component={WishlistScreen} />
      <Stack.Screen name="AddCart" component={AddCart} />
      <Stack.Screen name="ProductDetails" component={ProductDetails} />
      <Stack.Screen name="Profile" component={Profile} />
      <Stack.Screen name="EditProfile" component={EditProfile} />

      <Stack.Screen name="CameraScreen" component={CameraScreen} />
      <Stack.Screen name="ImagePreview" component={ImagePreview} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
