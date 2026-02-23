import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import type { RootState } from '../store';
import apiClient from '../../api/client';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface UserProfile {
    _id?: string;
    id?: string;
    name: string;
    phone: string;
    email?: string;
    avatar?: string;
    location?: string;
    gender?: string;
    playing_role?: string;
    batting_style?: string;
    bowling_style?: string;
    dob?: string;
    is_premium: boolean;
    premium_expiry?: string;
    progress: number;
    fcm_token?: string;
    roles?: string[];
    app_code?: string;
}

interface UserState {
    profile: UserProfile | null;
    token: string | null;
    isAuthenticated: boolean;
    loading: boolean;
    error: string | null;
    premiumModalVisible: boolean; // Global visibility for premium modal
    preferences: {
        notifications: boolean;
        darkMode: boolean;
    };
}

// Async thunks
export const fetchUserProfile = createAsyncThunk(
    'user/fetchProfile',
    async () => {
        const response = await apiClient.get('/user/profile');
        return response.data;
    }
);

export const checkPremiumStatus = createAsyncThunk(
    'user/checkPremium',
    async (userId: string) => {
        const response = await apiClient.get(`/premium/check/${userId}`);
        return response.data;
    }
);

export const initializeAuth = createAsyncThunk(
    'user/initializeAuth',
    async (_, { dispatch }) => {
        const token = await AsyncStorage.getItem('auth_token');
        if (token) {
            try {
                const response = await apiClient.get('/user/profile');
                return { user: response.data, token };
            } catch (error) {
                await AsyncStorage.removeItem('auth_token');
                throw error;
            }
        }
        return null;
    }
);

export const loginUser = createAsyncThunk(
    'user/login',
    async (data: { phone: string }, { rejectWithValue }) => {
        try {
            const response = await apiClient.post('/auth/login', { phone: data.phone });
            if (response.data.access_token) {
                await AsyncStorage.setItem('auth_token', response.data.access_token);
                return response.data;
            } else {
                return rejectWithValue('Invalid response from server');
            }
        } catch (error: any) {
            // ... (keep error handling)
            let message = 'Login failed';
            if (error.response?.data?.detail) {
                if (typeof error.response.data.detail === 'string') {
                    message = error.response.data.detail;
                } else if (Array.isArray(error.response.data.detail)) {
                    message = error.response.data.detail[0]?.msg || JSON.stringify(error.response.data.detail);
                } else {
                    message = JSON.stringify(error.response.data.detail);
                }
            }
            return rejectWithValue(message);
        }
    }
);

export const registerUser = createAsyncThunk(
    'user/register',
    async (data: { name: string, phone: string, location: string, email?: string, roles?: string[] }, { rejectWithValue }) => {
        try {
            const response = await apiClient.post('/auth/register', data);
            // After register, the backend might return the token if it's an auto-login register
            if (response.data.access_token) {
                await AsyncStorage.setItem('auth_token', response.data.access_token);
            }
            return response.data;
        } catch (error: any) {
            // ... (keep error handling)
            let message = 'Registration failed';
            if (error.response?.data?.detail) {
                if (typeof error.response.data.detail === 'string') {
                    message = error.response.data.detail;
                } else if (Array.isArray(error.response.data.detail)) {
                    message = error.response.data.detail[0]?.msg || JSON.stringify(error.response.data.detail);
                } else {
                    message = JSON.stringify(error.response.data.detail);
                }
            }
            return rejectWithValue(message);
        }
    }
);

export const logoutUserThunk = createAsyncThunk(
    'user/logout',
    async (_, { rejectWithValue }) => {
        try {
            await apiClient.post('/auth/logout');
            await AsyncStorage.removeItem('auth_token');
            return true;
        } catch (error: any) {
            await AsyncStorage.removeItem('auth_token');
            return rejectWithValue('Logout failed');
        }
    }
);

export const updateProfile = createAsyncThunk(
    'user/updateProfile',
    async (data: Partial<UserProfile>, { rejectWithValue }) => {
        try {
            const response = await apiClient.put('/user/profile', data);
            return response.data;
        } catch (error: any) {
            let message = 'Update failed';
            if (error.response?.data?.detail) {
                if (typeof error.response.data.detail === 'string') {
                    message = error.response.data.detail;
                } else if (Array.isArray(error.response.data.detail)) {
                    message = error.response.data.detail[0]?.msg || JSON.stringify(error.response.data.detail);
                } else {
                    message = JSON.stringify(error.response.data.detail);
                }
            }
            return rejectWithValue(message);
        }
    }
);

