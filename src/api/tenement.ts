import { get } from '../utils/http/request.ts'
import type { QueryForm } from '../page/estate/tenement.tsx'

export const getTenementList = (body: QueryForm) => {
  return get('/tenement/list', body)
}
