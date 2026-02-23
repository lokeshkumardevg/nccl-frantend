// Global API Configuration
// Change this URL based on your environment

// For Android Emulator, use 10.0.2.2 instead of localhost
// For iOS Simulator, use localhost
// For physical device, use your computer's IP address

const API_CONFIG = {
    // Development URLs
    ANDROID_EMULATOR: 'http://10.0.2.2:8000',
    IOS_SIMULATOR: 'http://localhost:8000',
    PHYSICAL_DEVICE: 'http://192.168.1.100:8000', // Replace with your IP

    // Production URL
    PRODUCTION: 'https://api.nccl.com',
};

// Automatically detect platform and use appropriate URL
import { Platform } from 'react-native';

// Set this to 'development' or 'production'
const ENVIRONMENT: 'development' | 'production' = 'development';

export const getBaseURL = (): string => {
    if (ENVIRONMENT !== 'development') {
        return API_CONFIG.PRODUCTION;
    }

    // Development environment
    if (Platform.OS === 'android') {
        return API_CONFIG.ANDROID_EMULATOR;
    } else if (Platform.OS === 'ios') {
        return API_CONFIG.IOS_SIMULATOR;
    }

    // Fallback
    return API_CONFIG.ANDROID_EMULATOR;
};

export const API_ENDPOINTS = {
    // Matches
    MATCHES: '/api/matches',
    MATCH_DETAIL: (id: string) => `/api/matches/${id}`,
    LIVE_ALL: '/api/matches/live/all',
    COMMENTARY: (id: string) => `/api/matches/${id}/commentary`,
    MATCH_SCORECARD: (id: string) => `/api/matches/${id}/scorecard`,
    MATCH_INFO: (id: string) => `/api/matches/${id}/info`,

    // News
    NEWS: '/api/news',

    // Teams
    TEAMS: '/api/teams',

    // Looking/Community
    LOOKING: '/api/looking',

    // Store
    STORE: '/api/store',

    // User (to be implemented in backend)
    USER_PROFILE: '/api/user/profile',
    USER_STATS: '/api/user/stats',

    // Players
    PLAYERS_SEARCH: (q: string) => `/api/players/search?q=${q}`,
    PLAYER_INFO: (id: string) => `/api/players/${id}`,

    // Tournaments (to be implemented in backend)
    TOURNAMENTS: '/api/tournaments',
    TOURNAMENT_DETAIL: (id: string) => `/api/tournaments/${id}`,

    // Leaderboards (to be implemented in backend)
    PLAYER_LEADERBOARD: '/api/leaderboard/players',
    TEAM_LEADERBOARD: '/api/leaderboard/teams',

    // Awards (to be implemented in backend)
    AWARDS: '/api/awards',

    // Banners
    STORE_BANNERS: '/api/store/banners',
    HOME_BANNERS: '/api/home/banners',
};

export const API_TIMEOUT = 10000; // 10 seconds
export const RETRY_COUNT = 3;
