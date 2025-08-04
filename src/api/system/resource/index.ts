import request from '@/axios'
import { SYSTEM_PREFIX } from '../../common/index'
import type { ResourceType } from './types'

export const getResourceApi = (params: any) => {
  return request.get({ url: SYSTEM_PREFIX + '/resource/get', params })
}

export const getResourcePageApi = (params: any) => {
  return request.get({ url: SYSTEM_PREFIX + '/resource/page', params })
}

export const saveResource = (data: Partial<ResourceType>): Promise<IResponse> => {
  return request.post({ url: SYSTEM_PREFIX + '/resource/create', data })
}

export const delResource = (id: string | undefined): Promise<IResponse<ResourceType>> => {
  return request.delete({ url: SYSTEM_PREFIX + '/resource/delete', params: { id } })
}

export const batchDeleteResource = (ids: string[]): Promise<IResponse<ResourceType>> => {
  return request.post({ url: SYSTEM_PREFIX + '/resource/batch/delete', data: ids })
}

export const updateResource = (data: Partial<ResourceType>): Promise<IResponse> => {
  return request.put({ url: SYSTEM_PREFIX + '/resource/update', data })
}
