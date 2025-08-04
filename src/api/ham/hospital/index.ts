import request from '@/axios'
import { HAM_PREFIX } from '../../common/index'
import type { HospitalType } from './types'

export const getHospitalApi = (params: any) => {
  return request.get({ url: '/hospital/get', params })
}

export const getHospitalPageApi = (data: any) => {
  return request.post({ url: HAM_PREFIX + '/hospital/page', data })
}

export const saveHospital = (data: Partial<HospitalType>): Promise<IResponse> => {
  return request.post({ url: HAM_PREFIX + '/hospital/create', data })
}

export const delHospital = (id: string | undefined): Promise<IResponse<HospitalType>> => {
  return request.delete({ url: HAM_PREFIX + '/hospital/delete', params: { id } })
}

export const batchDeleteHospital = (ids: string[]): Promise<IResponse<HospitalType>> => {
  return request.post({ url: HAM_PREFIX + '/hospital/batch/delete', data: ids })
}

export const updateHospital = (data: Partial<HospitalType>): Promise<IResponse> => {
  return request.post({ url: HAM_PREFIX + '/hospital/update', data })
}
