import type { PlayerAggregatedStats } from "../obj/stats.ts"
import type { PlayerMatch } from "./match.ts"
import type { CondensedTeam } from "./team.ts"


export type PlayerPageData = {
    player: PlayerBasic
    seasons: PlayerSeason[]
    aggregated_stats?: PlayerAggregatedStats
}

export type PlayerSeason = {
    season_id: number
    teams: CondensedTeam[]
    matches: PlayerMatch[]
    aggregated_stats?: PlayerAggregatedStats
}

export type PlayerBasic = {
    player_id: string
    player_name: string
    player_robot: string
}