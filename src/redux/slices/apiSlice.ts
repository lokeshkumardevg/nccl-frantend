import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { getBaseURL, API_ENDPOINTS, API_TIMEOUT } from '../../config/config';
import type { RootState } from '../store';

// Define types for API responses
export interface Team {
    _id: string;
    name: string;
    short_name: string;
    logo: string;
}

export interface TeamSummary {
    id: string;
    name: string;
    short_name: string;
    logo: string;
}

export interface Score {
    runs: number;
    wickets: number;
    overs: number;
}

export interface Innings {
    team_id: string;
    score: Score;
}

export interface Commentary {
    ball: string;
    text: string;
    event?: string;
    timestamp?: string;
}

export interface Match {
    _id: string;
    id?: string;
    team1: TeamSummary;
    team2: TeamSummary;
    status: string;
    venue: string;
    date: string;
    innings: Innings[];
    commentary?: Commentary[];
    result?: string;
    series_name?: string;
    is_premium?: boolean;
    overs?: number;
    players_per_side?: number;
    ball_type?: string;
    round?: string;
    toss_winner?: string;
    toss_choice?: string;
    tournament_id?: string;
}

export interface NewsItem {
    _id: string;
    title: string;
    summary: string;
    image_url: string;
    published_at: string;
}

export interface LookingPost {
    _id: string;
    user_name: string;
    user_avatar?: string;
    role: string;
    description: string;
    location: string;
    date: string;
    is_pro: boolean;
    time_ago: string;
}

export interface FeedPost {
    _id: string;
    user_id: string;
    user_name: string;
    user_avatar?: string;
    content: string;
    media_urls: string[];
    likes: string[];
    comments: {
        user_id: string;
        user_name: string;
        text: string;
        createdAt: string;
    }[];
    createdAt: string;
}

export interface Poll {
    _id: string;
    question: string;
    options: string[];
    votes: {
        user_id: string;
        option_index: number;
    }[];
    is_active: boolean;
    expires_at?: string;
    createdAt: string;
}

export interface StoreItem {
    id: string;
    _id?: string;
    title: string;
    price: number;
    original_price?: number;
    image_url: string;
    category: string;
    description?: string;
    rating: number;
}

export interface NetworkItem {
    _id?: string;
    name: string;
    category: string;
    location: string;
    rating: number;
    review_count: number;
    image_url?: string;
    stats_count: number;
    description?: string;
    is_premium: boolean;
    contact_number: string;
    fees_per_match?: number;
    fees_per_day?: number;
    experience_years?: number;
    total_points: number;
    user_id: string;
    facilities?: string[];
    brands?: string[];
    address?: string;
    city?: string;
    std_code?: string;
    landline_number?: string;
    contact_person_name?: string;
    secondary_contact_number?: string;
}

export interface UserProfile {
    _id?: string;
    id?: string;
    name: string;
    phone: string;
    avatar?: string;
    location?: string;
    is_premium: boolean;
    progress: number;
}

export interface Tournament {
    _id?: string;
    id?: string;
    name: string;
    code: string;
    start_date: string;
    end_date: string;
    teams: string[];
    status: string;
    format: string;
    city?: string;
    ground?: string;
    ball_type?: string;
    organizer_name?: string;
    organizer_phone?: string;
    description?: string;
    banner_url?: string;
    created_by?: string;
}

export interface LeaderboardPlayer {
    _id: string;
    name: string;
    avatar?: string;
    matches: number;
    runs: number;
    wickets: number;
    average: number;
    strike_rate: number;
}

export interface LeaderboardTeam {
    _id: string;
    name: string;
    logo: string;
    matches: number;
    wins: number;
    losses: number;
    points: number;
}

export interface Award {
    _id: string;
    name: string;
    description: string;
    icon: string;
    criteria: string;
}

export interface StoreBanner {
    _id: string;
    title: string;
    image_url: string;
    link?: string;
    type: string;
}

export interface HomeBanner {
    _id: string;
    title: string;
    subtitle?: string;
    button_text?: string;
    image_url?: string;
    link?: string;
}

