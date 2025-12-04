<script setup lang="ts">
import TheWelcome from '../components/TheWelcome.vue'
import RouteButtons from '@/components/RouteButtons.vue'
</script>

<template>
  <main>
    <TheWelcome />

    <div style="margin-top:1rem; text-align:center;">
      <RouteButtons />
    </div>
  </main>
</template>
