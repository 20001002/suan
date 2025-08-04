import request from '@/axios'
import { COUNT_PREFIX } from '../../common/index'
import type { TotalType } from './types'

export const getTotalApi = (params: any) => {
  return request.get({ url: COUNT_PREFIX + '/total/get', params })
}

export const getTotalPage = (data: any) => {
  return request.post({ url: COUNT_PREFIX + '/total/page', data })
}

export const saveTotal = (data: Partial<TotalType>): Promise<IResponse> => {
  return request.post({ url: COUNT_PREFIX + '/total/create', data })
}

export const delTotal = (id: string | undefined): Promise<IResponse<TotalType>> => {
  return request.get({ url: COUNT_PREFIX + '/total/delete', params: { id } })
}

export const batchDeleteTotal = (ids: string[]): Promise<IResponse<TotalType>> => {
  return request.post({ url: COUNT_PREFIX + '/total/batch/delete', data: ids })
}

export const updateTotal = (data: Partial<TotalType>): Promise<IResponse> => {
  return request.post({ url: COUNT_PREFIX + '/total/update', data })
}
