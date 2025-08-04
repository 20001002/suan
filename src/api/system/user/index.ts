import request from '@/axios'
import { SYSTEM_PREFIX } from '../../common/index'
import type { UserType } from './types'

export const getUserApi = (params: any) => {
  return request.get({ url: SYSTEM_PREFIX + '/user/get', params })
}

export const getUserPageApi = (data: any) => {
  return request.post({ url: SYSTEM_PREFIX + '/user/page', data })
}

export const saveUser = (data: Partial<UserType>): Promise<IResponse> => {
  return request.post({ url: SYSTEM_PREFIX + '/user/create', data })
}

export const delUser = (id: string | undefined): Promise<IResponse<UserType>> => {
  return request.get({ url: SYSTEM_PREFIX + '/user/delete', params: { id } })
}

export const batchDeleteUser = (ids: string[]): Promise<IResponse<UserType>> => {
  return request.post({ url: SYSTEM_PREFIX + '/user/batch/delete', data: ids })
}

export const updateUser = (data: Partial<UserType>): Promise<IResponse> => {
  return request.post({ url: SYSTEM_PREFIX + '/user/update', data })
}
