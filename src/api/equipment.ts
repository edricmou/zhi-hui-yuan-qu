import { post } from '../utils/http/request'

interface SearchData {
  name: string
  person: string
  pageNumber: number
  pageSize: number
}

export function getEquipmentList(data: SearchData) {
  return post('/equipmentList', data)
}
