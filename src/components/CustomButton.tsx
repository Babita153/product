import React from 'react';
import {ActivityIndicator, StyleSheet, Text, TouchableOpacity,} from 'react-native';

type Props = {
  title: string;
  onPress: () => void;
  loading?: boolean;
}

export const CustomButton = ({title, onPress, loading = false}: Props) => {
  return(
    <TouchableOpacity style ={styles.button} onPress= {onPress} disabled={loading}>
     {loading ? (
       <ActivityIndicator color="#fff" />
     ) : (
       <Text style = {styles.text}>{title}</Text>
     )
     }
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: '100%',
    height: 38,
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#283D60',
    borderRadius: 20,
  },

  text:{
    color:"#fff",
    fontSize: 13,
    fontWeight: '700',
  },

});
