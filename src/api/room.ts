import { post } from '../utils/http/request.ts'

export const getRoomList = (roomType: string) => {
  return post('/roomList', roomType)
}
