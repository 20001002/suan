import request from '@/axios'
import { LOG_PREFIX } from '../../common/index'
import type { OperationLogType } from './types'

export const getOperationLogApi = (params: any) => {
  return request.get({ url: LOG_PREFIX + '/operationlog/get', params })
}

export const getOperationLogPageApi = (params: any) => {
  return request.get({ url: LOG_PREFIX + '/operationlog/page', params })
}

export const saveOperationLog = (data: Partial<OperationLogType>): Promise<IResponse> => {
  return request.post({ url: LOG_PREFIX + '/operationlog/create', data })
}

export const delOperationLog = (id: string | undefined): Promise<IResponse<OperationLogType>> => {
  return request.delete({ url: LOG_PREFIX + '/operationlog/delete', params: { id } })
}

export const batchDeleteOperationLog = (ids: string[]): Promise<IResponse<OperationLogType>> => {
  return request.post({ url: LOG_PREFIX + '/operationlog/batch/delete', data: ids })
}

export const updateOperationLog = (data: Partial<OperationLogType>): Promise<IResponse> => {
  return request.put({ url: LOG_PREFIX + '/operationlog/update', data })
}
