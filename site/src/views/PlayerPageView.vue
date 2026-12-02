<template>
  <div
  class="player-head"
  v-if="playerData">
    <div class="player-card">
      <img :src='`/assets/robots/${playerData.player.player_robot}`' alt="" height="275px">
      <h3 class="player-name">{{ playerData.player.player_name }}</h3>
    </div>
    <div 
    v-if="playerData.aggregated_stats"
    class="stat-rank">
      <div class="stat-card">
        <h2>Seasons</h2>
        <h3>{{ playerData.aggregated_stats.seasons }}</h3>
      </div>
      <div class="stat-card">
        <h2>Teams</h2>
        <h3>{{ playerData.aggregated_stats.teams }}</h3>
      </div>
      <div class="stat-card">
        <h2>Matches</h2>
        <h3>{{ playerData.aggregated_stats.matches }}</h3>
      </div>
      <div class="stat-card">
        <h2>Map Wins</h2>
        <h3>{{ playerData.aggregated_stats.wins }}</h3>
      </div>
    </div>
  </div>
  <div class="flex-list" v-if="playerData?.aggregated_stats">
    <h1 class="center-title">All Time Stats</h1>
    <h2 class="center-title">League</h2>
    <div class="stat-rank">
        <div class="stat-card">
          <h2>Seasons</h2>
          <h3>{{ playerData.aggregated_stats.seasons }}</h3>
        </div>
        <div class="stat-card">
          <h2>Teams</h2>
          <h3>{{ playerData.aggregated_stats.teams }}</h3>
        </div>
        <div class="stat-card">
          <h2>Matches</h2>
          <h3>{{ playerData.aggregated_stats.matches }}</h3>
        </div>
        <div class="stat-card">
          <h2>Map Wins</h2>
          <h3>{{ playerData.aggregated_stats.wins }}</h3>
        </div>
    </div>
    <h2 class="center-title">Scoreboard</h2>
    <div class="stat-rank">
        <div class="stat-card">
          <h2>Kills</h2>
          <h3>{{ playerData.aggregated_stats.kills }}</h3>
        </div>
        <div class="stat-card">
          <h2>Deaths</h2>
          <h3>{{ playerData.aggregated_stats.deaths }}</h3>
        </div>
        <div class="stat-card">
          <h2>KD</h2>
          <h3>{{ playerData.aggregated_stats.kd }}</h3>
        </div>
        <div class="stat-card">
          <h2>Damage</h2>
          <h3>{{ playerData.aggregated_stats.damage }}</h3>
        </div>
        <div class="stat-card">
          <h2>Play Time</h2>
          <h3>{{ SecondsToStamp(playerData.aggregated_stats.playtime) }}</h3>
        </div>
        <div class="stat-card">
          <h2>Shots</h2>
          <h3>{{ playerData.aggregated_stats.shots }}</h3>
        </div>
        <div class="stat-card">
          <h2>Shots Hit</h2>
          <h3>{{ playerData.aggregated_stats.shots_hit }}</h3>
        </div>
        <div class="stat-card">
          <h2>Accuracy</h2>
          <h3>{{ (playerData.aggregated_stats.accuracy*100).toFixed(2) }}%</h3>
        </div>
        <div class="stat-card">
          <h2>Headshots</h2>
          <h3>{{ playerData.aggregated_stats.headshots }}</h3>
        </div>
        <div class="stat-card">
          <h2>Score</h2>
          <h3>{{ playerData.aggregated_stats.score }}</h3>
        </div>
    </div>
    <h2 class="center-title">Objective</h2>
    <div class="stat-rank">
        <div class="stat-card">
          <h2>Time On Cart</h2>
          <h3>{{ SecondsToStamp(playerData.aggregated_stats.payload_push_time) }}</h3>
        </div>
        <div class="stat-card">
          <h2>Domination Captures</h2>
          <h3>{{ playerData.aggregated_stats.domination_captures }}</h3>
        </div>
        <div class="stat-card">
          <h2>Domination Counters</h2>
          <h3>{{ playerData.aggregated_stats.domination_counters }}</h3>
        </div>
        <div class="stat-card">
          <h2>Control Point Captures</h2>
          <h3>{{ playerData.aggregated_stats.control_point_captures }}</h3>
        </div>
    </div>
    <h2 class="center-title">Maps</h2>
    <div class="stat-rank">
      <div class="stat-card">
        <h2>Payload Maps</h2>
        <h3>{{ playerData.aggregated_stats.maps.payload }}</h3>
      </div>
      <div class="stat-card">
        <h2>Domination Maps</h2>
        <h3>{{ playerData.aggregated_stats.maps.domination }}</h3>
      </div>
      <div class="stat-card">
        <h2>Control Point Maps</h2>
        <h3>{{ playerData.aggregated_stats.maps.control_point }}</h3>
      </div>
    </div>
  </div>
  
  <!-- Season Specific stuff -->
  <div class="season-buttons">
      <router-link v-if="seasons" v-for="season in seasons" :to="`/player/${playerID}/season_${season.season_id}`"
          :class="{ selected: Number(season.season_id) === Number(current_season) }">
          Season {{ season.season_id }}
      </router-link>
  </div>
  <div
  class="flex-list"
  v-if="current_season_data && playerData">
    <h1>Teams this season</h1>
    <div class="team-ranks">
      <TeamRank
        :teams="current_season_data.teams"
        :season="seasonID"/>
    </div>
    <div class="flex-list" v-if="current_season_data?.aggregated_stats">
    <h1 class="center-title">Season Stats</h1>
    <h2 class="center-title">League</h2>
    <div class="stat-rank">
        <div class="stat-card">
          <h2>Teams</h2>
          <h3>{{ current_season_data.aggregated_stats.teams }}</h3>
        </div>
        <div class="stat-card">
          <h2>Matches</h2>
          <h3>{{ current_season_data.aggregated_stats.matches }}</h3>
        </div>
        <div class="stat-card">
          <h2>Map Wins</h2>
          <h3>{{ current_season_data.aggregated_stats.wins }}</h3>
        </div>
    </div>
    <h2 class="center-title">Scoreboard</h2>
    <div class="stat-rank">
        <div class="stat-card">
          <h2>Kills</h2>
          <h3>{{ current_season_data.aggregated_stats.kills }}</h3>
        </div>
        <div class="stat-card">
          <h2>Deaths</h2>
          <h3>{{ current_season_data.aggregated_stats.deaths }}</h3>
        </div>
        <div class="stat-card">
          <h2>KD</h2>
          <h3>{{ current_season_data.aggregated_stats.kd }}</h3>
        </div>
        <div class="stat-card">
          <h2>Damage</h2>
          <h3>{{ current_season_data.aggregated_stats.damage }}</h3>
        </div>
        <div class="stat-card">
          <h2>Play Time</h2>
          <h3>{{ SecondsToStamp(current_season_data.aggregated_stats.playtime) }}</h3>
        </div>
        <div class="stat-card">
          <h2>Shots</h2>
          <h3>{{ current_season_data.aggregated_stats.shots }}</h3>
        </div>
        <div class="stat-card">
          <h2>Shots Hit</h2>
          <h3>{{ current_season_data.aggregated_stats.shots_hit }}</h3>
        </div>
        <div class="stat-card">
          <h2>Accuracy</h2>
          <h3>{{ (current_season_data.aggregated_stats.accuracy*100).toFixed(2) }}%</h3>
        </div>
        <div class="stat-card">
          <h2>Headshots</h2>
          <h3>{{ current_season_data.aggregated_stats.headshots }}</h3>
        </div>
        <div class="stat-card">
          <h2>Score</h2>
          <h3>{{ current_season_data.aggregated_stats.score }}</h3>
        </div>
    </div>
    <h2 class="center-title">Objective</h2>
    <div class="stat-rank">
        <div class="stat-card">
          <h2>Time On Cart</h2>
          <h3>{{ SecondsToStamp(current_season_data.aggregated_stats.payload_push_time) }}</h3>
        </div>
        <div class="stat-card">
          <h2>Domination Captures</h2>
          <h3>{{ current_season_data.aggregated_stats.domination_captures }}</h3>
        </div>
        <div class="stat-card">
          <h2>Domination Counters</h2>
          <h3>{{ current_season_data.aggregated_stats.domination_counters }}</h3>
        </div>
        <div class="stat-card">
          <h2>Control Point Captures</h2>
          <h3>{{ current_season_data.aggregated_stats.control_point_captures }}</h3>
        </div>
    </div>
    <h2 class="center-title">Maps</h2>
    <div class="stat-rank">
      <div class="stat-card">
        <h2>Payload Maps</h2>
        <h3>{{ current_season_data.aggregated_stats.maps.payload }}</h3>
      </div>
      <div class="stat-card">
        <h2>Domination Maps</h2>
        <h3>{{ current_season_data.aggregated_stats.maps.domination }}</h3>
      </div>
      <div class="stat-card">
        <h2>Control Point Maps</h2>
        <h3>{{ current_season_data.aggregated_stats.maps.control_point }}</h3>
      </div>
    </div>
  </div>
    <h1>Matches</h1>
    <template v-for="cycle in cycles">
        <h1>Cycle {{ cycle.cycle_id }} <span v-if="cycle.playoff">[Playoffs]</span></h1>
        <template
        v-for="match in cycle.matches"
        >
        <MatchSimpleItem
          :match="match"
          />
        <div
        class="player-round-stats">
          <div
          v-for="round in match.rounds"
          class="match-map player">
          <div class="match-map-head">
              <span>
                  <h1>Map: </h1>
                  <h1>{{ MapNames[round.map.name] }}</h1>
              </span>
              <span>
                  <h1>Winner:</h1>
                  <h1 v-if="round.results.home.winner">{{ match.teams.home.team_name }}</h1>
                  <h1 v-if="round.results.away.winner">{{ match.teams.away.team_name }}</h1>
              </span>
              <span>
                  <h1>Played For:</h1>
                  <h1 v-if="match.played_for_home">{{ match.teams.home.team_name }}</h1>
                  <h1 v-else>{{ match.teams.home.team_name }}</h1>
              </span>
              <span>
                  <h1>Time: </h1>
                  <h1>{{ SecondsToStamp(round.time) }}</h1>
              </span>
          </div>
          <h2 class="center-title">Classic Stats</h2>
          <table class="match-map-stats-table player">
            <thead>
              <tr>
                <th>Kills</th>
                <th>Deaths</th>
                <th>KD</th>
                <th>Shots</th>
                <th>Headshots</th>
                <th>Score</th>
                <th v-if="[Gamemode.Payload].includes(round.map.mode)">Time On Cart</th>
                <th v-if="[Gamemode.Domination, Gamemode.ControlPoint, Gamemode.DoubleControlPoint].includes(round.map.mode)">Captures</th>
                <th v-if="[Gamemode.Domination].includes(round.map.mode)">Counters</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{{ round.stats.kills ?? '?'}}</td>
                <td>{{ round.stats.deaths ?? '?'}}</td>
                <td>{{ round.stats.kd ?? '?'}}</td>
                <td>{{ round.stats.shots ?? '?'}}</td>
                <td>{{ round.stats.headshots ?? '?'}}</td>
                <td>{{ round.stats.score ?? '?'}}</td>
                <td v-if="[Gamemode.Payload].includes(round.map.mode)">{{ round.stats.payload_push_time ?? '?'}}</td>
                <td v-if="[Gamemode.Domination, Gamemode.ControlPoint, Gamemode.DoubleControlPoint].includes(round.map.mode)">{{ round.stats.domination_captures ?? round.stats.domination_captures ?? 0 }}</td>
                <td v-if="[Gamemode.Domination].includes(round.map.mode)">{{ round.stats.domination_counters ?? '?'}}</td>
              </tr>
            </tbody>
          </table>
          </div>
        </div>
        </template>
        

    </template>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
    playerID: {
        type: String,
        required: true,
    },
    seasonID: {
        type: Number,
        required: false,
        default: -1,
    }
})

