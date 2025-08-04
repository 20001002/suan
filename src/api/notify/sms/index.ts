import request from '@/axios'
import { NOTIFY_PREFIX } from '../../common/index'
import type { SmsType } from './types'

export const getSmsApi = (params: any) => {
  return request.get({ url: NOTIFY_PREFIX + '/sms/get', params })
}

export const getSmsPageApi = (params: any) => {
  return request.get({ url: NOTIFY_PREFIX + '/sms/page', params })
}

export const saveSms = (data: Partial<SmsType>): Promise<IResponse> => {
  return request.post({ url: NOTIFY_PREFIX + '/sms/create', data })
}

export const delSms = (id: string | undefined): Promise<IResponse<SmsType>> => {
  return request.delete({ url: NOTIFY_PREFIX + '/sms/delete', params: { id } })
}

export const batchDeleteSms = (ids: string[]): Promise<IResponse<SmsType>> => {
  return request.post({ url: NOTIFY_PREFIX + '/sms/batch/delete', data: ids })
}

export const updateSms = (data: Partial<SmsType>): Promise<IResponse> => {
  return request.put({ url: NOTIFY_PREFIX + '/sms/update', data })
}
