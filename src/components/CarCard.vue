<template>
  <div 
    class="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer"
    @click="$emit('click')"
  >
    <div class="relative h-48 overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300">
      <img 
        v-if="imageUrl" 
        :src="imageUrl" 
        :alt="`${car.make} ${car.model}`"
        class="w-full h-full object-cover"
        @error="onImageError"
      />
      <div v-else class="w-full h-full flex items-center justify-center">
        <svg class="w-20 h-20 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"></path>
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"></path>
        </svg>
      </div>
      <div class="absolute top-3 right-3 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
        {{ car.year }}
      </div>
    </div>
    <div class="p-6">
      <h3 class="text-2xl font-bold text-gray-800 mb-1">{{ car.make }}</h3>
      <p class="text-lg text-gray-600 mb-4">{{ car.model }}</p>
      <div class="flex items-center justify-between">
        <span class="text-sm text-gray-500">Подробнее</span>
        <svg class="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
        </svg>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { Car } from '@/types/car'
import { carService } from '@/services/carService'

const props = defineProps<{
  car: Car
}>()

defineEmits<{
  click: []
}>()

const imageUrl = ref<string>('')

const onImageError = () => {
  imageUrl.value = ''
}

onMounted(async () => {
  try {
    imageUrl.value = await carService.getCarImage(props.car.make, props.car.model)
  } catch (error) {
    console.error('Failed to load image:', error)
  }
})
</script>