const initialState: UserState = {
    profile: null,
    token: null,
    isAuthenticated: false, // Start with login
    loading: false,
    error: null,
    premiumModalVisible: false,
    preferences: {
        notifications: true,
        darkMode: false,
    },
};

export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUserProfile: (state, action: PayloadAction<UserState['profile']>) => {
            state.profile = action.payload;
        },
        updateUserProgress: (state, action: PayloadAction<number>) => {
            if (state.profile) {
                state.profile.progress = action.payload;
            }
        },
        setPremiumStatus: (state, action: PayloadAction<{ is_premium: boolean; premium_expiry?: string }>) => {
            if (state.profile) {
                state.profile.is_premium = action.payload.is_premium;
                state.profile.premium_expiry = action.payload.premium_expiry;
            }
        },
        setAuthenticated: (state, action: PayloadAction<boolean>) => {
            state.isAuthenticated = action.payload;
        },
        updatePreferences: (state, action: PayloadAction<Partial<UserState['preferences']>>) => {
            state.preferences = { ...state.preferences, ...action.payload };
        },
        setPremiumModalVisible: (state, action: PayloadAction<boolean>) => {
            state.premiumModalVisible = action.payload;
        },
        logout: (state) => {
            state.profile = null;
            state.token = null;
            state.isAuthenticated = false;
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchUserProfile.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchUserProfile.fulfilled, (state, action) => {
                state.loading = false;
                state.profile = action.payload;
            })
            .addCase(fetchUserProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch profile';
            })
            .addCase(checkPremiumStatus.fulfilled, (state, action) => {
                if (state.profile) {
                    state.profile.is_premium = action.payload.is_premium;
                    state.profile.premium_expiry = action.payload.expiry;
                }
            })
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                // action.payload is { access_token, user }
                state.profile = action.payload.user;
                state.token = action.payload.access_token;
                state.isAuthenticated = true;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string || 'Login failed';
            })
            .addCase(initializeAuth.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(initializeAuth.fulfilled, (state, action) => {
                state.loading = false;
                if (action.payload) {
                    state.profile = action.payload.user;
                    state.token = action.payload.token;
                    state.isAuthenticated = true;
                }
            })
            .addCase(initializeAuth.rejected, (state, action) => {
                state.loading = false;
                state.isAuthenticated = false;
            })
            .addCase(registerUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.profile = action.payload.user || action.payload;
                state.token = action.payload.access_token;
                state.isAuthenticated = true;
                state.loading = false;
                state.error = null;
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string || 'Registration failed';
            })
            .addCase(logoutUserThunk.fulfilled, (state) => {
                state.profile = null;
                state.isAuthenticated = false;
                state.loading = false;
                state.error = null;
            })
            .addCase(logoutUserThunk.rejected, (state) => {
                state.profile = null;
                state.isAuthenticated = false;
                state.loading = false;
                state.error = null;
            })
            .addCase(updateProfile.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateProfile.fulfilled, (state, action) => {
                state.loading = false;
                state.profile = action.payload;
                state.error = null;
            })
            .addCase(updateProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string || 'Update failed';
            });
    },
});

export const {
    setUserProfile,
    updateUserProgress,
    setPremiumStatus,
    setAuthenticated,
    updatePreferences,
    setPremiumModalVisible,
    logout,
} = userSlice.actions;

// Selectors
export const selectUserProfile = (state: RootState) => {
    const profile = state.user.profile;
    // Robust check: if the profile has a 'user' property, it might be the old bad state { access_token, user }
    if (profile && (profile as any).user && typeof (profile as any).user === 'object') {
        return (profile as any).user;
    }
    return profile;
};
export const selectIsAuthenticated = (state: RootState) => state.user.isAuthenticated;
export const selectAuthToken = (state: RootState) => state.user.token;
export const selectUserPreferences = (state: RootState) => state.user.preferences;
export const selectIsPremium = (state: RootState) => state.user.profile?.is_premium ?? false;
export const selectUserLoading = (state: RootState) => state.user.loading;
export const selectPremiumModalVisible = (state: RootState) => state.user.premiumModalVisible;

export default userSlice.reducer;
