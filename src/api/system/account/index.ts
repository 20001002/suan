import request from '@/axios'
import { SYSTEM_PREFIX } from '../../common/index'
import type { AccountType } from './types'

export const getAccountApi = (params: any) => {
  return request.get({ url: SYSTEM_PREFIX + '/account/get', params })
}

export const resetPassword = (params: any) => {
  return request.get({ url: SYSTEM_PREFIX + '/account/reset', params })
}

export const editPassword = (data: Partial<Any>): Promise<IResponse> => {
  return request.post({ url: SYSTEM_PREFIX + '/account/password', data })
}

export const getAccountPage = (data: any) => {
  return request.post({ url: SYSTEM_PREFIX + '/account/page', data })
}

export const saveAccount = (data: Partial<AccountType>): Promise<IResponse> => {
  return request.post({ url: SYSTEM_PREFIX + '/account/create', data })
}

export const delAccount = (id: string | undefined): Promise<IResponse<AccountType>> => {
  return request.get({ url: SYSTEM_PREFIX + '/account/delete', params: { id } })
}

export const batchDeleteAccount = (ids: string[]): Promise<IResponse<AccountType>> => {
  return request.post({ url: SYSTEM_PREFIX + '/account/batch/delete', data: ids })
}

export const updateAccount = (data: Partial<AccountType>): Promise<IResponse> => {
  return request.post({ url: SYSTEM_PREFIX + '/account/update', data })
}
