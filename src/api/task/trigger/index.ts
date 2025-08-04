import request from '@/axios'
import { TASK_PREFIX } from '../../common/index'
import type { TriggerType } from './types'

export const getTrigger = (params: any) => {
  return request.get({ url: '/trigger/get', params })
}

export const getTriggerPage = (data: any) => {
  return request.post({ url: TASK_PREFIX + '/trigger/page', data })
}

export const saveTrigger = (data: Partial<TriggerType>): Promise<IResponse> => {
  return request.post({ url: TASK_PREFIX + '/trigger/create', data })
}

export const delTrigger = (data: any | undefined): Promise<IResponse> => {
  return request.post({ url: TASK_PREFIX + '/trigger/delete', data })
}

export const batchDeleteTrigger = (data: any): Promise<IResponse> => {
  return request.post({ url: TASK_PREFIX + '/trigger/batch/delete', data: ids })
}

export const updateTrigger = (data: Partial<TriggerType>): Promise<IResponse> => {
  return request.put({ url: TASK_PREFIX + '/trigger/update', data })
}
