import request from '@/axios'
import { LOG_PREFIX } from '../../common/index'
import type { LoginLogType } from './types'

export const getLoginLogApi = (params: any) => {
  return request.get({ url: LOG_PREFIX + '/loginlog/get', params })
}

export const getLoginLogPageApi = (params: any) => {
  return request.get({ url: LOG_PREFIX + '/loginlog/page', params })
}

export const saveLoginLog = (data: Partial<LoginLogType>): Promise<IResponse> => {
  return request.post({ url: LOG_PREFIX + '/loginlog/create', data })
}

export const delLoginLog = (id: string | undefined): Promise<IResponse<LoginLogType>> => {
  return request.delete({ url: LOG_PREFIX + '/loginlog/delete', params: { id } })
}

export const batchDeleteLoginLog = (ids: string[]): Promise<IResponse<LoginLogType>> => {
  return request.post({ url: LOG_PREFIX + '/loginlog/batch/delete', data: ids })
}

export const updateLoginLog = (data: Partial<LoginLogType>): Promise<IResponse> => {
  return request.put({ url: LOG_PREFIX + '/loginlog/update', data })
}
