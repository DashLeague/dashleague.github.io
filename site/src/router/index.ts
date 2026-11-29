import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from "../views/HomeView.vue"
import MatchView from "../views/MatchesView.vue"
import MatchPageView from "../views/MatchPageView.vue"
import PlayerPageView from "../views/PlayerPageView.vue"
import TeamPageView from "../views/TeamPageView.vue"
import ChampView from "../views/HallOfChampions.vue"
import Error404View from "../views/Error404View.vue"
import PlayersView from '@/views/PlayersView.vue'
import TeamsView from '@/views/TeamsView.vue'
import DataViewer from '@/views/DataViewer.vue'

const routes = [
  {
    path: "/",
    name: "home",
    component: HomeView
  },
  {
    path: "/matches",
    name: "matches",
    component: MatchView
  },
  {
    path: "/matches/season_:seasonID",
    name: "season_matches",
    component: MatchView,
    props: true
  },
  {
    path: "/match/:matchID",
    name: "match page",
    component: MatchPageView,
    props: true
  },
  {
    path: "/teams",
    name: "teams",
    component: TeamsView,
    props: true
  },
  {
    path: "/teams/season_:seasonID",
    name: "season_teams",
    component: TeamsView,
    props: true
  },
  {
    path: "/team/:teamID",
    name: "team page",
    component: TeamPageView,
    props: true
  },
  {
    path: "/team/:teamID/season_:seasonID",
    name: "team page season",
    component: TeamPageView,
    props: true
  },
  {
    path: "/players",
    name: "players",
    component: PlayersView,
    props: true
  },
  {
    path: "/players/season_:seasonID",
    name: "season_players",
    component: PlayersView,
    props: true
  },
  {
    path: "/player/:playerID",
    name: "player page",
    component: PlayerPageView,
    props: true
  },
  {
    path: "/player/:playerID/season_:seasonID",
    name: "player page season",
    component: PlayerPageView,
    props: true
  },
  {
    path: "/hall-of-champions",
    name: "hall of champions",
    component: ChampView
  },
  {
    path: "/data-viewer",
    name: "data viewer",
    component: DataViewer
  },
  {
    path: '/:pathMatch(.*)*',
    name: "error 404",
    component: Error404View
  }
]

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: routes,
})

export default router
