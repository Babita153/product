import { Image, StyleSheet, Text, TouchableOpacity, View, } from 'react-native';

type CartItemType = {
  product: {
    id: number;
    title: string;
    price: number;
    thumbnail?: string;
  };
  quantity: number;
};

type Props = {
  item: CartItemType;
  onIncrease: (id: number) => void;
  onDecrease: (id: number) => void;
};

export const CartItem = ({ item, onIncrease, onDecrease }: Props) => {
  const price = Number(item.product?.price) || 0;
  const quantity = Number(item.quantity) || 0;
  const itemTotal = price * quantity;
  return (
    <View style={styles.item}>
      <View style={styles.productInfo}>
        {item.product.thumbnail && (
          <View style={styles.imageBox}>
            <Image source={{ uri: item.product.thumbnail }} style={styles.productImage} />
          </View>
        )}

        <View style={styles.productDetails}>
          <Text style={styles.productName}>{item.product.title}</Text>
          <Text style={styles.price}>${price.toFixed(2)}</Text>
          <Text style={styles.itemTotal}>${itemTotal.toFixed(2)}</Text>
        </View>
      </View>

      <View style={styles.quantityContainer}>
        <TouchableOpacity style={styles.quantityButton} onPress={() => onDecrease(item.product.id)} activeOpacity={0.4}>
          <Text style={styles.minus}>-</Text>
        </TouchableOpacity>

        <Text style={styles.quantity}>{item.quantity}</Text>

        <TouchableOpacity style={styles.quantityButton} onPress={() => onIncrease(item.product.id)} activeOpacity={0.4}>
          <Text style={styles.plus}>+</Text>
        </TouchableOpacity>
      </View>
    </View >
  )
}


const styles = StyleSheet.create({
  item: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 5,
  },

  productInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  imageBox: {
    width: 75,
    height: 75,
    borderRadius: 12,
    backgroundColor: '#F7F7F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  productImage: {
    width: 62,
    height: 62,
  },

  productDetails: {
    flex: 1,
  },

  productName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#222222',
    lineHeight: 20,
  },

  price: {
    fontSize: 14,
    color: '#555555',
    marginTop: 5,
  },

  itemTotal: {
    fontSize: 15,
    fontWeight: '800',
    color: '#283D60',
    marginTop: 4,
  },

  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F6FA',
    borderRadius: 20,
    padding: 3,
    marginLeft: 8,
  },

  quantityButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#283D60',
    alignItems: 'center',
    justifyContent: 'center',
  },

  minus: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '600',
    lineHeight: 22,
  },

  plus: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 22,
  },

  quantity: {
    minWidth: 28,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '800',
    color: '#222222',
  },
})