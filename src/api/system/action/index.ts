import request from '@/axios'
import { SYSTEM_PREFIX } from '../../common/index'
import type { ActionType } from './types'

export const getActionApi = (params: any) => {
  return request.get({ url: '/action/get', params })
}

export const getActionPageApi = (data: any) => {
  return request.post({ url: SYSTEM_PREFIX + '/action/page', data })
}

export const saveAction = (data: Partial<ActionType>): Promise<IResponse> => {
  return request.post({ url: SYSTEM_PREFIX + '/action/create', data })
}

export const delAction = (id: string | undefined): Promise<IResponse<ActionType>> => {
  return request.delete({ url: SYSTEM_PREFIX + '/action/delete', params: { id } })
}

export const batchDeleteAction = (ids: string[]): Promise<IResponse<ActionType>> => {
  return request.post({ url: SYSTEM_PREFIX + '/action/batch/delete', data: ids })
}

export const updateAction = (data: Partial<ActionType>): Promise<IResponse> => {
  return request.post({ url: SYSTEM_PREFIX + '/action/update', data })
}
