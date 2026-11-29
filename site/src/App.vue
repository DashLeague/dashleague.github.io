<script setup lang="ts">
import ScrollToTop from './components/ScrollToTop.vue';


</script>

<template>
  <nav>
    <router-link to="/">Home</router-link>
    
    <router-link to="/matches">Matches</router-link>
    
    <router-link to="/teams">Teams</router-link>

    <router-link to="/players">Players</router-link>
    
    <router-link to="/hall-of-champions">Hall Of Champions</router-link>

    <router-link to="/data-viewer">View your data</router-link>
  </nav>
  <main class="content">
    <router-view/>
  </main>
  <footer>
    © Dash League and its partners | Code licensed under BSD-3-Clause
  </footer>
  <scroll-to-top/>
</template>