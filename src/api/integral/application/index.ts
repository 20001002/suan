import request from '@/axios'
import { INTEGRAL_PREFIX } from '../../common/index'
import type { ApplicationType } from './types'

export const getApplicationApi = (params: any) => {
  return request.get({ url: INTEGRAL_PREFIX + '/application/get', params })
}

export const getApplicationPage = (data: any) => {
  return request.post({ url: INTEGRAL_PREFIX + '/application/page', data })
}

export const saveApplication = (data: Partial<ApplicationType>): Promise<IResponse> => {
  return request.post({ url: INTEGRAL_PREFIX + '/application/create', data })
}

export const delApplication = (id: string | undefined): Promise<IResponse<ApplicationType>> => {
  return request.get({ url: INTEGRAL_PREFIX + '/application/delete', params: { id } })
}

export const batchDeleteApplication = (ids: string[]): Promise<IResponse<ApplicationType>> => {
  return request.post({ url: INTEGRAL_PREFIX + '/application/batch/delete', data: ids })
}

export const updateApplication = (data: Partial<ApplicationType>): Promise<IResponse> => {
  return request.post({ url: INTEGRAL_PREFIX + '/application/update', data })
}
