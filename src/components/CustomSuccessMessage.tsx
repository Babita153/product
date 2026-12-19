import { Image, Modal, StyleSheet, Text, View } from 'react-native';

import {CustomButton} from './index';

type Props = {
    visible: boolean;
    title?: string;
    message: string;
    onClose: () => void;
};

export const CustomSuccessMessage = ({ visible, title, message, onClose }: Props) => {
    return (
        <Modal visible={visible} animationType='fade' transparent>
            <View style={styles.overlay}>
                <View style={styles.modal}>
                    <Image style={styles.icon} source={require('../assets/check-mark.png')} />
                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.message}>{message}</Text>
                    <CustomButton title="Ok" onPress={onClose} />
                </View>
            </View>
        </Modal>
    )
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.45)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },

    modal: {
        width: '90%',
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 25,
        alignItems: 'center',
    },

    icon: {
        height: 40,
        width: 40,
        alignItems: "center",
    },

    title: {
        fontSize: 21,
        fontWeight: 'bold',
        color: '#222',
        marginBottom: 8,
    },

    message: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 20,
    },
})