import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import { CameraView } from 'expo-camera';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, AppState, AppStateStatus, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import ViewShot, { captureRef, type ViewShotRef } from 'react-native-view-shot';

import { BackButton, CameraMoreModal, LocationOverlay } from '../../../components';
import { useCamera, useLocation, type LocationData } from '../../../hooks';

const CameraScreen = ({ navigation }: any) => {
    const isFocused = useIsFocused();

    const [showMore, setShowMore] = useState(false);
    const [locationReady, setLocationReady] = useState(false);

    const { location, getCurrentLocation } = useLocation();
    const stampRef = useRef<ViewShotRef>(null);
    const appState = useRef(AppState.currentState);       //save current state 

    const [pendingCapture, setPendingCapture] = useState<{ uri: string; location: LocationData | null; } | null>(null);

    const {
        cameraRef, cameraPermission, requestCameraPermission,
        flash, handleFlash, handleFlashMode, saveStampedPhoto,
        facing, handleFlip,
        zoom, handleZoom,
        processing, latestImage, loadLatestImage,
        handleTakePhoto, handleOpenGallery,
        ratio, handleRatio,
        finishCapture
    } = useCamera({ navigation });

    const checkLocation = useCallback(async() => {
        const result = await getCurrentLocation();
        if(result) {
            setLocationReady(true);
        } else {
            setLocationReady(false);
        }
    },[getCurrentLocation]);

    useFocusEffect(
        useCallback(() => {
            loadLatestImage();
            checkLocation();
        }, [loadLatestImage, getCurrentLocation])
    );

    useEffect(() => {
        const subscription = AppState.addEventListener('change',async (nextAppState: AppStateStatus) => {
                const returnedToApp = appState.current.match(/inactive|background/) && nextAppState === 'active';
                appState.current = nextAppState;

                if (returnedToApp && isFocused) {
                    await getCurrentLocation();
                }
            }
        );
        return () => subscription.remove();
    }, [isFocused, getCurrentLocation]);


    useEffect(() => {
        if (!pendingCapture) return;

        const save = async () => {
            try {
                await new Promise(resolve => setTimeout(resolve, 200));
                if (!stampRef.current) { throw new Error('Image is not ready'); }
                const stampedUri = await captureRef(stampRef, { format: 'jpg', quality: 0.95, });
                await saveStampedPhoto(stampedUri, pendingCapture.location);
            } catch (error) {
                console.log('Stamp error:', error);
            } finally {
                setPendingCapture(null);
                finishCapture();
            }
        };
        save();
    }, [pendingCapture, saveStampedPhoto]);



    const ratioValue = ratio === '4:3' ? 3 / 4 : ratio === '16:9' ? 9 / 16 : 1;

    if (!cameraPermission) {
        return (
            <View style={styles.center}>
                <ActivityIndicator color="#FFFFFF" size="large" />
                <Text style={styles.text}>Preparing Camera...</Text>
            </View>
        )
    }

    if (!cameraPermission.granted) {
        return (
            <View style={styles.center}>
                <Text style={styles.text}>Camera permission is required.</Text>
                <Pressable style={styles.permissionButton} onPress={requestCameraPermission}>
                    <Text style={styles.buttonText}>Allow Camera</Text>
                </Pressable>
            </View>
        )
    }

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <View style={styles.topArea}>
                <BackButton onPress={() => navigation.dispatch({ type: 'GO_BACK' })}/>
                <View style={styles.topRight}>
                    <Pressable style={[styles.smallButton, flash === 'on' && styles.activeButton]} onPress={handleFlash}>
                        <Image source={require('../../../assets/lightning.png')} style={[styles.imageIcon,]} />
                    </Pressable>
                    <Pressable style={styles.smallButton} onPress={() => setShowMore(true)}>
                        <Image source={require('../../../assets/more.png')} style={[styles.imageIcon,]} />
                    </Pressable>

                </View>
            </View>

            <View style={styles.cameraArea}>
                <View style={[styles.cameraFrame, { aspectRatio: ratioValue }]}>
                    <CameraView
                        ref={cameraRef}
                        style={StyleSheet.absoluteFill}
                        mode="picture"
                        facing={facing}
                        flash={flash}
                        zoom={zoom}
                    />


                    {location && (
                        <View pointerEvents="none" style={styles.locationPreview}>
                            <LocationOverlay location={location} />
                        </View>
                    )}

                    <View style={styles.zoomContainer}>
                        <Pressable style={styles.zoomCircle} onPress={handleZoom}>
                            <Text style={styles.zoomText}>{zoom === 0 ? '1x' : '2x'}</Text>
                        </Pressable>
                    </View>
                </View>
            </View>



            <View style={styles.bottomArea}>
                <Pressable style={styles.thumbnailButton} onPress={handleOpenGallery}>
                    {latestImage ? (
                        <Image source={{ uri: latestImage }} style={styles.thumbnail} />
                    ) : (
                        <Image source={require('../../../assets/image.png')} style={styles.imageIcon} />
                    )}
                </Pressable>

                <Pressable
                    style={styles.shutterOuter}
                    onPress={() => handleTakePhoto((uri, location) => setPendingCapture({ uri, location }))}
                    disabled={processing}
                >
                    <View style={styles.shutterInner} />
                </Pressable>

                <Pressable style={styles.flipButton} onPress={handleFlip}>
                    <Image source={require('../../../assets/refreshing.png')} style={styles.imageIcon} />
                </Pressable>
            </View>


            {pendingCapture && (
                <View style={styles.stampScreen}>
                    <ViewShot
                        ref={stampRef}
                        style={styles.stampImage}
                        options={{ format: 'jpg', quality: 0.95 }}
                    >
                        <Image
                            source={{ uri: pendingCapture.uri }}
                            style={StyleSheet.absoluteFill}
                            resizeMode="cover"
                        />

                        {pendingCapture.location && (
                            <View style={styles.stampOverlay}>
                                <LocationOverlay location={pendingCapture.location} />
                            </View>
                        )}
                    </ViewShot>
                </View>
            )}


            <CameraMoreModal
                visible={showMore}
                ratio={ratio}
                flash={flash}
                onSelectRatio={handleRatio}
                onSelectFlash={handleFlashMode}
                onClose={() => setShowMore(false)}
            />

        </View>
    );
};

