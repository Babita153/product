import { CommonActions } from '@react-navigation/native';
import { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BackButton, CustomButton, CustomModal } from '../../../components';
import { useAppDispatch, useAppSelector } from '../../../hooks';
import { logout } from '../../../redux/userSlice';

const Profile = ({ navigation }: any) => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user.user);

  const [modalVisible, setModalVisible] = useState(false);

  const handleLogout = () => {
    setModalVisible(false);
    dispatch(logout());
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <BackButton onPress={() => navigation.dispatch({ type: 'GO_BACK' })} />
        <Text style={styles.heading}>My Profile</Text>
      </View>

      <View style={styles.card}>
        <View>
          <Image
            resizeMode="cover"
            style={styles.avatar}
            source={user?.profileImage ? { uri: user.profileImage } : require('../../../assets/user.png')}
          />
        </View>
        <View>
          <Text style={styles.name}>{user?.name || 'User'}</Text>
          <Text>{user?.phone}</Text>
          <Text>{user?.email}</Text>
          <Text>{user?.gender}</Text>
        </View>
      </View>

      <CustomButton
        title="Edit Profile"
        onPress={() => navigation.navigate('EditProfile')}
      />

      <CustomButton title="Log Out" onPress={() => setModalVisible(true)} />

      <CustomModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onConfirm={handleLogout}
      />
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  header: {
    flexDirection: 'row',
    marginBottom: 12,
  },

  heading: {
    flex: 1,
    fontSize: 22,
    fontWeight: '700',
  },

  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginBottom: 10,
    marginTop: 10,
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },

  name: {
    fontSize: 22,
    fontWeight: 400,
    marginTop: 10,
    marginBottom: 5,
    color: 'black',
  },
});
