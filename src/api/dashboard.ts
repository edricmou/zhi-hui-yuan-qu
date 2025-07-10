import { get } from '../utils/http/request.ts'

export const getEnergyData = () => {
  return get('/energyData')
}
