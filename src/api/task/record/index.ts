import request from '@/axios'
import { TASK_PREFIX } from '../../common/index'
import type { RecordType } from './types'

export const getRecord = (params: any) => {
  return request.get({ url: '/record/get', params })
}

export const getRecordPage = (params: any) => {
  return request.get({ url: TASK_PREFIX + '/record/page', params })
}

export const saveRecord = (data: Partial<RecordType>): Promise<IResponse> => {
  return request.post({ url: TASK_PREFIX + '/record/create', data })
}

export const delRecord = (id: string | undefined): Promise<IResponse<RecordType>> => {
  return request.delete({ url: TASK_PREFIX + '/record/delete', params: { id } })
}

export const batchDeleteRecord = (ids: string[]): Promise<IResponse<RecordType>> => {
  return request.post({ url: TASK_PREFIX + '/record/batch/delete', data: ids })
}

export const updateRecord = (data: Partial<RecordType>): Promise<IResponse> => {
  return request.put({ url: TASK_PREFIX + '/record/update', data })
}
