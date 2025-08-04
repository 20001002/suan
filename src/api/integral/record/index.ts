import request from '@/axios'
import { INTEGRAL_PREFIX } from '../../common/index'
import type { RecordType } from './types'

export const getRecordApi = (params: any) => {
  return request.get({ url: INTEGRAL_PREFIX + '/record/get', params })
}

export const getRecordPage = (data: any) => {
  return request.post({ url: INTEGRAL_PREFIX + '/record/page', data })
}

export const saveRecord = (data: Partial<RecordType>): Promise<IResponse> => {
  return request.post({ url: INTEGRAL_PREFIX + '/record/create', data })
}

export const delRecord = (id: string | undefined): Promise<IResponse<RecordType>> => {
  return request.get({ url: INTEGRAL_PREFIX + '/record/delete', params: { id } })
}

export const batchDeleteRecord = (ids: string[]): Promise<IResponse<RecordType>> => {
  return request.post({ url: INTEGRAL_PREFIX + '/record/batch/delete', data: ids })
}

export const updateRecord = (data: Partial<RecordType>): Promise<IResponse> => {
  return request.post({ url: INTEGRAL_PREFIX + '/record/update', data })
}
