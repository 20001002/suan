import request from '@/axios'
import { NOTIFY_PREFIX } from '../../common/index'
import type { EmailType } from './types'

export const getEmailApi = (params: any) => {
  return request.get({ url: NOTIFY_PREFIX + '/email/get', params })
}

export const getEmailPageApi = (params: any) => {
  return request.get({ url: NOTIFY_PREFIX + '/email/page', params })
}

export const saveEmail = (data: Partial<EmailType>): Promise<IResponse> => {
  return request.post({ url: NOTIFY_PREFIX + '/email/create', data })
}

export const delEmail = (id: string | undefined): Promise<IResponse<EmailType>> => {
  return request.delete({ url: '/email/delete', params: { id } })
}

export const batchDeleteEmail = (ids: string[]): Promise<IResponse<EmailType>> => {
  return request.post({ url: NOTIFY_PREFIX + '/email/batch/delete', data: ids })
}

export const updateEmail = (data: Partial<EmailType>): Promise<IResponse> => {
  return request.put({ url: NOTIFY_PREFIX + '/email/update', data })
}
