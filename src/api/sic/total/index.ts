import request from '@/axios'
import { SIC_PREFIX } from '../../common/index'
import type { TotalType } from './types'

export const getTotalApi = (params: any) => {
  return request.get({ url: SIC_PREFIX + '/total/get', params })
}

export const getTotalPage = (data: any) => {
  return request.post({ url: SIC_PREFIX + '/total/page', data })
}

export const saveTotal = (data: Partial<TotalType>): Promise<IResponse> => {
  return request.post({ url: SIC_PREFIX + '/total/create', data })
}

export const delTotal = (id: string | undefined): Promise<IResponse<TotalType>> => {
  return request.get({ url: SIC_PREFIX + '/total/delete', params: { id } })
}

export const batchDeleteTotal = (ids: string[]): Promise<IResponse<TotalType>> => {
  return request.post({ url: SIC_PREFIX + '/total/batch/delete', data: ids })
}

export const updateTotal = (data: Partial<TotalType>): Promise<IResponse> => {
  return request.post({ url: SIC_PREFIX + '/total/update', data })
}
