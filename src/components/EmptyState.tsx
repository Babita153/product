import React from 'react';
import {StyleSheet,Text,TouchableOpacity,View,} from 'react-native';

type Props = {
  title?: string;
  message: string;
  buttonText?: string;
  onButtonPress?: () => void;
};

export const EmptyState = ({title,message,buttonText,onButtonPress,}: Props) => {
  return (
    <View style={styles.container}>
      {title && ( <Text style={styles.title}>{title}</Text>)}
      
      <Text style={styles.message}>{message}</Text>

      {buttonText && onButtonPress && (
        <TouchableOpacity
          style={styles.button}
          onPress={onButtonPress}
          activeOpacity={0.7}>
          <Text style={styles.buttonText}>{buttonText}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
    color: '#222',
  },

  message: {
    fontSize: 14,
    color: '#777',
    textAlign: 'center',
  },

  button: {
    marginTop: 20,
    backgroundColor: '#283D60',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },

  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
});