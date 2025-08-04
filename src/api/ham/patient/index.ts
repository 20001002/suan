import request from '@/axios'
import { HAM_PREFIX } from '../../common/index'
import type { PatientType } from './types'

export const getPatientApi = (params: any) => {
  return request.get({ url: '/patient/get', params })
}

export const getPatientPageApi = (data: any) => {
  return request.post({ url: HAM_PREFIX + '/patient/page', data })
}

export const savePatient = (data: Partial<PatientType>): Promise<IResponse> => {
  return request.post({ url: HAM_PREFIX + '/patient/create', data })
}

export const delPatient = (id: string | undefined): Promise<IResponse<PatientType>> => {
  return request.delete({ url: HAM_PREFIX + '/patient/delete', params: { id } })
}

export const batchDeletePatient = (ids: string[]): Promise<IResponse<PatientType>> => {
  return request.post({ url: HAM_PREFIX + '/patient/batch/delete', data: ids })
}

export const updatePatient = (data: Partial<PatientType>): Promise<IResponse> => {
  return request.post({ url: HAM_PREFIX + '/patient/update', data })
}
