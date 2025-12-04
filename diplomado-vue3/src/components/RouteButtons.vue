<template>
  <div class="route-buttons" style="display:flex; gap:0.6rem; flex-wrap:wrap; justify-content:center">
    <router-link
      v-for="r in visibleRoutes"
      :key="r.path"
      class="btn-primary"
      :to="r.path"
    >
      {{ r.name || r.path }}
    </router-link>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { computed } from 'vue'

const router = useRouter()

const visibleRoutes = computed(() => {
  return router.getRoutes()
    .filter(r => r.path && r.path !== '/:pathMatch(.*)*' && r.path !== '/favicon.ico')
    .map(r => ({ path: r.path, name: r.name }))
})
</script>

<style scoped>
.btn-primary { display:inline-flex; align-items:center; justify-content:center }
</style>
