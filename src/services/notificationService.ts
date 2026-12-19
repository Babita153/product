import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({                //configures how notifications appear when the app is open.
    handleNotification: async () => ({
        shouldShowBanner: true,                          //allows a banner to appear.
        shouldShowList: true,                            //allows it to appear in the notification list.
        shouldPlaySound: true,                           //allows notification sound.
        shouldSetBadge: false,                           //does not set an app icon badge through this handler.
    }),
});

export const sendProductNotification = async () => {
    try {
        const { status } = await Notifications.getPermissionsAsync();           //check notification permsision

        if (status !== 'granted') {
            const permission = await Notifications.requestPermissionsAsync();       //asks the user if permission has not been granted.
            if (permission.status !== 'granted') {
                console.log('Notification permission denied');
                return;
            }
        }

        const id = await Notifications.scheduleNotificationAsync({       // schedule local notification
            content: {
                title: 'Product Catalog',
                body: 'Your product has been added to cart!',
                sound: 'default'
            },
            trigger: null,                                               //tells Expo to schedule the notification for immediate delivery.
        })
        console.log('Notification scheduled:', id);
    } catch (error) {
        console.log('Notification Error:', error);
    }
};




