import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Modal } from 'react-native';

export const CustomModal = ({ visible, onClose, onConfirm }: any) => {
  return (
    <Modal transparent={true} visible={visible} animationType="fade">
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={styles.modalTitle}>Log Out</Text>
          <Text style={styles.modalText}>
            Are you sure you want to{'\n'}log out?
          </Text>

          <View style={styles.modalbutton}>
            <TouchableOpacity style={styles.modalBtnBox} onPress={onClose}>
              <Text style={styles.modalBtnText}>Close</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.modalBtnBox} onPress={onConfirm}>
              <Text style={styles.modalBtnText}>Okay</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};


const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },

  modalView: {
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
  },

  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  modalText: {
    textAlign: 'center',
    fontSize: 15,
    color: 'gray',
    marginBottom: 20,
  },

  modalbutton: {
    flexDirection: 'row',
    width: '90%',
    gap: 10,
  },

  modalBtnBox: {
    flex: 1,
    backgroundColor: '#283D60',
    padding: 12,
    alignItems: 'center',
    borderRadius: 20,
  },

  modalBtnText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },
});
