<template>
  <tr>
      <td>
        <router-link
        class="table-button"
        :to="`/player/${round.stats.player_id}`">{{ round.stats.player_name }}</router-link>
      </td>
      <td>{{ round.stats.kills }}</td>
      <!-- <td>{{ round.stats.kills_per_minute}}</td> -->
      <td>{{ round.stats.deaths }}</td>
      <!-- <td>{{ round.stats.deaths_per_minute}}</td> -->
      <td>{{ round.stats.kd }}</td>
      <!-- <td>{{ round.stats.playtime}}</td> -->
      <!-- <td>{{ round.stats.shots}}</td> -->
      <!-- <td>{{ round.stats.shots_hit}}</td> -->
      <td>{{ round.stats.accuracy }}</td>
      <!-- <td>{{ round.stats.damage}}</td> -->
      <td>{{ round.stats.headshots }}</td>
      <td>{{ round.stats.score }}</td>
      <!-- <td>{{ round.stats.score_per_minute}}</td> -->
      <td v-if="round.map.mode === Gamemode.Payload">
        {{ round.stats.payload_push_time }}
      </td>
      <td v-else> N/A </td>
      <td v-if="round.map.mode === Gamemode.Domination">
        {{ round.stats.domination_captures }}
      </td>
      <td v-else> N/A </td>
      <td v-if="round.map.mode === Gamemode.Domination">
        {{ round.stats.domination_counters }}
      </td>
      <td v-else> N/A </td>
      <td v-if="round.map.mode === Gamemode.ControlPoint">
        {{ round.stats.control_point_captures }}
      </td>
      <td v-else> N/A </td>
      <td v-if="round.map.mode === Gamemode.Domination || round.map.mode === Gamemode.ControlPoint">
        {{ round.stats.terminal_interactions}}
      </td>
      <td v-else> N/A </td>
      <td v-if="round.map.mode === Gamemode.Domination || round.map.mode === Gamemode.ControlPoint">
        {{ round.stats.terminal_interactions_per_minute}}
      </td>
      <td v-else> N/A </td>
  </tr>
</template>

<script setup lang="ts">
import { Gamemode } from '@/obj/common.ts';
import type { PlayerRound } from '@/obj/round';
const props = defineProps<{
  round: PlayerRound,
  show_null_values?: Boolean
}>();

</script>