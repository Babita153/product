import React, { useState } from 'react';
import { Text, StyleSheet, View, Alert, TouchableOpacity, ScrollView, Image, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CommonActions } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';

import {BackButton, CustomButton, CustomInput } from '../../../components/index';
import { useAppDispatch, useAppSelector } from '../../../hooks'
import { updateUser } from '../../../redux/userSlice';

const EditProfile = ({ navigation }: any) => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user.user);
  const [profileImage, setProfileImage] = useState(user?.profileImage || null);

  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    gender: user?.gender || '',
  });


  const openGallery = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission Required', 'Please allow gallery permission.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync();

    if (!result.canceled) {
      const uri = result.assets[0]?.uri;

      if (uri) {
        setProfileImage(uri);
      }
    }
  };

  const openCamera = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      Alert.alert('Permission Required', 'Please allow camera permission.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      quality: 0.8,
      allowsEditing: true,
      aspect: [1, 1],
    });

    if (!result.canceled) {
      const uri = result.assets[0]?.uri;
      if (uri) {
        setProfileImage(uri);
      }
    }
  };

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = () => {
    if (!form.name || !form.email || !form.phone || !form.gender) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    const updatedUser = {
      ...user,
      name: form.name,
      email: form.email,
      phone: form.phone,
      gender: form.gender,
      password: user?.password ?? '',
      profileImage: profileImage,
    };

    dispatch(updateUser(updatedUser));

    Alert.alert('Success', 'Profile updated successfully');
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
    >
      <View style={styles.header}>
        <BackButton onPress={() => navigation.dispatch({ type: 'GO_BACK' })}/>
        <Text style={styles.title}>Edit Profile</Text>
      </View>

      <ScrollView>
        <TouchableOpacity
          style={styles.imageContainer}
          onPress={() => {
            Alert.alert('Change Profile Photo',
              'Choose an option',
              [
                { text: 'Camera', onPress: openCamera, },
                { text: 'Gallery', onPress: openGallery, },
                { text: 'Cancel', style: 'cancel' },
              ],
            );
          }}
        >
          <Image
            source={profileImage
              ? { uri: profileImage }
              : require('../../../assets/user.png')} 
              style={styles.profileImage}/>

          <Text style={styles.changeImage}>Change Photo</Text>
        </TouchableOpacity>

        <CustomInput
          label="Name"
          placeholder="Enter Name"
          value={form.name}
          onChangeText={(value) => handleChange('name', value)}
        />

        <CustomInput
          label="Email"
          placeholder="Enter email"
          value={form.email}
          onChangeText={(value) => handleChange('email', value)}
        />

        <CustomInput
          label="Phone Number"
          placeholder="Enter Phone Number"
          value={form.phone}
          onChangeText={(value) => handleChange('phone', value)}
        />

        <CustomInput
          label="Gender"
          placeholder="Enter Gender"
          value={form.gender}
          onChangeText={(value) => handleChange('gender', value)}
        />

        <CustomButton title="Save Changes" onPress={handleSave} />
      </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default EditProfile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  header: {
    flexDirection: 'row',
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },

  imageContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },

  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },

  changeImage: {
    marginTop: 10,
    color: 'black',
    fontWeight: 200,
  },
});
