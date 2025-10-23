<template>
  <div class="min-h-screen py-8 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-12">
        <h1 class="text-5xl font-bold text-white mb-4">Каталог Автомобилей</h1>
        <p class="text-xl text-purple-100">Выберите автомобиль для просмотра подробной информации</p>
      </div>

      <div class="mb-8 max-w-2xl mx-auto">
        <div class="relative">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Поиск по марке, модели или году..."
            class="w-full px-6 py-4 text-lg rounded-full shadow-lg focus:outline-none focus:ring-4 focus:ring-purple-300 transition-all"
          />
          <svg 
            class="absolute right-6 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400"
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </div>
        <p class="text-white mt-2 text-sm">Найдено: {{ filteredCars.length }} автомобилей</p>
      </div>

      <div v-if="filteredCars.length === 0" class="text-center py-12">
        <p class="text-white text-xl">Автомобили не найдены</p>
      </div>

      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <CarCard 
          v-for="car in filteredCars" 
          :key="car.id" 
          :car="car"
          @click="goToCarDetail(car.id)"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import CarCard from '@/components/CarCard.vue'
import { carService } from '@/services/carService'

const router = useRouter()
const searchQuery = ref('')
const cars = carService.getAllCars()

const filteredCars = computed(() => {
  return carService.searchCars(searchQuery.value)
})

const goToCarDetail = (id: number) => {
  router.push({ name: 'car-detail', params: { id: id.toString() } })
}
</script>
