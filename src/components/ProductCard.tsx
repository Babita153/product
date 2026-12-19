import { Image, StyleSheet, Text, TouchableOpacity, View, } from 'react-native';

import { Product } from '../types/product';
import { CustomButton } from './index';

type ProductCardProps = {
  product: Product;
  onPress?: () => void;
  isSaved: boolean;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (id: number) => void;
};

export const ProductCard = ({product,onPress,isSaved,onAddToCart,onToggleWishlist,}: ProductCardProps) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: product.thumbnail }}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      <Text style={styles.category} numberOfLines={1}>{product.category}</Text>
      <Text style={styles.title} numberOfLines={2}>{product.title}</Text>
      <Text style={styles.description} numberOfLines={2}>{product.description}</Text>

      <View style={styles.priceRow}>
        <Text style={styles.price}>${(Number(product.price) || 0).toFixed(2)}</Text>

        <TouchableOpacity style={styles.heartButton} activeOpacity={0.7} onPress={() => onToggleWishlist(product.id)}>
          <Image
            source={isSaved
                ? require('../assets/heartfill.png')
                : require('../assets/heart.png')
            }
            style={styles.heart}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      <View style={styles.buttonContainer}>
        <CustomButton title="Add to Cart" onPress={() => onAddToCart(product)}/>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '48%',
    padding: 12,
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    elevation: 2,
    flexDirection: 'column',
  },

  imageContainer: {
    height: 140,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  image: {
    width: '100%',
    height: '100%',
  },

  category: {
    height: 18,
    fontSize: 12,
    color: '#777777',
    marginTop: 6,
  },

  title: {
    height: 40,
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 6,
    color: '#222222',
    lineHeight: 19,
  },

  description: {
    height: 34,
    fontSize: 12,
    color: '#555555',
    marginTop: 5,
    lineHeight: 16,
  },

  priceRow: {
    minHeight: 36,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
    marginBottom: 10,
  },

  price: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#283D60',
  },

  heartButton: {
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 4,
  },

  heart: {
    width: 22,
    height: 22,
  },

  buttonContainer: {
    marginTop: 'auto',
  },
});