import { Image, StyleSheet, TouchableOpacity, View, } from 'react-native';

import { useAppSelector } from '../../../../hooks';

type Props = {
  onWishlistPress: () => void;
  onCartPress: () => void;
  onProfilePress: () => void;
};

export const HeaderActions = ({onWishlistPress, onCartPress, onProfilePress,}: Props) => {

  const user = useAppSelector(state => state.user.user);

  return (
    <View style={styles.container}>

      <TouchableOpacity activeOpacity={0.7} onPress={onWishlistPress}>
        <Image source={require('../../../../assets/heart.png')} style={styles.icon}/>
      </TouchableOpacity>


      <TouchableOpacity activeOpacity={0.7} onPress={onCartPress}>
        <Image source={require('../../../../assets/shopping-bag.png')} style={styles.icon}/>
      </TouchableOpacity>


      <TouchableOpacity activeOpacity={0.7} onPress={onProfilePress}>
        <Image
          source={user?.profileImage
              ? {uri: user.profileImage}
              : require('../../../../assets/user.png')
          }
          style={styles.profileIcon}
        />
      </TouchableOpacity>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap : 4,
    alignItems: 'center',
  },

  icon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },

  profileIcon: {
    width: 24,
    height: 24,
    borderRadius: 16,
  },
});