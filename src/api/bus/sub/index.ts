import request from '@/axios'
import { BUS_PREFIX } from '../../common/index'
import type { SubType } from './types'

export const getSubApi = (params: any) => {
  return request.get({ url: '/sub/get', params })
}

export const getSubPageApi = (params: any) => {
  return request.get({ url: BUS_PREFIX + '/sub/page', params })
}

export const saveSub = (data: Partial<SubType>): Promise<IResponse> => {
  return request.post({ url: BUS_PREFIX + '/sub/create', data })
}

export const delSub = (id: string | undefined): Promise<IResponse<SubType>> => {
  return request.delete({ url: BUS_PREFIX + '/sub/delete', params: { id } })
}

export const batchDeleteSub = (ids: string[]): Promise<IResponse<SubType>> => {
  return request.post({ url: BUS_PREFIX + '/sub/batch/delete', data: ids })
}

export const updateSub = (data: Partial<SubType>): Promise<IResponse> => {
  return request.put({ url: BUS_PREFIX + '/sub/update', data })
}
