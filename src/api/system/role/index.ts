import request from '@/axios'
import { SYSTEM_PREFIX } from '../../common/index'
import type { RoleType } from './types'

export const getRoleApi = (params: any) => {
  return request.get({ url: '/role/get', params })
}

export const getRolePagetApi = (data: any) => {
  return request.post({ url: SYSTEM_PREFIX + '/role/page', data })
}

export const saveRole = (data: Partial<RoleType>): Promise<IResponse> => {
  return request.post({ url: SYSTEM_PREFIX + '/role/create', data })
}

export const delRole = (id: string | undefined): Promise<IResponse<RoleType>> => {
  return request.get({ url: SYSTEM_PREFIX + '/role/delete', params: { id } })
}

export const batchDeleteRole = (ids: string[]): Promise<IResponse<RoleType>> => {
  return request.post({ url: SYSTEM_PREFIX + '/role/batch/delete', data: ids })
}

export const updateRole = (data: Partial<RoleType>): Promise<IResponse> => {
  return request.post({ url: SYSTEM_PREFIX + '/role/update', data })
}
