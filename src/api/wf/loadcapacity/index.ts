import request from '@/axios'
import { WF_PREFIX } from '../../common/index'
import type { LoadCapacityType } from './types'

export const getLoadCapacityApi = (params: any) => {
  return request.get({ url: '/loadcapacity/get', params })
}

export const getLoadCapacityPageApi = (data: any) => {
  return request.post({ url: WF_PREFIX + '/loadcapacity/page', data })
}

export const saveLoadCapacity = (data: Partial<LoadCapacityType>): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/loadcapacity/create', data })
}

export const delLoadCapacity = (id: string | undefined): Promise<IResponse<LoadCapacityType>> => {
  return request.get({ url: WF_PREFIX + '/loadcapacity/delete', params: { id } })
}

export const batchDeleteLoadCapacity = (ids: string[]): Promise<IResponse<LoadCapacityType>> => {
  return request.post({ url: WF_PREFIX + '/loadcapacity/batch/delete', data: ids })
}

export const updateLoadCapacity = (data: Partial<LoadCapacityType>): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/loadcapacity/update', data })
}
