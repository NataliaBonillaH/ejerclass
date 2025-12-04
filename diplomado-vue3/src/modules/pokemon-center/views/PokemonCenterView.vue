<template>
  <div class="pokemon-center-container">
    <h1 class="pokemon-center-title">Centro Pokémon</h1>
    <div class="pokemon-center-content">
      <ShopPanel />
    </div>
  </div>
</template>

<script setup lang="ts">
import ShopPanel from '@/components/shop/ShopPanel.vue'
</script>

<style scoped>
.pokemon-center-container { display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; padding: 2rem; }
.pokemon-center-title { font-size: 2rem; margin-bottom: 1rem; }
.pokemon-center-content { width: 100%; max-width: 1000px; }
</style>
