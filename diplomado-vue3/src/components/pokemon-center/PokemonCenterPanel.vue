<template>
  <section class="pc-panel">
    <header class="pc-header">
      <h2>Centro Pokémon</h2>
      <div class="pc-inventory">
        <InventoryPanel />
      </div>
    </header>

    <main class="pc-main">
      <button class="btn-heal" @click="heal">Curar equipo</button>

      <TeamList :pokemons="pokemons" />
    </main>
  </section>
</template>

<script setup lang="ts">
import { useTeamStore } from '@/stores/teamStore'
import { storeToRefs } from 'pinia'
import InventoryPanel from './InventoryPanel.vue'
import TeamList from './TeamList.vue'

const team = useTeamStore()
const { pokemons } = storeToRefs(team)

function heal() {
  team.healTeam()
  alert('Equipo curado al 100%')
}
</script>

<style scoped>
.pc-panel { background: #fff; border-radius: 12px; padding: 1rem; box-shadow: 0 8px 20px rgba(2,6,23,0.06); }
.pc-header { display:flex; justify-content:space-between; align-items:center; margin-bottom: 1rem; }
.pc-main { display:flex; flex-direction:column; gap:1rem }
.btn-heal { background: linear-gradient(180deg,#34d399,#10b981); color:#042b2b; border:none; padding:0.6rem 0.9rem; border-radius:8px; font-weight:700; cursor:pointer }
.btn-heal:hover { transform: translateY(-1px) }
</style>
