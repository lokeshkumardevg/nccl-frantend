import axios from 'axios';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Match, NewsItem } from '../types';

// Use local IP for physical devices, 10.0.2.2 for Android emulator
const DEV_API_URL = Platform.OS === 'android'
    ? 'http://10.0.2.2:8000/api'
    : 'http://localhost:8000/api';

const client = axios.create({
    baseURL: DEV_API_URL,
    timeout: 10000,
});

// Add a request interceptor to add the auth token to headers
client.interceptors.request.use(
    async (config) => {
        try {
            const token = await AsyncStorage.getItem('auth_token');
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        } catch (error) {
            console.error('Error getting token from AsyncStorage:', error);
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export const getMatches = async (): Promise<Match[]> => {
    try {
        const response = await client.get<Match[]>('/matches');
        return response.data;
    } catch (error) {
        console.error('Error fetching matches:', error);
        return [];
    }
};

export const getMatchDetail = async (id: string): Promise<Match | null> => {
    try {
        const response = await client.get<Match>(`/matches/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching match detail:', error);
        return null;
    }
};

export const getNews = async (): Promise<NewsItem[]> => {
    try {
        const response = await client.get<NewsItem[]>('/news');
        return response.data;
    } catch (error) {
        console.error('Error fetching news:', error);
        return [];
    }
};

export const getTeams = async () => {
    try {
        const response = await client.get('/teams');
        return response.data;
    } catch (error) {
        console.error('Error fetching teams:', error);
        return [];
    }
};

export const getLookingPosts = async () => {
    try {
        const response = await client.get('/looking');
        return response.data;
    } catch (error) {
        console.error('Error fetching looking posts:', error);
        return [];
    }
};

export const getStoreItems = async () => {
    try {
        const response = await client.get('/store');
        return response.data;
    } catch (error) {
        console.error('Error fetching store items:', error);
        return [];
    }
};

export default client;
export const createLookingPost = async (post: any) => {
    const response = await client.post('/community/looking', post);
    return response.data;
};
