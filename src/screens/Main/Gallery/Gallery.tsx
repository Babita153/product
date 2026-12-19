import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BackButton, EmptyState } from '../../../components';
import { useGallery, GALLERY_KEY, GalleryImage } from '../../../hooks';

const Gallery = ({ navigation }: any) => {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const { openImage } = useGallery({ navigation });

  useFocusEffect(useCallback(() => {
    const loadImages = async () => {
      try {
        const saved = await AsyncStorage.getItem(GALLERY_KEY);
        setImages(saved ? JSON.parse(saved) : []);
      } catch (error) {
        console.log('Gallery loading error:', error);
      }
    };
    loadImages();
  }, [])
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={{ flexDirection: "row" }}>
          <BackButton onPress={() => navigation.dispatch({ type: 'GO_BACK' })}/>
          <Text style={styles.title}>Gallery</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate("CameraScreen")}>
          <Image
            style={styles.icon}
            source={require("../../../assets/camera.png")} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={images}
        numColumns={4}
        keyExtractor={(item) => item.id}
        contentContainerStyle={
          images.length === 0
            ? styles.emptyList
            : styles.listContainer
        }
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.photoItem} onPress={() => openImage(item)}>
            <Image source={{ uri: item.uri }} style={styles.photo} />
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <EmptyState
            title="No photos yet."
            message="Click the camera to take a photo."
            onButtonPress={() => navigation.goBack()}
          />
        }
      />
    </SafeAreaView>
  );
};

export default Gallery;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F1F4F8',
    // padding:10,
  },

  header: {
    flexDirection: 'row',
    justifyContent: "space-between",
    padding: 20,
    // backgroundColor:"yellow",
    alignItems:"center",
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    // marginBottom: 10,
  },

  icon: {
    width: 22,
    height: 22,
    // resizeMode: 'contain',
  },
  photoItem: {
    width: '25%',
    padding: 1,
  },
  photo: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 3,
  },

  listContainer: {
    paddingTop: 10,
    paddingBottom: 20,
  },

  emptyList: {
    flexGrow: 1,
  },
});
