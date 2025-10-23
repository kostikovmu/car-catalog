import axios from 'axios'
import type { Car, ExtendedCarInfo, ApiResponse } from '@/types/car'
import carsDataJson from '@/data/cars.json'
import mockDataJson from '@/data/mockData.json'
import fallbackImagesJson from '@/data/fallbackImages.json'

const carsData = carsDataJson as Car[];
const mockData = mockDataJson as Record<string, ExtendedCarInfo>;
const fallbackImages = fallbackImagesJson as Record<string, string> ;


export const carService = {
  getAllCars(): Car[] {
    return carsData
  },

  getCarById(id: number): Car | undefined {
    return carsData.find((car: Car) => car.id === id)
  },

  async getExtendedCarInfo(car: Car): Promise<ExtendedCarInfo | null> {

    try {
      const mockKey = `${car.make}-${car.model}-${car.year}`

      if (mockData[mockKey]) {
        await new Promise(resolve => setTimeout(resolve, 800))
        return mockData[mockKey]
      }

      try {
        const corsProxy = 'https://api.allorigins.win/raw?url='
        const apiUrl = `https://www.carqueryapi.com/api/0.3/?cmd=getTrims&make=${car.make.toLowerCase()}&year=${car.year}&format=json`
        const url = corsProxy + encodeURIComponent(apiUrl)
        console.log('url', url)

        const response = await axios.get<ApiResponse>(
          url,
          {
            headers: {
              'Accept': 'application/json'
            },
            timeout: 5000
          }
        )

        if (response.data && response.data.Trims && Array.isArray(response.data.Trims) && response.data.Trims.length > 0) {
          return response.data.Trims[0] || null
        }
      } catch (apiError) {
        console.log('CarQuery API unavailable, using mock data fallback')
      }

      return {
        model_name: car.model,
        model_make_id: car.make,
        model_trim: 'Standard',
        model_body: 'Sedan',
        model_engine_type: 'Inline 4',
        model_engine_fuel: 'Gasoline',
        model_drive: 'Front Wheel Drive',
        model_transmission_type: 'Automatic',
        model_seats: '5',
        model_doors: '4'
      }
    } catch (error) {
      console.error('Error fetching extended car info:', error)
      throw error
    }
  },

  async getCarImage(make: string, model: string): Promise<string> {
    const query = `${make} ${model} car`
    const accessKey = 'your-unsplash-access-key'

    return fallbackImages[make] || 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800'
  },

  searchCars(query: string): Car[] {
    const lowerQuery = query.toLowerCase().trim()
    if (!lowerQuery) return carsData

    return carsData.filter((car) => {
      return (
        car.make.toLowerCase().includes(lowerQuery) ||
        car.model.toLowerCase().includes(lowerQuery) ||
        car.year.toString().includes(lowerQuery)
      )
    })
  }
}