export default CameraScreen;

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#000000',
    },

    center: {
        flex: 1,
        backgroundColor: '#000000',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },

    text: {
        color: '#FFFFFF',
        marginTop: 12,
        fontSize: 15,
    },

    permissionButton: {
        marginTop: 20,
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 25,
        backgroundColor: '#333333',
    },

    buttonText: {
        color: '#FFFFFF',
        fontWeight: '600',
    },

    previewImage: {
        flex: 1,
        width: '100%',
    },

    previewButtons: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        padding: 20,
    },

    actionButton: {
        backgroundColor: '#333333',
        paddingHorizontal: 30,
        paddingVertical: 12,
        borderRadius: 24,
    },

    topArea: {
        height: 90,
        marginTop: 40,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#000000',
        padding: 20,
    },

    topRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },

    smallButton: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: '#222222',
        alignItems: 'center',
        justifyContent: 'center',
    },

    moreButton: {
        width: 46,
        height: 42,
        borderRadius: 22,
        backgroundColor: '#222222',
        alignItems: 'center',
        justifyContent: 'center',
    },

    activeButton: {
        backgroundColor: '#484848',
    },

    activeFlash: {
        tintColor: '#FFD600',
    },

    cameraArea: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        backgroundColor: '#000000',
    },

    cameraFrame: {
        width: '100%',
        aspectRatio: 3 / 4,
        maxHeight: '100%',
        alignSelf: 'center',
        position: 'absolute',
        overflow: 'hidden',
        backgroundColor: '#000000',
    },

    locationPreview: {
        position: 'absolute',
        left: 20,
        right: 20,
        bottom: 55,
        alignItems: 'center',
        zIndex: 2,
    },

    zoomContainer: {
        position: 'absolute',
        bottom: 12,
        left: 0,
        right: 0,
        alignItems: 'center',
    },

    zoomCircle: {
        minWidth: 44,
        height: 34,
        borderRadius: 18,
        paddingHorizontal: 12,
        backgroundColor: 'rgba(55,55,55,0.95)',
        alignItems: 'center',
        justifyContent: 'center',
    },

    zoomText: {
        color: '#FFD600',
        fontSize: 13,
        fontWeight: '600',
    },

    bottomArea: {
        height: 150,
        justifyContent: "space-between",
        paddingTop: 10,
        padding: 20,
        backgroundColor: '#000000',
        flexDirection: "row",
    },

    shutterOuter: {
        width: 68,
        height: 68,
        borderRadius: 34,
        borderWidth: 4,
        borderColor: '#777777',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
    },

    shutterInner: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#FFFFFF',
    },

    thumbnailButton: {
        width: 42,
        height: 42,
        borderRadius: 20,
        marginTop: 10,
        // overflow: 'hidden',
        borderWidth: 0.4,
        borderColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#222222',
    },

    thumbnail: {
        width: '100%',
        height: '100%',
        borderRadius: 25,
    },

    imageIcon: {
        width: 24,
        height: 24,
        tintColor: '#FFFFFF',
    },

    flipButton: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: '#222222',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10,
    },


    stampScreen: {
        position: 'absolute',
        left: -10000,
        top: 0,
        width: 350,
        height: 467,
        backgroundColor: '#000',
        overflow: 'hidden',
    },

    stampImage: {
        width: 350,
        height: 467,
        position: 'relative',
        overflow: 'hidden',
    },

    stampOverlay: {
        position: 'absolute',
        bottom: 15,
        left: 10,
        right: 10,
        alignItems: 'center',
    },

});


