import AsyncStorage from '@react-native-async-storage/async-storage';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useCallback, useRef, useState } from 'react';
import { Alert } from 'react-native';

import {useLocation} from './useLocation';

export type LocationData = {
    latitude: number;
    longitude: number;
    address: string;
    city?: string;
    region?: string;
    country?: string;
};

export type CameraRatio = '4:3' | '16:9' | '1:1';
export type FlashMode = 'on' | 'off';
export type FlipMode = 'front' | 'back';

export type GalleryImage = {
    id: string;
    uri: string;
    location?: LocationData | null;
    ratio?: CameraRatio;
};

export const GALLERY_KEY = '@saved_gallery_images';

export const useCamera = ({ navigation }: any) => {
    const cameraRef = useRef<CameraView>(null);
    const [cameraPermission, requestCameraPermission] = useCameraPermissions();
    const [flash, setFlash] = useState<FlashMode>('off');
    const [facing, setFacing] = useState<FlipMode>('back');
    const [ratio, setRatio] = useState<CameraRatio>('4:3');
    const [latestImage, setLatestImage] = useState<string | null>(null);
    const [processing, setProcessing] = useState(false);
    const [zoom, setZoom] = useState(0);
    const { getCurrentLocation } = useLocation();

    const loadLatestImage = useCallback(async () => {
        try {
            const saved = await AsyncStorage.getItem(GALLERY_KEY);
            const photos: GalleryImage[] = saved ? JSON.parse(saved) : [];
            setLatestImage(photos[0]?.uri ?? null);
        } catch (error) {
            console.log('Load latest image error:', error);
        }
    }, []);


    const handleOpenGallery = useCallback(() => {
        navigation.navigate('BottomTabNavigator', { screen: 'Gallery' });
    }, [navigation]);



    const handleTakePhoto = useCallback(async (setPendingCapture: (uri: string, location: LocationData) => void) => {
        if (processing) return;

        if (!cameraRef.current) {
            Alert.alert('Camera Error', 'Camera is not ready.');
            return;
        }

        setProcessing(true);

        try {
            const location = await getCurrentLocation();

            if (!location || !Number.isFinite(location.latitude) || !Number.isFinite(location.longitude)) {
                Alert.alert('Location Required', 'Please allow location permission and enable your GPS before capturing a photo.');
                return;
            }

            const photo = await cameraRef.current.takePictureAsync({ quality: 0.95 });

            if (!photo?.uri) {
                Alert.alert('Error', 'Could not capture photo.');
                return;
            }
            setPendingCapture(photo.uri, location);
        } catch (error) {
            console.log('Capture error:', error);
            Alert.alert('Error', 'Could not capture photo. Please try again.');
        } finally {
            setProcessing(false);
        }
    },[getCurrentLocation, processing]);


    const saveStampedPhoto = useCallback(async (uri: string, location: LocationData | null) => {
        try {
            const saved = await AsyncStorage.getItem(GALLERY_KEY);
            const photos: GalleryImage[] = saved ? JSON.parse(saved) : [];
            const newImage: GalleryImage = {
                id: `${Date.now()}`,
                uri,
                location,
                ratio,
            };

            await AsyncStorage.setItem(GALLERY_KEY, JSON.stringify([newImage, ...photos]));
            setLatestImage(uri);
            Alert.alert('Success', 'Photo with location saved!');
        } catch (error) {
            // console.log('Save error:', error);
            Alert.alert('Error', 'Could not save photo');
        }
    }, [ratio]);

    const handleFlash = useCallback(() => {
        setFlash(current => current === 'off' ? 'on' : 'off');
    }, []);

    const handleFlashMode = useCallback((mode: FlashMode) => {
        setFlash(mode);
    }, []);

    const handleFlip = useCallback(() => {
        setFacing(current => current === 'back' ? 'front' : 'back');
    }, []);

    const handleZoom = useCallback(() => {
        setZoom(current => current === 0 ? 0.15 : 0);
    }, []);

    const handleRatio = useCallback((value: CameraRatio) => {
        setRatio(value);
    }, []);

    const finishCapture = useCallback(() => {
        setProcessing(false);
    }, []);

    return {
        cameraRef, cameraPermission, requestCameraPermission,
        flash, handleFlash, handleFlashMode,
        facing, handleFlip,
        zoom, handleZoom,
        processing,
        latestImage, loadLatestImage,
        handleTakePhoto,
        handleOpenGallery,
        saveStampedPhoto,
        ratio, handleRatio,
        finishCapture,
    };
};
















    // const handleTakePhoto = useCallback(async (setPendingCapture: (uri: string, location: LocationData | null) => void) => {
    //     if (!cameraRef.current || processing) return;

    //     setProcessing(true);

    //     try {
    //         const location = await getCurrentLocation();
    //         const photo = await cameraRef.current.takePictureAsync({ quality: 0.95 });

    //         if (!photo?.uri) throw new Error('Photo capture failed');

    //         setPendingCapture(photo.uri, location);
    //     } catch (error) {
    //         // console.log('Capture error:', error);
    //         // Alert.alert('Error', 'Could not capture photo');
    //         setProcessing(false);
    //     }
    // }, [getCurrentLocation, processing]);