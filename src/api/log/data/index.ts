import request from '@/axios'
import { LOG_PREFIX } from '../../common/index'
import type { DataLogType } from './types'

export const getDataLogApi = (params: any) => {
  return request.get({ url: '/datalog/get', params })
}

export const getDataLogPageApi = (params: any) => {
  return request.get({ url: LOG_PREFIX + '/datalog/page', params })
}

export const saveDataLog = (data: Partial<DataLogType>): Promise<IResponse> => {
  return request.post({ url: LOG_PREFIX + '/datalog/create', data })
}

export const delDataLog = (id: string | undefined): Promise<IResponse<DataLogType>> => {
  return request.delete({ url: LOG_PREFIX + '/datalog/delete', params: { id } })
}

export const batchDeleteDataLog = (ids: string[]): Promise<IResponse<DataLogType>> => {
  return request.post({ url: LOG_PREFIX + '/datalog/batch/delete', data: ids })
}

export const updateDataLog = (data: Partial<DataLogType>): Promise<IResponse> => {
  return request.put({ url: LOG_PREFIX + '/datalog/update', data })
}
