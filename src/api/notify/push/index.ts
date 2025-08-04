import request from '@/axios'
import { NOTIFY_PREFIX } from '../../common/index'
import type { PushType } from './types'

export const getPushApi = (params: any) => {
  return request.get({ url: NOTIFY_PREFIX + '/push/get', params })
}

export const getPushPageApi = (params: any) => {
  return request.get({ url: NOTIFY_PREFIX + '/push/page', params })
}

export const savePush = (data: Partial<PushType>): Promise<IResponse> => {
  return request.post({ url: NOTIFY_PREFIX + '/push/create', data })
}

export const delPush = (id: string | undefined): Promise<IResponse<PushType>> => {
  return request.delete({ url: NOTIFY_PREFIX + '/push/delete', params: { id } })
}

export const batchDeletePush = (ids: string[]): Promise<IResponse<PushType>> => {
  return request.post({ url: NOTIFY_PREFIX + '/push/batch/delete', data: ids })
}

export const updatePush = (data: Partial<PushType>): Promise<IResponse> => {
  return request.put({ url: NOTIFY_PREFIX + '/push/update', data })
}
