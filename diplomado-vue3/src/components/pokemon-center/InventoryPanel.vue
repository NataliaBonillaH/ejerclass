<template>
  <div class="inventory-panel">
    <div class="inv-items">
      <div class="inv-item">
        <div class="label">Pokéballs</div>
        <div class="value">{{ pokeballs }}</div>
      </div>
      <div class="inv-item">
        <div class="label">Dinero</div>
        <div class="value">$ {{ money }}</div>
      </div>
    </div>

    <div class="captured">
      <h4>Pokémon atrapados</h4>
      <ul>
        <li v-for="p in pokemons" :key="p.id" class="captured-item">
          <img :src="p.sprite" :alt="p.name" class="mini-sprite" />
          <div class="cap-meta">
            <div class="cap-name">{{ p.name }} <small class="level">Lv. {{ p.level ?? 1 }}</small></div>
            <div class="cap-desc muted">{{ p.description ?? 'Sin descripción' }}</div>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useTeamStore } from '@/stores/teamStore'

const team = useTeamStore()
const { pokeballs, money, pokemons } = storeToRefs(team)
</script>

<style scoped>
.inventory-panel { display:flex; gap:1.25rem; align-items:flex-start; flex-wrap:wrap }
.inv-items { display:flex; gap:0.75rem }
.inv-item { background:#f8fafc; padding:0.5rem 0.75rem; border-radius:8px; border:1px solid rgba(2,6,23,0.04) }
.label { font-size:0.75rem; color:#6b7280 }
.value { font-weight:700 }
.captured { min-width:260px }
.captured h4 { margin:0 0 0.5rem 0 }
.captured ul { list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:0.5rem }
.captured-item { display:flex; gap:0.5rem; align-items:center; background:#fff; padding:0.4rem; border-radius:8px; border:1px solid rgba(2,6,23,0.04) }
.mini-sprite { width:40px; height:40px; }
.cap-meta { display:flex; flex-direction:column }
.cap-name { font-weight:700 }
.cap-desc { font-size:0.85rem; color:#6b7280 }
</style>
