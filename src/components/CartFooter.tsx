import React from 'react';

import { BillSummary } from './index';

type Props = {
    cartTotal: number;
    deliveryFee: number;
    handlingFee: number;
    onCheckout: () => void;
};

export const CartFooter = ({ cartTotal, deliveryFee, handlingFee, onCheckout }: Props) => {
    return (
        <BillSummary
            cartTotal={cartTotal}
            deliveryFee={deliveryFee}
            handlingFee={handlingFee}
            onCheckout={onCheckout}
        />

    );
};
