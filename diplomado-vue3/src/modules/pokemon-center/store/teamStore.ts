import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useTeamStore = defineStore('team', () => {
  const money = ref<number>(1500)
  const pokeballs = ref<number>(0)

  function spendMoney(amount: number) {
    if (money.value >= amount) {
      money.value -= amount
      return true
    }
    return false
  }

  function addPokeballs(count = 1) {
    pokeballs.value += count
  }

  return { money, pokeballs, spendMoney, addPokeballs }
})
