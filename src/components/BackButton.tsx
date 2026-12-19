import { StyleSheet, Text, TouchableOpacity, } from 'react-native';

type Props = {
  onPress: () => void;
};

export const BackButton = ({onPress}: Props) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.button}
      activeOpacity={0.4}>
      <Text style={styles.text}>‹</Text>
    </TouchableOpacity>
  );
};


const styles = StyleSheet.create({
  button: {
    width: 28,
    height: 27,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },

  text: {
    fontSize: 26,
    color: '#283D60',
    marginTop: -4,
  },
});