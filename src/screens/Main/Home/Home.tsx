import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CustomSuccessMessage, Pagination, ProductCard, SearchBar } from '../../../components';
import { CategoryList, HeaderActions } from './components';
import { useAppSelector, useProducts, useCart } from '../../../hooks';
import { CATEGORIES } from '../../../constants/categories';

const Home = ({ navigation }: any) => {
  const user = useAppSelector((state) => state.user.user);
  const wishlist = useAppSelector(state => state.products.wishlist);

  const {
    products,
    loading, error,
    searchText, setSearchText,
    selectedCategory, setSelectedCategory,
    handleToggleWishlist,
    handleLoadMore,
    handlePageChange,
    currentPage, totalPages, totalProducts,
  } = useProducts();

  const {
    showSuccess, setShowSuccess,
    addedProductName, handleAddToCart, } = useCart();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Hello {user?.name}</Text>
        <HeaderActions
          onWishlistPress={() => navigation.navigate('WishlistScreen')}
          onCartPress={() => navigation.navigate('AddCart')}
          onProfilePress={() => navigation.navigate('Profile')}
        />
      </View>

      <SearchBar value={searchText} onChangeText={setSearchText} />

      <CategoryList
        categories={CATEGORIES}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <FlatList
        data={products}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => navigation.navigate('ProductDetails', { product: item })}
            isSaved={wishlist.includes(item.id)}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        numColumns={2}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={products.length === 0 ? styles.emptyList : styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>{searchText ? 'No products found' : 'No products available'}</Text>
          </View>
        }

        ListFooterComponent={
          products.length >= 10 && !searchText ? (
            <View>
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                loading={loading}
                onLoadMore={handleLoadMore}
                onPageChange={handlePageChange}
              />

              <Text style={{ textAlign: 'center', color: '#666' }}>
                Showing {products.length} of {totalProducts} products
              </Text>
            </View>
          ) : null
        }

      />
      {error ? (<Text style={styles.errorText}>{error}</Text>) : null}


      <CustomSuccessMessage
        visible={showSuccess}
        title="Added to Cart"
        message={`${addedProductName} has been added to your cart.`}
        onClose={() => {
          setShowSuccess(false);
          navigation.navigate("AddCart");
        }}
      />
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingBottom:44,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    padding: 6,
  },

  title: {
    fontSize: 23,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  list: {
    paddingTop: 5,
    paddingBottom: 20,
  },

  emptyList: {
    flexGrow: 1,
  },

  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
  },

  emptyText: {
    color: '#777',
    fontSize: 16,
  },

  row: {
    justifyContent: 'space-between',
  },


  loadMoreButton: {
    backgroundColor: '#222',
    color: '#fff',
    textAlign: 'center',
    padding: 14,
    borderRadius: 8,
    overflow: 'hidden',
    marginTop: 12,
    marginBottom: 20,
    fontWeight: 'bold',
  },

  loadingText: {
    textAlign: 'center',
    padding: 12,
    color: '#666',
  },

  errorText: {
    textAlign: 'center',
    padding: 12,
    color: 'red',
  },

});
