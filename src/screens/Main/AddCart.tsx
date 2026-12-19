import { CommonActions } from '@react-navigation/native';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  BackButton,
  CartFooter,
  CartItem,
  EmptyState,
} from '../../components';
import { useCart } from '../../hooks';

const AddCart = ({ navigation }: any) => {
  const { items, increase, decrease, cartTotal } = useCart();

  const deliveryFee = items.length > 0 ? 20 : 0;
  const handlingFee = items.length > 0 ? 5 : 0;

  const safeCartTotal = Number(cartTotal) || 0;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <BackButton onPress={() => navigation.dispatch({ type: 'GO_BACK' })}/>
        <Text style={styles.heading}>My Cart</Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={item => String(item.product.id)}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={
          items.length === 0 ? styles.emptyList : styles.list
        }
        renderItem={({ item }) => (
          <CartItem
            item={item}
            onIncrease={increase}
            onDecrease={decrease}
          />
        )}
        ListEmptyComponent={
          <EmptyState
            title="Your Cart is empty"
            message="Add your favorite products here."
            buttonText="Browse Products"
            onButtonPress={() => navigation.goBack()}
          />
        }
        ListFooterComponent={
          items.length > 0 ? (
            <CartFooter
              cartTotal={safeCartTotal}
              deliveryFee={deliveryFee}
              handlingFee={handlingFee}
              onCheckout={() => navigation.navigate('Checkout')}
            />
          ) : null
        }
      />
    </SafeAreaView>
  );
};

export default AddCart;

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
  list: {
    paddingTop: 5,
    paddingBottom: 20,
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
  },
});