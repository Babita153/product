import React from 'react';
import { StyleSheet, Text, View, } from 'react-native';

import { CustomButton } from './index';

type Props = {
    cartTotal: number;
    deliveryFee: number;
    handlingFee: number;
    onCheckout: () => void;
};

export const BillSummary = ({ cartTotal, deliveryFee, handlingFee, onCheckout, }: Props) => {

    const grandTotal = cartTotal + deliveryFee + handlingFee;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Bill Details </Text>

            <View style={styles.row}>
                <Text style={styles.label}>Item Total</Text>
                <Text style={styles.value}>${cartTotal.toFixed(2)}</Text>
            </View>

            <View style={styles.row}>
                <Text style={styles.label}>Delivery Fee</Text>
                <Text style={styles.value}>${deliveryFee.toFixed(2)}</Text>
            </View>

            <View style={styles.row}>
                <Text style={styles.label}>Handling Fee</Text>
                <Text style={styles.value}>${handlingFee.toFixed(2)}</Text>
            </View>


            <View style={styles.divider} />

            <View style={styles.totalRow}>
                <View>
                    <Text style={styles.totalLabel}>Grand Total</Text>
                    <Text style={styles.subText}>Inclusive of all charges</Text>
                </View>

                <Text style={styles.total}>${grandTotal.toFixed(2)}</Text>
            </View>

            <CustomButton title="Proceed" onPress={onCheckout} />
        </View>
    );
};


const styles = StyleSheet.create({

    container: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        marginTop: 5,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.08,
        shadowRadius: 5,
    },

    title: {
        fontSize: 19,
        fontWeight: '800',
        color: '#171717',
        marginBottom: 18,
    },

    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 13,
    },

    label: {
        fontSize: 14,
        color: '#777777',
    },

    value: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333333',
    },

    divider: {
        height: 1,
        backgroundColor: '#E5E5E5',
        marginTop: 2,
        marginBottom: 13,
    },

    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },

    totalLabel: {
        fontSize: 17,
        fontWeight: '800',
        color: '#222222',
    },

    subText: {
        fontSize: 11,
        color: '#999999',
        marginTop: 3,
    },

    total: {
        fontSize: 20,
        fontWeight: '900',
        color: '#283D60',
    },
});