import React from 'react';
import {Modal,Pressable,StyleSheet,Text,View,} from 'react-native';

import { CameraRatio } from '../hooks';

type Props = {
    visible: boolean;
    ratio: CameraRatio;
    flash: 'on' | 'off';
    onSelectRatio: (value: CameraRatio) => void;
    onSelectFlash: (value: 'on' | 'off') => void;
    onClose: () => void;
};

export const CameraMoreModal = ({visible,ratio,flash,onSelectRatio,onSelectFlash,onClose,}: Props) => {
    const ratios: CameraRatio[] = ['4:3', '16:9', '1:1'];

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            statusBarTranslucent
            onRequestClose={onClose}>
            <View style={styles.overlay}>
                <Pressable style={StyleSheet.absoluteFill} onPress={onClose}/>

                <View style={styles.sheet}>
                    <View style={styles.handle} />
                    <Text style={styles.heading}>FLASH</Text>

                    <View style={styles.flashRow}>
                        {(['off', 'on'] as const).map(item => (
                            <Pressable
                                key={item}
                                style={[styles.flashButton,flash === item && styles.selected,]}
                                onPress={() => onSelectFlash(item)}>
                                <Text style={[styles.buttonText,flash === item && styles.selectedText,]}>{item.toUpperCase()}</Text>
                            </Pressable>
                        ))}
                    </View>

                    <Text style={styles.hint}>Choose whether flash is on or off.</Text>
                    <View style={styles.divider} />
                    <Text style={styles.heading}>RATIO</Text>

                    <View style={styles.ratioRow}>
                        {ratios.map(item => (
                            <Pressable
                                key={item}
                                style={[styles.ratioButton,ratio === item && styles.selected,]}
                                onPress={() => onSelectRatio(item)}>
                                <View
                                    style={[styles.ratioIcon,
                                        item === '4:3' && styles.ratio43,
                                        item === '16:9' && styles.ratio169,
                                        item === '1:1' && styles.ratio11,
                                        ratio === item && styles.selectedIcon,
                                    ]}
                                />

                                <Text style={[styles.buttonText,ratio === item && styles.selectedText,]}>{item}</Text>
                            </Pressable>
                        ))}
                    </View>

                    <Pressable style={styles.doneButton} onPress={onClose}>
                        <Text style={styles.doneText}>Done</Text>
                    </Pressable>
                </View>
            </View>
        </Modal>
    );
};


const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0,0,0,0.55)',
    },
    sheet: {
        backgroundColor: '#303030',
        borderWidth: 1,
        borderColor: '#555555',
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        paddingHorizontal: 20,
        paddingTop: 14,
        paddingBottom: 35,
    },
    handle: {
        width: 45,
        height: 6,
        borderRadius: 5,
        backgroundColor: '#888888',
        alignSelf: 'center',
        marginBottom: 28,
    },
    title: {
        color: '#FFFFFF',
        fontSize: 23,
        fontWeight: '600',
        marginBottom: 30,
    },
    heading: {
        color: '#FFFFFF',
        fontSize: 13,
        letterSpacing: 3,
        marginBottom: 20,
    },
    flashRow: {
        flexDirection: 'row',
        gap: 12,
    },
    flashButton: {
        flex: 1,
        height: 42,
        borderRadius: 35,
        backgroundColor: '#202020',
        borderWidth: 1,
        borderColor: '#444444',
        alignItems: 'center',
        justifyContent: 'center',
    },
    selected: {
        backgroundColor: '#FFFFFF',
        borderColor: '#FFFFFF',
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
    selectedText: {
        color: '#202020',
    },
    hint: {
        color: '#AAAAAA',
        fontSize: 13,
        marginTop: 18,
        marginBottom: 25,
    },
    divider: {
        height: 1,
        backgroundColor: '#555555',
        marginBottom: 25,
    },
    ratioRow: {
        flexDirection: 'row',
        gap: 12,
    },
    ratioButton: {
        flex: 1,
        height: 90,
        borderRadius: 22,
        backgroundColor: '#202020',
        borderWidth: 1,
        borderColor: '#444444',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 15,
    },
    ratioIcon: {
        width: 32,
        height: 32,
        borderWidth: 3,
        borderColor: '#FFFFFF',
        borderRadius: 5,
    },
    ratio43: {
        width: 38,
        height: 26,
    },
    ratio169: {
        width: 38,
        height: 17,
    },
    ratio11: {
        width: 28,
        height: 28,
    },
    selectedIcon: {
        borderColor: '#202020',
    },
    doneButton: {
        height: 38,
        borderRadius: 40,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 30,
    },
    doneText: {
        color: '#202020',
        fontSize: 17,
        fontWeight: 'bold',
    },
});
