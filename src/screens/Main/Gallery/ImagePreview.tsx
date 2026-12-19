import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Alert, Dimensions, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BackButton } from '../../../components';
import { GALLERY_KEY, GalleryImage } from '../../../hooks';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const ImagePreview = ({ route, navigation }: any) => {
  const { uri, id } = route.params || {};
  const [location, setLocation] = useState<GalleryImage['location']>(null);

  useEffect(() => {
    const loadLocation = async () => {
      const saved = await AsyncStorage.getItem(GALLERY_KEY);
      const photos: GalleryImage[] = saved ? JSON.parse(saved) : [];

      const selectedImage = photos.find(item => item.id === id);

      if (selectedImage) {
        setLocation(selectedImage.location ?? null);
      }
    };

    loadLocation();
  }, [id]);

  const handleDelete = () => {
    Alert.alert('Delete Image', 'Are you sure you want to remove this photo from the app?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            if (!id) return;

            const saved = await AsyncStorage.getItem(GALLERY_KEY);                       //Reads the saved gallery list from the device’s storage.
            const photos: GalleryImage[] = saved ? JSON.parse(saved) : [];               //Convert the stored text into an array

            const updatedPhotos = photos.filter(item => item.id !== id);                 //Remove the image with the matching ID

            await AsyncStorage.setItem(GALLERY_KEY, JSON.stringify(updatedPhotos));      //Saves the updated list back to device storage.

            navigation.goBack();
          } catch (error) {
            console.error('Failed to update storage ledger:', error);
          }
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <BackButton onPress={() => navigation.dispatch({ type: 'GO_BACK' })}/>
          <Text style={styles.title}>Image</Text>
        </View>
        <Pressable onPress={handleDelete}>
          <Image style={styles.icon} source={require("../../../assets/trash.png")} />
        </Pressable>
      </View>


      {uri ? (
        <View style={styles.imageWrapper}>
          <Image
            source={{ uri: uri }}
            style={styles.fullImage}
            resizeMode="contain"
          />
        </View>
      ) : (
        <View style={styles.errorWrapper}>
          <Text style={styles.errorText}>No Image Found</Text>
        </View>
      )}
    </SafeAreaView>
  );
};

export default ImagePreview;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    flexDirection: 'row',
    justifyContent: "space-between",
    padding: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginLeft: 15,
  },
  icon: {
    height: 25,
    width: 25,
  },
  imageWrapper: {
    flex: 1,
  },
  fullImage: {
    width: SCREEN_WIDTH,
    height: '100%',
  },
  errorWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
  },

  locationContainer: {
    padding: 16,
    backgroundColor: '#f2f2f2',
  },
  locationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
  },
});
