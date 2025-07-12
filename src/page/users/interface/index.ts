export interface DataType {
  id: number
  name: string
  status: number
  tel: string
  business: string
  email: string
  creditCode: string
  industryNum: string
  organizationCode: string
  legalPerson: string
}

export interface QueryForm {
  companyName?: string
  contact?: string
  phone?: string
}
