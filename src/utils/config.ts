import { Platform } from 'react-native';

export const getApiUrl = () => {
    // For Android emulator, localhost is 10.0.2.2
    if (__DEV__) {
        return Platform.OS === 'android' ? 'http://192.168.0.5:3001' : 'http://localhost:3001';
    }
    // Otherwise, use the dedicated persistent backend URL
    return 'https://lelam.onrender.com';
};

export const getClientUrl = () => {
    // In React Native we don't really have a client URL like in web,
    // but we can return the API URL or something else if needed for deep linking.
    return '';
}
