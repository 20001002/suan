import request from '@/axios'
import { WF_PREFIX } from '../../common/index'
import type { StandardType } from './types'

export const getStandardApi = (params: any) => {
  return request.get({ url: '/standard/get', params })
}

export const getStandardPageApi = (data: any) => {
  return request.post({ url: WF_PREFIX + '/standard/page', data })
}

export const saveStandard = (data: Partial<StandardType>): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/standard/create', data })
}

export const delStandard = (id: string | undefined): Promise<IResponse<StandardType>> => {
  return request.get({ url: WF_PREFIX + '/standard/delete', params: { id } })
}

export const batchDeleteStandard = (ids: string[]): Promise<IResponse<StandardType>> => {
  return request.post({ url: WF_PREFIX + '/standard/batch/delete', data: ids })
}

export const updateStandard = (data: Partial<StandardType>): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/standard/update', data })
}
