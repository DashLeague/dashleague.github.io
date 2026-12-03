<template>
  <div
  class="team-head"
  v-if="teamData">
    <div class="team-card">
      <img :src='`/assets/team_logos/${teamData.team.team_id}.png`' alt="" height="275px">
      <h1 class="player-name">{{ teamData.team.team_name }}</h1>
    </div>
    <div 
    v-if="teamData.aggregated_stats"
    class="stat-rank">
      <div class="stat-card">
        <h2>Seasons</h2>
        <h3>{{ teamData.aggregated_stats.seasons }}</h3>
      </div>
      <div class="stat-card">
        <h2>Players</h2>
        <h3>{{ teamData.aggregated_stats.players }}</h3>
      </div>
      <div class="stat-card">
        <h2>Matches</h2>
        <h3>{{ teamData.aggregated_stats.matches }}</h3>
      </div>
      <div class="stat-card">
        <h2>Map Wins</h2>
        <h3>{{ teamData.aggregated_stats.wins }}</h3>
      </div>
    </div>
  </div>

  <div class="flex-list" v-if="teamData?.aggregated_stats">
    <h1 class="center-title">All Time Stats</h1>
    <h4>This is a collection of all player stats on this team</h4>
    <h2 class="center-title">League</h2>
    <div class="stat-rank">
        <div class="stat-card">
          <h2>Seasons</h2>
          <h3>{{ teamData.aggregated_stats.seasons }}</h3>
        </div>
        <div class="stat-card">
          <h2>Players</h2>
          <h3>{{ teamData.aggregated_stats.players }}</h3>
        </div>
        <div class="stat-card">
          <h2>Matches</h2>
          <h3>{{ teamData.aggregated_stats.matches }}</h3>
        </div>
        <div class="stat-card">
          <h2>Map Wins</h2>
          <h3>{{ teamData.aggregated_stats.wins }}</h3>
        </div>
    </div>
    <h2 class="center-title">Scoreboard</h2>
    <div class="stat-rank">
        <div class="stat-card">
          <h2>Kills</h2>
          <h3>{{ teamData.aggregated_stats.kills }}</h3>
        </div>
        <div class="stat-card">
          <h2>Deaths</h2>
          <h3>{{ teamData.aggregated_stats.deaths }}</h3>
        </div>
        <div class="stat-card">
          <h2>KD</h2>
          <h3>{{ teamData.aggregated_stats.kd }}</h3>
        </div>
        <div class="stat-card">
          <h2>Damage</h2>
          <h3>{{ teamData.aggregated_stats.damage }}</h3>
        </div>
        <div class="stat-card">
          <h2>Play Time</h2>
          <h3>{{ SecondsToStamp(teamData.aggregated_stats.playtime) }}</h3>
        </div>
        <div class="stat-card">
          <h2>Shots</h2>
          <h3>{{ teamData.aggregated_stats.shots }}</h3>
        </div>
        <div class="stat-card">
          <h2>Shots Hit</h2>
          <h3>{{ teamData.aggregated_stats.shots_hit }}</h3>
        </div>
        <div class="stat-card">
          <h2>Accuracy</h2>
          <h3>{{ (teamData.aggregated_stats.accuracy*100).toFixed(2) }}%</h3>
        </div>
        <div class="stat-card">
          <h2>Headshots</h2>
          <h3>{{ teamData.aggregated_stats.headshots }}</h3>
        </div>
        <div class="stat-card">
          <h2>Score</h2>
          <h3>{{ teamData.aggregated_stats.score }}</h3>
        </div>
    </div>
    <h2 class="center-title">Objective</h2>
    <div class="stat-rank">
        <div class="stat-card">
          <h2>Time On Cart</h2>
          <h3>{{ SecondsToStamp(teamData.aggregated_stats.payload_push_time) }}</h3>
        </div>
        <div class="stat-card">
          <h2>Domination Captures</h2>
          <h3>{{ teamData.aggregated_stats.domination_captures }}</h3>
        </div>
        <div class="stat-card">
          <h2>Domination Counters</h2>
          <h3>{{ teamData.aggregated_stats.domination_counters }}</h3>
        </div>
        <div class="stat-card">
          <h2>Control Point Captures</h2>
          <h3>{{ teamData.aggregated_stats.control_point_captures }}</h3>
        </div>
    </div>
    <h2 class="center-title">Maps</h2>
    <div class="stat-rank">
      <div class="stat-card">
        <h2>Payload Maps</h2>
        <h3>{{ teamData.aggregated_stats.maps.payload }}</h3>
      </div>
      <div class="stat-card">
        <h2>Domination Maps</h2>
        <h3>{{ teamData.aggregated_stats.maps.domination }}</h3>
      </div>
      <div class="stat-card">
        <h2>Control Point Maps</h2>
        <h3>{{ teamData.aggregated_stats.maps.control_point }}</h3>
      </div>
    </div>
  </div>

  <div class="season-buttons">
      <router-link v-if="seasons" v-for="season in seasons" :to="`/team/${teamID}/season_${season.season_id}`"
          :class="{ selected: Number(season.season_id) === Number(current_season) }">
          Season {{ season.season_id }}
      </router-link>
  </div>
  <div
  class="flex-list"
  v-if="current_season_data && teamData"
  :style="{
        '--team-color': `#${teamData.team.team_color}`
            }">
    <h1>Players this season</h1>
    <div class="player-rank">
      <router-link
      v-for="player in current_season_data.players"
      class="player-card"
      :to="`/player/${player.player_id}/season_${current_season}`"
      >
      <img :src='`/assets/robots/${player.player_robot}`' alt="" height="72px">
      <h3>{{ player.player_name }}</h3>
    </router-link>
    </div>
    <div class="flex-list" v-if="current_season_data?.aggregated_stats">
      <h1 class="center-title">Season Stats</h1>
      <h2 class="center-title">League</h2>
      <div class="stat-rank">
          <div class="stat-card">
            <h2>Players</h2>
            <h3>{{ current_season_data.aggregated_stats.players }}</h3>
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
        <MatchSimpleItem v-for="item in cycle.matches" :match_id="item.match_id"
            :match="item"
            />
    </template>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
    teamID: {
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
import { get_team } from "../api/teams.ts";
import { useRouter } from 'vue-router';
import type { Cycle, Season } from '@/obj/season.ts';
import type { TeamPageData, TeamSeason } from '@/obj/team.ts';
import MatchSimpleItem from '@/components/MatchSimpleItem.vue';
import { SecondsToStamp } from '@/obj/common.ts';

let current_season = ref(-1)

const current_season_data = computed(() =>
  teamData.value?.seasons?.find(
    season => season.season_id === current_season.value
  )
)
const cycles = ref<Cycle[]>([])
const router = useRouter()
const seasons = ref<Season[]>([])
const teamData = ref<TeamPageData | null>()

const load_data = async () => {
    console.log(props.teamID);
    seasons.value = []
    teamData.value = null

    const team_data = await get_team(props.teamID);

    if (!team_data) {
        router.replace('/404');
    }

    teamData.value = team_data;
    document.title = `${teamData.value?.team.team_name ?? "Unknown"}'s History`
    team_data?.seasons.forEach(season => {
      seasons.value.push({
        season_id: season.season_id,
        cycles: []
      })
    });

    teamData.value?.seasons.sort((a:TeamSeason,b:TeamSeason) => b.season_id - a.season_id);
    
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
          } as Cycle)
      }
  });

  // Sorting cycle so the latest is at the top
  cycles.value.sort((a:Cycle,b:Cycle) => b.cycle_id - a.cycle_id);
}

watch(
    () => props.seasonID,
    () => update_season(),
    { immediate: true }
)
onMounted(() => load_data());
</script>