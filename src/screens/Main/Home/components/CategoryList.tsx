import { ScrollView, StyleSheet, Text, TouchableOpacity, View, } from 'react-native';

type Props = {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
};

export const CategoryList = ({ categories, selectedCategory, onSelectCategory, }: Props) => {
  return (
    <View>
      <ScrollView
        style={styles.container}
        horizontal
        showsHorizontalScrollIndicator={false}>
        {categories.map(category => {
          const isSelected = selectedCategory === category;

          return (
            <TouchableOpacity
              key={category}
              activeOpacity={0.7}
              style={[styles.button, isSelected && styles.selectedButton,]}
              onPress={() => onSelectCategory(category)}>

              <Text numberOfLines={1} style={[styles.text, isSelected && styles.selectedText,]}>
                {category === 'all' ? 'All' : category}
              </Text>

            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({

  container: {
    paddingBottom: 10,
  },

  button: {
    backgroundColor: '#E8EBEF',
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    marginRight: 8,
    height: 37,
  },

  selectedButton: {
    backgroundColor: '#283D60',
  },

  text: {
    fontSize: 13,
    fontWeight: '600',
    color: '#555',
  },

  selectedText: {
    color: '#fff',
  },
});