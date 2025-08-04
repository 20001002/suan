import request from '@/axios'
import { SIC_PREFIX } from '../../common/index'
import type { DayType } from './types'

export const getDayApi = (params: any) => {
  return request.get({ url: SIC_PREFIX + '/day/get', params })
}

export const getSignInType = (params: any) => {
  return request.get({ url: SIC_PREFIX + '/day/type/list', params })
}

export const getDayPage = (data: any) => {
  return request.post({ url: SIC_PREFIX + '/day/page', data })
}

export const saveDay = (data: Partial<DayType>): Promise<IResponse> => {
  return request.post({ url: SIC_PREFIX + '/day/create', data })
}

export const delDay = (id: string | undefined): Promise<IResponse<DayType>> => {
  return request.get({ url: SIC_PREFIX + '/day/delete', params: { id } })
}

export const batchDeleteDay = (ids: string[]): Promise<IResponse<DayType>> => {
  return request.post({ url: SIC_PREFIX + '/day/batch/delete', data: ids })
}

export const updateDay = (data: Partial<DayType>): Promise<IResponse> => {
  return request.post({ url: SIC_PREFIX + '/day/update', data })
}
