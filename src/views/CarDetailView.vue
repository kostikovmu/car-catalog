<template>
  <div class="min-h-screen py-8 px-4">
    <div class="max-w-5xl mx-auto">
      <button 
        @click="router.back()" 
        class="mb-6 flex items-center text-white hover:text-purple-200 transition-colors"
      >
        <svg class="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
        </svg>
        Вернуться к списку
      </button>

      <div v-if="loading" class="bg-white rounded-2xl shadow-2xl p-8">
        <LoadingSpinner />
      </div>

      <div v-else-if="error" class="bg-white rounded-2xl shadow-2xl p-8">
        <ErrorMessage 
          title="Ошибка загрузки" 
          :message="error" 
        />
      </div>

      <div v-else-if="car" class="bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div class="relative h-96 bg-gradient-to-br from-gray-200 to-gray-300">
          <img 
            v-if="imageUrl" 
            :src="imageUrl" 
            :alt="`${car.make} ${car.model}`"
            class="w-full h-full object-cover"
            @error="onImageError"
          />
          <div v-else class="w-full h-full flex items-center justify-center">
            <svg class="w-32 h-32 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"></path>
            </svg>
          </div>
          <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-8">
            <h1 class="text-5xl font-bold text-white mb-2">{{ car.make }} {{ car.model }}</h1>
            <p class="text-2xl text-purple-200">{{ car.year }}</p>
          </div>
        </div>

        <div class="p-8">
          <h2 class="text-3xl font-bold text-gray-800 mb-6">Основная информация</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div class="bg-purple-50 p-4 rounded-lg">
              <p class="text-sm text-gray-600 mb-1">Марка</p>
              <p class="text-xl font-semibold text-gray-800">{{ car.make }}</p>
            </div>
            <div class="bg-purple-50 p-4 rounded-lg">
              <p class="text-sm text-gray-600 mb-1">Модель</p>
              <p class="text-xl font-semibold text-gray-800">{{ car.model }}</p>
            </div>
            <div class="bg-purple-50 p-4 rounded-lg">
              <p class="text-sm text-gray-600 mb-1">Год выпуска</p>
              <p class="text-xl font-semibold text-gray-800">{{ car.year }}</p>
            </div>
            <div class="bg-purple-50 p-4 rounded-lg">
              <p class="text-sm text-gray-600 mb-1">ID</p>
              <p class="text-xl font-semibold text-gray-800">#{{ car.id }}</p>
            </div>
          </div>

          <div v-if="extendedInfoLoading" class="mt-8">
            <h2 class="text-3xl font-bold text-gray-800 mb-6">Технические характеристики</h2>
            <LoadingSpinner />
          </div>

          <div v-else-if="extendedInfoError" class="mt-8">
            <h2 class="text-3xl font-bold text-gray-800 mb-6">Технические характеристики</h2>
            <ErrorMessage 
              title="Не удалось загрузить данные" 
              :message="extendedInfoError" 
            />
          </div>

          <div v-else-if="extendedInfo" class="mt-8">
            <h2 class="text-3xl font-bold text-gray-800 mb-6">Технические характеристики</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div v-if="extendedInfo.model_body" class="bg-gray-50 p-4 rounded-lg">
                <p class="text-sm text-gray-600 mb-1">Тип кузова</p>
                <p class="text-lg font-semibold text-gray-800">{{ extendedInfo.model_body }}</p>
              </div>
              <div v-if="extendedInfo.model_engine_type" class="bg-gray-50 p-4 rounded-lg">
                <p class="text-sm text-gray-600 mb-1">Тип двигателя</p>
                <p class="text-lg font-semibold text-gray-800">{{ extendedInfo.model_engine_type }}</p>
              </div>
              <div v-if="extendedInfo.model_engine_cc" class="bg-gray-50 p-4 rounded-lg">
                <p class="text-sm text-gray-600 mb-1">Объем двигателя</p>
                <p class="text-lg font-semibold text-gray-800">{{ extendedInfo.model_engine_cc }} cc</p>
              </div>
              <div v-if="extendedInfo.model_engine_fuel" class="bg-gray-50 p-4 rounded-lg">
                <p class="text-sm text-gray-600 mb-1">Тип топлива</p>
                <p class="text-lg font-semibold text-gray-800">{{ extendedInfo.model_engine_fuel }}</p>
              </div>
              <div v-if="extendedInfo.model_transmission_type" class="bg-gray-50 p-4 rounded-lg">
                <p class="text-sm text-gray-600 mb-1">Трансмиссия</p>
                <p class="text-lg font-semibold text-gray-800">{{ extendedInfo.model_transmission_type }}</p>
              </div>
              <div v-if="extendedInfo.model_drive" class="bg-gray-50 p-4 rounded-lg">
                <p class="text-sm text-gray-600 mb-1">Привод</p>
                <p class="text-lg font-semibold text-gray-800">{{ extendedInfo.model_drive }}</p>
              </div>
              <div v-if="extendedInfo.model_doors" class="bg-gray-50 p-4 rounded-lg">
                <p class="text-sm text-gray-600 mb-1">Количество дверей</p>
                <p class="text-lg font-semibold text-gray-800">{{ extendedInfo.model_doors }}</p>
              </div>
              <div v-if="extendedInfo.model_seats" class="bg-gray-50 p-4 rounded-lg">
                <p class="text-sm text-gray-600 mb-1">Количество мест</p>
                <p class="text-lg font-semibold text-gray-800">{{ extendedInfo.model_seats }}</p>
              </div>
              <div v-if="extendedInfo.model_weight_kg" class="bg-gray-50 p-4 rounded-lg">
                <p class="text-sm text-gray-600 mb-1">Вес</p>
                <p class="text-lg font-semibold text-gray-800">{{ extendedInfo.model_weight_kg }} кг</p>
              </div>
              <div v-if="extendedInfo.model_top_speed_kph" class="bg-gray-50 p-4 rounded-lg">
                <p class="text-sm text-gray-600 mb-1">Макс. скорость</p>
                <p class="text-lg font-semibold text-gray-800">{{ extendedInfo.model_top_speed_kph }} км/ч</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="bg-white rounded-2xl shadow-2xl p-8">
        <ErrorMessage 
          title="Автомобиль не найден" 
          message="Автомобиль с таким ID не существует в каталоге" 
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import ErrorMessage from '@/components/common/ErrorMessage.vue'
import type { Car, ExtendedCarInfo } from '@/types/car'
import { carService } from '@/services/carService'

