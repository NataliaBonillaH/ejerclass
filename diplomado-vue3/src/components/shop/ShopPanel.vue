<template>
  <div class="shop-panel">
    <div class="shop-header">
      <h2>Tienda Pokémon</h2>
      <div class="balance">
        <BalanceDisplay :key="balanceKey" />
      </div>
    </div>

    <div class="products-grid">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
        @buy="handleBuy"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ProductCard from './ProductCard.vue'
import BalanceDisplay from './BalanceDisplay.vue'
import { useTeamStore } from '@/modules/pokemon-center/store/teamStore'
import { storeToRefs } from 'pinia'

interface Product {
  id: string
  name: string
  price: number
  image?: string
}

// Dummy products
const products = ref<Product[]>([
  { id: 'pokeball', name: 'Pokéball', price: 200, image: '/assets/pokeball.svg' },
  { id: 'greatball', name: 'Superball', price: 600, image: '/assets/greatball.svg' },
  { id: 'potion', name: 'Poción', price: 300, image: '/assets/potion.svg' },
])

// Use Pinia teamStore when available
const teamStore = useTeamStore()
const { money, pokeballs } = storeToRefs(teamStore)

const balanceKey = ref(0)

function handleBuy(product: Product) {
  if (!teamStore.spendMoney(product.price)) {
    alert('Saldo insuficiente')
    return
  }

  if (product.id === 'pokeball' || product.id === 'greatball') {
    teamStore.addPokeballs(1)
  }

  // force re-render if needed
  balanceKey.value++

  alert(`Comprado: ${product.name}`)
}
</script>

<style scoped>
.shop-panel {
  background: #f7fafc;
  padding: 1rem;
  border-radius: 10px;
  max-width: 900px;
  margin: 0 auto;
}
.shop-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}
.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 1rem;
}
</style>
