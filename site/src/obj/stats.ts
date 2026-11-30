import { Gamemode } from "./common"
import type { CondensedTeam } from "./team"


export type SeasonData = {
    season_id: number
    // stats: OverallStats
    // matches: Array<MatchStatsBasic>
    rounds: Array<RoundStats>
}

export type RoundStats = {
    player_id: string
    player_name: string
    kills: number
    kills_per_minute: number
    deaths: number
    deaths_per_minute: number
    kd: number
    playtime: number
    shots: number
    shots_hit: number
    accuracy: number
    damage: number
    headshots: number
    score: number
    score_per_minute: number
    payload_push_time: number
    domination_captures: number
    domination_counters: number
    control_point_captures: number
}

export type RoundScore = {
    team: CondensedTeam,
    score: number,
    time: number,
    winner: boolean
}

export type AggregatedStats = {
    seasons: number
    teams: number
    matches: number
    maps: {
        payload: number
        domination: number
        control_point: number
    }
    wins: number
    kills: number
    kills_per_minute: number
    deaths: number
    deaths_per_minute: number
    kd: number
    playtime: number
    shots: number
    shots_hit: number
    accuracy: number
    damage: number
    headshots: number
    score: number
    score_per_minute: number
    payload_push_time: number
    domination_captures: number
    domination_counters: number
    control_point_captures: number
}