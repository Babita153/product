import React from 'react';
import {ActivityIndicator,View,Text,TouchableOpacity,StyleSheet,} from 'react-native';

type Props = {
  currentPage: number;
  totalPages: number;
  loading: boolean;
  onLoadMore: () => void;
  onPageChange: (page: number) => void;
};

export const Pagination = ({currentPage,totalPages,loading,onLoadMore,onPageChange,}: Props) => {
  const firstPage = Math.max(1,Math.min(currentPage - 2, totalPages - 4),);         //Finding which page numbers to display

  const pages = Array.from(                                       //Creating the page numbers
    { length: Math.min(5, totalPages) },
    (_, index) => firstPage + index,
  );

  return (
    <View style={styles.container}>
      {currentPage < totalPages && (                             //Displaying the Load More Products button
        <TouchableOpacity
          style={styles.loadButton}
          onPress={onLoadMore}
          disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#283D60" />
          ) : (
            <Text style={styles.loadText}>Load More Products</Text>
          )}
        </TouchableOpacity>
      )}

      <View style={styles.pages}>
        <TouchableOpacity
          style={styles.button}
          disabled={currentPage === 1 || loading}
          onPress={() => onPageChange(currentPage - 1)}>
          <Text style={styles.text}>‹</Text>
        </TouchableOpacity>

        {pages.map(page => (                  //Displaying individual page buttons
          <TouchableOpacity
            key={page}
            style={[styles.button,currentPage === page && styles.active,]}
            disabled={loading}
            onPress={() => onPageChange(page)}
          >
            <Text style={[styles.text,currentPage === page && styles.activeText,]}>{page}</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={styles.button}
          disabled={currentPage === totalPages || loading}
          onPress={() => onPageChange(currentPage + 1)}>
          <Text style={styles.text}>›</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    gap: 20,
    alignItems: 'center',
  },
  loadButton: {
    width: '100%',
    padding: 10,
    borderRadius: 35,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  loadText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
  pages: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  button: {
    minWidth: 37,
    height: 34,
    borderRadius: 14,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  active: {
    backgroundColor: '#222',
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
  },
  activeText: {
    color: '#fff',
  },
});
