import { io } from 'socket.io-client';
import { getApiUrl } from './utils/config';

export const socket = io(getApiUrl(), {
    autoConnect: false,
    transports: ['websocket'], // Often better for React Native
});
