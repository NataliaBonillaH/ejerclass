import type { RouteRecordRaw } from 'vue-router'

const pokemonCenterRoute: RouteRecordRaw = {
  path: '/pokemon-center',
  name: 'pokemon-center',
  component: () => import('@/modules/pokemon-center/views/PokemonCenterView.vue'),
}

export default pokemonCenterRoute
