import request from '@/axios'
import { MSG_PREFIX } from '../../common/index'
import type { RecordType } from './types'

export const getRecordApi = (params: any) => {
  return request.get({ url: MSG_PREFIX + '/record/get', params })
}

export const getRecordTypes = () => {
  return request.get({ url: MSG_PREFIX + '/record/type/list' })
}

export const getRecordStatus = () => {
  return request.get({ url: MSG_PREFIX + '/record/status/list' })
}

export const getRecordPage = (data: any) => {
  return request.post({ url: MSG_PREFIX + '/record/page', data })
}

export const saveRecord = (data: Partial<RecordType>): Promise<IResponse> => {
  return request.post({ url: MSG_PREFIX + '/record/create', data })
}

export const delRecord = (id: string | undefined): Promise<IResponse<RecordType>> => {
  return request.get({ url: MSG_PREFIX + '/record/delete', params: { id } })
}

export const batchDeleteRecord = (ids: string[]): Promise<IResponse<RecordType>> => {
  return request.post({ url: MSG_PREFIX + '/record/batch/delete', data: ids })
}

export const updateRecord = (data: Partial<RecordType>): Promise<IResponse> => {
  return request.post({ url: MSG_PREFIX + '/record/update', data })
}
