import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BackButton, CustomButton } from '../../components';
import { useAppDispatch, useAppSelector, useCart } from '../../hooks';
import { addToWishlist, removeFromWishlist, } from '../../redux/productSlice';

const ProductDetails = ({ route, navigation }: any) => {
  const product = route.params.product;

  const dispatch = useAppDispatch();
  const wishlist = useAppSelector(state => state.products.wishlist);

  const { handleAddToCart } = useCart();

  const isSaved = wishlist.includes(product.id);

  const [quantity, setQuantity] = useState<number>(1);

  const handleToggleWishlist = () => {
    if (isSaved) {
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(addToWishlist(product.id));
    }
  };

  const handleDecrease = () => {
    setQuantity(prev => Math.max(1, prev - 1));
  };

  const handleIncrease = () => {
    setQuantity(prev => prev + 1);
  };

  const handleAdd = () => {
    handleAddToCart(product, quantity);

    navigation.dispatch({
      type: 'NAVIGATE',
      payload: {
        name: 'AddCart',
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <BackButton onPress={() => navigation.dispatch({ type: 'GO_BACK' })} />

          <TouchableOpacity onPress={handleToggleWishlist} activeOpacity={0.7}>
            <Image
              source={isSaved
                ? require('../../assets/heartfill.png')
                : require('../../assets/heart.png')
              }
              style={styles.heart}
            />
          </TouchableOpacity>
        </View>

        <Image
          source={{ uri: product.thumbnail }}
          style={styles.image}
          resizeMode="contain"
        />

        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.title} numberOfLines={2}>{product.title}</Text>

        <View style={styles.inner}>
          <Text style={styles.price}>${Number(product.price).toFixed(2)}</Text>

          <View style={styles.quantityRow}>
            <View style={styles.quantityContainer}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={handleDecrease}
                activeOpacity={0.7}
              >
                <Text style={styles.quantityButtonText}>−</Text>
              </TouchableOpacity>

              <View style={styles.verticalLine} />

              <View style={styles.quantityValueContainer}>
                <Text style={styles.quantity}>{quantity}</Text>
              </View>

              <View style={styles.verticalLine} />

              <TouchableOpacity
                style={styles.quantityButton}
                onPress={handleIncrease}
                activeOpacity={0.7}
              >
                <Text style={styles.quantityButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <Text style={styles.description}>{product.description}</Text>


        <Text style={styles.total}>Total: ${(Number(product.price) * quantity).toFixed(2)}</Text>
        <CustomButton title="Add to Cart" onPress={handleAdd} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProductDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F1F4F8',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: 300,
  },
  heart: {
    width: 22,
    height: 22,
  },
  category: {
    fontSize: 15,
    color: '#777',
    marginTop: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 8,
    color: '#222',
  },

  inner: {
    flexDirection: "row",
    gap: 140,
    marginTop: 20,
    marginBottom: 20,
    // backgroundColor:"red",
  },
  price: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#283D60',
    alignSelf: 'center',
  },
  description: {
    fontSize: 15,
    color: '#555',
    marginTop: 10,
    lineHeight: 22,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // marginTop: 20,
    // marginBottom: 15,
    // paddingHorizontal: 5,
  },

  quantityText: {
    color: '#222222',
    fontSize: 17,
    fontWeight: '700',
  },

  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '60%',
    height: 40,
    borderWidth: 1,
    borderColor: '#D5DCE5',
    borderRadius: 26,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },

  quantityButton: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  quantityButtonText: {
    color: '#283D60',
    fontSize: 23,
    fontWeight: '600',
  },

  quantityValueContainer: {
    width: 50,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  quantity: {
    color: '#222222',
    fontSize: 14,
    fontWeight: '700',
  },

  verticalLine: {
    width: 1,
    height: 40,
    backgroundColor: '#D5DCE5',
  },

  total: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#283D60',
    marginTop: 10,
    marginBottom: 15,
  },
});