// Create API slice with RTK Query
export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({
        baseUrl: getBaseURL(),
        timeout: API_TIMEOUT,
        prepareHeaders: (headers, { getState }) => {
            const token = (getState() as RootState).user.token;
            if (token) {
                headers.set('authorization', `Bearer ${token}`);
            }
            return headers;
        },
    }),
    tagTypes: ['Matches', 'News', 'Teams', 'Looking', 'Store', 'User', 'Tournaments', 'Leaderboard', 'Awards', 'Feed', 'Polls'],
    endpoints: (builder) => ({
        // Matches
        getMatches: builder.query<Match[], void>({
            query: () => '/api/matches',
            providesTags: ['Matches'],
        }),
        getMatchDetail: builder.query<Match, string>({
            query: (id) => API_ENDPOINTS.MATCH_DETAIL(id),
            providesTags: ['Matches'],
        }),
        createMatch: builder.mutation<Match, Partial<Match>>({
            query: (match) => ({
                url: '/api/matches',
                method: 'POST',
                body: match,
            }),
            invalidatesTags: ['Matches'],
        }),
        updateMatch: builder.mutation<Match, { id: string } & Partial<Match>>({
            query: ({ id, ...patch }) => ({
                url: `/api/matches/${id}`, // MatchDetail endpoint usually supports PATCH too or use standard /api/matches/:id
                method: 'PATCH',
                body: patch,
            }),
            invalidatesTags: ['Matches'],
        }),

        // News
        getNews: builder.query<NewsItem[], void>({
            query: () => '/api/news',
            providesTags: ['News'],
        }),

        // Teams
        getTeams: builder.query<Team[], void>({
            query: () => '/api/teams',
            providesTags: ['Teams'],
        }),

        // Community
        getLookingPosts: builder.query<LookingPost[], void>({
            query: () => '/api/community/looking',
            providesTags: ['Looking'],
        }),
        createLookingPost: builder.mutation<LookingPost, Partial<LookingPost>>({
            query: (post) => ({
                url: '/api/community/looking',
                method: 'POST',
                body: post,
            }),
            invalidatesTags: ['Looking'],
        }),
        getFeedPosts: builder.query<FeedPost[], void>({
            query: () => '/api/community/feed',
            providesTags: ['Feed'],
        }),
        createFeedPost: builder.mutation<FeedPost, Partial<FeedPost>>({
            query: (post) => ({
                url: '/api/community/feed',
                method: 'POST',
                body: post,
            }),
            invalidatesTags: ['Feed'],
        }),
        getPolls: builder.query<Poll[], void>({
            query: () => '/api/community/polls',
            providesTags: ['Polls'],
        }),
        createPoll: builder.mutation<Poll, Partial<Poll>>({
            query: (poll) => ({
                url: '/api/community/polls',
                method: 'POST',
                body: poll,
            }),
            invalidatesTags: ['Polls'],
        }),
        getNetworkItems: builder.query<NetworkItem[], string>({
            query: (category) => `/api/community/network/${category}`,
            providesTags: ['Looking'],
        }),
        createNetworkItem: builder.mutation<NetworkItem, Partial<NetworkItem>>({
            query: (item) => ({
                url: '/api/community/network',
                method: 'POST',
                body: item,
            }),
            invalidatesTags: ['Looking'],
        }),

        // Store
        getStoreItems: builder.query<StoreItem[], void>({
            query: () => '/api/store',
            providesTags: ['Store'],
        }),

        // User Profile (mock for now, implement backend later)
        getUserProfile: builder.query<UserProfile, void>({
            query: () => '/api/user/profile',
            providesTags: ['User'],
        }),

        // Tournaments (mock for now, implement backend later)
        getTournaments: builder.query<Tournament[], void>({
            query: () => '/api/tournaments',
            providesTags: ['Tournaments'],
        }),
        createTournament: builder.mutation<Tournament, Partial<Tournament>>({
            query: (tournament) => ({
                url: '/api/tournaments',
                method: 'POST',
                body: tournament,
            }),
            invalidatesTags: ['Tournaments'],
        }),

        // Leaderboards (mock for now, implement backend later)
        getPlayerLeaderboard: builder.query<LeaderboardPlayer[], void>({
            query: () => '/api/leaderboard/players',
            providesTags: ['Leaderboard'],
        }),
        getTeamLeaderboard: builder.query<LeaderboardTeam[], void>({
            query: () => '/api/leaderboard/teams',
            providesTags: ['Leaderboard'],
        }),

        // Awards (mock for now, implement backend later)
        getAwards: builder.query<Award[], void>({
            query: () => '/api/awards',
            providesTags: ['Awards'],
        }),
        // Banners
        getStoreBanners: builder.query<StoreBanner[], void>({
            query: () => '/api/store/banners', // Updated
        }),
        getHomeBanners: builder.query<HomeBanner[], void>({
            query: () => '/api/home/banners', // Updated
        }),
        // Streaming
        getLiveStreams: builder.query<any[], void>({
            query: () => '/api/streaming/live',
            providesTags: ['Matches'],
        }),
        searchPlayers: builder.query<any, string>({
            query: (q) => API_ENDPOINTS.PLAYERS_SEARCH(q),
        }),
        getPlayerInfo: builder.query<any, string>({
            query: (id) => API_ENDPOINTS.PLAYER_INFO(id),
        }),
        uploadImage: builder.mutation<{ url: string; filename: string }, FormData>({
            query: (formData) => ({
                url: '/uploads/image',
                method: 'POST',
                body: formData,
            }),
        }),
    }),
});

// Export hooks for usage in components
export const {
    useGetMatchesQuery,
    useGetMatchDetailQuery,
    useCreateMatchMutation,
    useUpdateMatchMutation,
    useGetNewsQuery,
    useGetTeamsQuery,
    useGetLookingPostsQuery,
    useCreateLookingPostMutation,
    useGetStoreItemsQuery,
    useGetUserProfileQuery,
    useGetTournamentsQuery,
    useCreateTournamentMutation,
    useGetPlayerLeaderboardQuery,
    useGetTeamLeaderboardQuery,
    useGetAwardsQuery,
    useGetStoreBannersQuery,
    useGetHomeBannersQuery,
    useGetLiveStreamsQuery,
    useSearchPlayersQuery,
    useGetPlayerInfoQuery,
    useGetFeedPostsQuery,
    useCreateFeedPostMutation,
    useGetPollsQuery,
    useCreatePollMutation,
    useGetNetworkItemsQuery,
    useCreateNetworkItemMutation,
    useUploadImageMutation,
} = apiSlice;
