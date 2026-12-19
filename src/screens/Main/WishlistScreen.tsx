import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BackButton, EmptyState, ProductCard } from '../../components';
import { API_URL } from '../../constants/api';
import { useAppDispatch, useAppSelector, useCart } from '../../hooks';
import { addToWishlist, removeFromWishlist, } from '../../redux/productSlice';
import { Product } from '../../types/product';

const WishlistScreen = ({ navigation }: any) => {
  const dispatch = useAppDispatch();

  const wishlist = useAppSelector(state => state.products.wishlist);

  const { handleAddToCart } = useCart();

  const [allProducts, setAllProducts] = useState<Product[]>([]);

  // Fetch all products, regardless of category
  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        const response = await fetch(`${API_URL}?limit=0`);
        const data = await response.json();

        setAllProducts(data.products || []);
      } catch (error) {
        console.log('Failed to fetch wishlist products', error);
      }
    };
    fetchAllProducts();
  }, []);

  // Show only products saved in the wishlist
  const wishlistProducts = allProducts.filter(product => wishlist.includes(product.id));

  const handleToggleWishlist = (id: number) => {
    if (wishlist.includes(id)) {
      dispatch(removeFromWishlist(id));
    } else {
      dispatch(addToWishlist(id));
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <BackButton onPress={() => navigation.dispatch({ type: 'GO_BACK' })} />
        <Text style={styles.heading}>My Wishlist</Text>
      </View>

      <FlatList
        data={wishlistProducts}
        keyExtractor={item => String(item.id)}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={
          wishlistProducts.length === 0
            ? styles.emptyList
            : styles.listContainer
        }
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => navigation.navigate('ProductDetails', { product: item })}
            isSaved={wishlist.includes(item.id)}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
          />
        )}
        ListEmptyComponent={
          <EmptyState
            title="Your Wishlist is Empty"
            message="Save your favorite products here."
            buttonText="Browse Products"
            onButtonPress={() => navigation.goBack()}
          />
        }
      />
    </SafeAreaView>
  );
};

export default WishlistScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    backgroundColor: '#F1F4F8',
  },
  header: {
    height: 65,
    flexDirection: 'row',
    alignItems: 'center',
  },
  heading: {
    flex: 1,
    fontSize: 22,
    fontWeight: '700',
  },
  listContainer: {
    paddingTop: 10,
    paddingBottom: 20,
  },
  columnWrapper: {
    marginBottom: 12,
    justifyContent: 'space-between',
  },
  emptyList: {
    flexGrow: 1,
  },
});