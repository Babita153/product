import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';

import { GALLERY_KEY, GalleryImage } from './useCamera';

export const useGallery = ({ navigation }: any) => {
  const [photos, setPhotos] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);

  const loadPhotos = useCallback(async () => {
    setLoading(true);
    try {
      const saved = await AsyncStorage.getItem(GALLERY_KEY);
      setPhotos(saved ? JSON.parse(saved) : []);
    } catch {
      setPhotos([]);
    } finally {
      setLoading(false);
    }
  }, []);


  useFocusEffect(
    useCallback(() => {
      loadPhotos();
    }, [loadPhotos])
  );

  const openCamera = useCallback(() => {
    navigation.navigate('CameraScreen');
  }, [navigation]);


  const openImage = useCallback((image: GalleryImage) => {
    navigation.navigate('ImagePreview', { uri: image.uri, id: image.id });
  }, [navigation]);

  return { photos, loading, openCamera, openImage };
};


