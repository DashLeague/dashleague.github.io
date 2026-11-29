<template>
    <div class="stat-rank match">
        <div class="stat-card">
            <h2>played_for</h2>
            <p>team</p>
        </div>
        <div class="stat-card">
            <h2>kills</h2>
            <p>number</p>
        </div>
        <div class="stat-card">
            <h2>kills_per_minute</h2>
            <p>number</p>
        </div>
        <div class="stat-card">
            <h2>deaths</h2>
            <p>number</p>
        </div>
        <div class="stat-card">
            <h2>deaths_per_minute</h2>
            <p>number</p>
        </div>
        <div class="stat-card">
            <h2>kd</h2>
            <p>number</p>
        </div>
        <div class="stat-card">
            <h2>playtime</h2>
            <p>number</p>
        </div>
        <div class="stat-card">
            <h2>shots</h2>
            <p>number</p>
        </div>
        <div class="stat-card">
            <h2>shots_hit</h2>
            <p>number</p>
        </div>
        <div class="stat-card">
            <h2>accuracy</h2>
            <p>number</p>
        </div>
        <div class="stat-card">
            <h2>damage</h2>
            <p>number</p>
        </div>
        <div class="stat-card">
            <h2>headshots</h2>
            <p>number</p>
        </div>
        <div class="stat-card">
            <h2>score</h2>
            <p>number</p>
        </div>
        <div class="stat-card">
            <h2>score_per_minute</h2>
            <p>number</p>
        </div>
        <div class="stat-card">
            <h2>payload_push_time</h2>
            <p>number</p>
        </div>
        <div class="stat-card">
            <h2>domination_captures</h2>
            <p>number</p>
        </div>
        <div class="stat-card">
            <h2>domination_counters</h2>
            <p>number</p>
        </div>
        <div class="stat-card">
            <h2>control_point_captures</h2>
            <p>number</p>
        </div>
        <div class="stat-card">
            <h2>terminal_interactions</h2>
            <p>number</p>
        </div>
        <div class="stat-card">
            <h2>terminal_interactions_per_minute</h2>
            <p>number</p>
        </div>
    </div>
</template>

<script setup lang="ts">
import type { RoundStats } from '@/obj/stats.ts';
import { Gamemode } from '@/obj/common.ts';
import { ref } from 'vue';
import type { PlayerRound } from '@/obj/round';
const props = defineProps<{
  round: PlayerRound,
  gamemode: Gamemode
}>();

const open = ref<Boolean>(false);

</script>