import request from '@/axios'
import { TASK_PREFIX } from '../../common/index'
import type { GroupType } from './types'

export const getGroup = (params: any) => {
  return request.get({ url: TASK_PREFIX + '/group/get', params })
}

export const getGroupPage = (data: any) => {
  return request.post({ url: TASK_PREFIX + '/group/page', data })
}

export const saveGroup = (data: Partial<GroupType>): Promise<IResponse> => {
  return request.post({ url: TASK_PREFIX + '/group/create', data })
}

export const delGroup = (id: string | undefined): Promise<IResponse<GroupType>> => {
  return request.get({ url: TASK_PREFIX + '/group/delete', params: { id } })
}

export const batchDeleteGroup = (ids: string[]): Promise<IResponse<GroupType>> => {
  return request.post({ url: TASK_PREFIX + '/group/batch/delete', data: ids })
}

export const updateGroup = (data: Partial<GroupType>): Promise<IResponse> => {
  return request.post({ url: TASK_PREFIX + '/group/update', data })
}
