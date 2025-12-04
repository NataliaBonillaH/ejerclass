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
.pokemon-center-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.pokemon-center-title {
  font-size: 2.5rem;
  font-weight: bold;
  color: white;
  margin-bottom: 2rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.pokemon-center-content {
  width: 100%;
  max-width: 600px;
  display: flex;
  justify-content: center;
}
</style>