import { ref, onMounted, watch, computed } from 'vue';
import { useRouter } from 'vue-router';
import type { PlayerCycle, Season } from '@/obj/season.ts';
import MatchSimpleItem from '@/components/MatchSimpleItem.vue';
import type { PlayerPageData, PlayerSeason } from '@/obj/player.ts';
import { get_player } from '@/api/players.ts';
import TeamRank from '@/components/TeamRank.vue';
import { Gamemode, MapNames, SecondsToStamp } from '@/obj/common';

let current_season = ref(-1)

const current_season_data = computed(() =>
  playerData.value?.seasons?.find(
    season => season.season_id === current_season.value
  )
)
const cycles = ref<PlayerCycle[]>([])
const router = useRouter()
const seasons = ref<Season[]>([])
const playerData = ref<PlayerPageData | null>()

const load_data = async () => {
    console.log(props.playerID);
    seasons.value = []
    playerData.value = null

    const team_data = await get_player(props.playerID);

    if (!team_data) {
        router.replace('/404');
    }

    playerData.value = team_data;
    document.title = `${playerData.value?.player.player_name ?? "Unknown"}'s stats`
    team_data?.seasons.forEach(season => {
      seasons.value.push({
        season_id: season.season_id,
        cycles: []
      })
    });

    playerData.value?.seasons.sort((a:PlayerSeason,b:PlayerSeason) => b.season_id - a.season_id);
    
    update_season();
}

const update_season = async () => {
  if (Number(props.seasonID) == -1){
    current_season.value = seasons.value.at(-1)?.season_id ?? 11
  } else {
    current_season.value = Number(props.seasonID)
  }

  cycles.value = [];
  current_season_data.value?.matches?.forEach(match => {
      const cycle = cycles.value.find(cycle => cycle.cycle_id === match.cycle);
      if (cycle) {
          cycle.matches.push(match)
      } else {
          cycles.value.push({
              cycle_id: match.cycle,
              playoff: match.playoff,
              matches: [match]
          } as PlayerCycle)
      }
  });

  // Sorting cycle so the latest is at the top
  cycles.value.sort((a:PlayerCycle,b:PlayerCycle) => b.cycle_id - a.cycle_id);
}

watch(
    () => props.seasonID,
    () => update_season(),
    { immediate: true }
)
onMounted(() => load_data());
</script>