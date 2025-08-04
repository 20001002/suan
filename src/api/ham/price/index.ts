import request from '@/axios'
import { HAM_PREFIX } from '../../common/index'
import type { PriceType } from './types'

export const getPriceApi = (params: any) => {
  return request.get({ url: '/price/get', params })
}

export const getPricePageApi = (data: any) => {
  return request.post({ url: HAM_PREFIX + '/price/page', data })
}

export const savePrice = (data: Partial<PriceType>): Promise<IResponse> => {
  return request.post({ url: HAM_PREFIX + '/price/create', data })
}

export const delPrice = (id: string | undefined): Promise<IResponse<PriceType>> => {
  return request.delete({ url: HAM_PREFIX + '/price/delete', params: { id } })
}

export const batchDeletePrice = (ids: string[]): Promise<IResponse<PriceType>> => {
  return request.post({ url: HAM_PREFIX + '/price/batch/delete', data: ids })
}

export const updatePrice = (data: Partial<PriceType>): Promise<IResponse> => {
  return request.post({ url: HAM_PREFIX + '/price/update', data })
}
