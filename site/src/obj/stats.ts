import { Gamemode } from "./common"
import type { CondensedTeam } from "./team"

export type RoundStats = {
    player_id: string
    player_name: string
    kills: number
    deaths: number
    kd: number
    playtime: number
    shots: number
    shots_hit: number
    accuracy: number
    damage: number
    headshots: number
    score: number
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

export type PlayerAggregatedStats = {
    seasons?: number
    teams: number
    matches: number
    maps: {
        payload: number
        domination: number
        control_point: number
    }
    wins: number
    kills: number
    deaths: number
    kd: number
    playtime: number
    shots: number
    shots_hit: number
    accuracy: number
    damage: number
    headshots: number
    score: number
    payload_push_time: number
    domination_captures: number
    domination_counters: number
    control_point_captures: number
}

export type TeamAggregatedStats = {
    seasons?: number
    players: number
    matches: number
    maps: {
        payload: number
        domination: number
        control_point: number
    }
    wins: number
    kills: number
    deaths: number
    kd: number
    playtime: number
    shots: number
    shots_hit: number
    accuracy: number
    damage: number
    headshots: number
    score: number
    payload_push_time: number
    domination_captures: number
    domination_counters: number
    control_point_captures: number
}