const route = useRoute()
const router = useRouter()

const car = ref<Car | null>(null)
const imageUrl = ref<string>('')
const extendedInfo = ref<ExtendedCarInfo | null>(null)
const loading = ref(true)
const extendedInfoLoading = ref(false)
const error = ref<string | null>(null)
const extendedInfoError = ref<string | null>(null)

const onImageError = () => {
  imageUrl.value = ''
}

onMounted(async () => {
  try {
    const carId = parseInt(route.params.id as string)
    
    if (isNaN(carId)) {
      error.value = 'Неверный ID автомобиля'
      loading.value = false
      return
    }

    car.value = carService.getCarById(carId) || null
    
    if (!car.value) {
      error.value = 'Автомобиль не найден'
      loading.value = false
      return
    }

    loading.value = false

    try {
      imageUrl.value = await carService.getCarImage(car.value.make, car.value.model)
    } catch (err) {
      console.error('Failed to load image:', err)
    }

    extendedInfoLoading.value = true
    try {
      extendedInfo.value = await carService.getExtendedCarInfo(car.value)
      extendedInfoLoading.value = false
    } catch (err) {
      console.error('Failed to load extended info:', err)
      extendedInfoError.value = 'Не удалось загрузить технические характеристики из внешнего API. Возможно, данные для этой модели недоступны.'
      extendedInfoLoading.value = false
    }
  } catch (err) {
    console.error('Error loading car details:', err)
    error.value = 'Произошла ошибка при загрузке данных'
    loading.value = false
  }
})
</script>
