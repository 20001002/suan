import request from '@/axios'
import { COUNT_PREFIX } from '../../common/index'
import type { RecordType } from './types'

export const getRecordApi = (params: any) => {
  return request.get({ url: COUNT_PREFIX + '/record/get', params })
}

export const getActionList = () => {
  return request.get({ url: COUNT_PREFIX + '/record/action/list' })
}

export const getRecordPage = (data: any) => {
  return request.post({ url: COUNT_PREFIX + '/record/page', data })
}

export const saveRecord = (data: Partial<RecordType>): Promise<IResponse> => {
  return request.post({ url: COUNT_PREFIX + '/record/create', data })
}

export const delRecord = (id: string | undefined): Promise<IResponse<RecordType>> => {
  return request.get({ url: COUNT_PREFIX + '/record/delete', params: { id } })
}

export const batchDeleteRecord = (ids: string[]): Promise<IResponse<RecordType>> => {
  return request.post({ url: COUNT_PREFIX + '/record/batch/delete', data: ids })
}

export const updateRecord = (data: Partial<RecordType>): Promise<IResponse> => {
  return request.post({ url: COUNT_PREFIX + '/record/update', data })
}
