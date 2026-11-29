<template>
  <div
  v-if="playerData">
    <h1>{{ playerData.player.player_name }}</h1>
    <div class="stat-rank">
      <div class="stat-card">
        <h2>Seasons</h2>
        <h3>3</h3>
      </div>
      <div class="stat-card">
        <h2>Players</h2>
        <h3>3</h3>
      </div>
      <div class="stat-card">
        <h2>Matches</h2>
        <h3>3</h3>
      </div>
      <div class="stat-card">
        <h2>Wins</h2>
        <h3>3</h3>
      </div>
    </div>
  </div>

  <div class="season-buttons">
      <router-link v-if="seasons" v-for="season in seasons" :to="`/player/${playerID}/season_${season.season_id}`"
          :class="{ selected: Number(season.season_id) === Number(current_season) }">
          Season {{ season.season_id }}
      </router-link>
  </div>
  <div
  class="flex-list"
  v-if="current_season_data && playerData">
    <h1>Players this season</h1>
    <div class="team-ranks">
      <TeamRank
        :teams="current_season_data.teams"
        :season="seasonID"/>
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
        <div>
          <p v-if="match.played_for_home">Played For: {{ match.teams.home.team_name }}</p>
          <p v-else>Played For: {{ match.teams.home.team_name }}</p>
          <div
          v-for="round in match.rounds"
          style="margin: 1em;">
            <p>Map                             : {{ round.map.name                               }}</p>
            <p>Time                            : {{ SecondsToStamp(round.time)                   }}</p>
            <p>Kills                           : {{ round.stats.kills                            }}</p>
            <p>Kills Per Minute                : {{ round.stats.kills_per_minute                 }}</p>
            <p>Deaths                          : {{ round.stats.deaths                           }}</p>
            <p>Deaths Per Minute               : {{ round.stats.deaths_per_minute                }}</p>
            <p>KD                              : {{ round.stats.kd                               }}</p>
            <p>Time                            : {{ round.stats.playtime                         }}</p>
            <p>Shots                           : {{ round.stats.shots                            }}</p>
            <p>Shots Hit                       : {{ round.stats.shots_hit                        }}</p>
            <p>Accuracy                        : {{ round.stats.accuracy                         }}</p>
            <p>Headshots                       : {{ round.stats.headshots                        }}</p>
            <p>Damage                          : {{ round.stats.damage                           }}</p>
            <p>Score                           : {{ round.stats.score                            }}</p>
            <p>Score Per Minute                : {{ round.stats.score_per_minute                 }}</p>
            <p>Time On Cart                    : {{ round.stats.payload_push_time                }}</p>
            <p>Captures                        : {{ round.stats.domination_captures              }}</p>
            <p>Captures                        : {{ round.stats.control_point_captures           }}</p>
            <p>Counters                        : {{ round.stats.domination_counters              }}</p>
            <p>Terminal Interactions           : {{ round.stats.terminal_interactions            }}</p>
            <p>Terminal Interactions Per Minute: {{ round.stats.terminal_interactions_per_minute }}</p>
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
import PlayerMatchStats from '@/components/PlayerMatchStats.vue';
import PlayerMapStatBlock from '@/components/PlayerMapStatBlock.vue';
import { SecondsToStamp } from '@/obj/common';

const condensed_data = ref(false);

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