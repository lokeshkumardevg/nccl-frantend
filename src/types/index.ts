export interface TeamSummary {
    id: string;
    _id?: string;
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
    id?: string;
    _id?: string;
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
}

export interface NewsItem {
    id: string;
    title: string;
    summary: string;
    image_url: string;
    published_at: string;
}

export interface CommunityItem {
    id: string;
    title: string;
    icon: string;
}

export interface Tournament {
    id?: string;
    _id?: string;
    name: string;
    code: string;
    start_date: string;
    end_date: string;
    teams?: string[];
    status: string;
    format: string;
    created_by?: string;
}
