export interface Car {
  id: number
  make: string
  model: string
  year: number
}

export interface CarDetails extends Car {
  extendedInfo?: ExtendedCarInfo
  imageUrl?: string
}

export interface ExtendedCarInfo {
  model_name?: string
  model_make_id?: string
  model_trim?: string
  model_body?: string
  model_engine_position?: string
  model_engine_cc?: string
  model_engine_type?: string
  model_engine_fuel?: string
  model_top_speed_kph?: string
  model_drive?: string
  model_transmission_type?: string
  model_seats?: string
  model_doors?: string
  model_weight_kg?: string
}

export interface ApiResponse {
  Trims?: ExtendedCarInfo[]
}
