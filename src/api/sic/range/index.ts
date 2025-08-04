import request from '@/axios'
import { SIC_PREFIX } from '../../common/index'
import type { RangeType } from './types'

export const getRangeApi = (params: any) => {
  return request.get({ url: SIC_PREFIX + '/range/get', params })
}

export const getRangePage = (data: any) => {
  return request.post({ url: SIC_PREFIX + '/range/page', data })
}

export const saveRange = (data: Partial<RangeType>): Promise<IResponse> => {
  return request.post({ url: SIC_PREFIX + '/range/create', data })
}

export const delRange = (id: string | undefined): Promise<IResponse<RangeType>> => {
  return request.get({ url: SIC_PREFIX + '/range/delete', params: { id } })
}

export const batchDeleteRange = (ids: string[]): Promise<IResponse<RangeType>> => {
  return request.post({ url: SIC_PREFIX + '/range/batch/delete', data: ids })
}

export const updateRange = (data: Partial<RangeType>): Promise<IResponse> => {
  return request.post({ url: SIC_PREFIX + '/range/update', data })
}
