import request from '@/axios'
import { SYSTEM_PREFIX } from '../../common/index'
import type { PermissionType } from './types'

export const getPermissionApi = (params: any) => {
  return request.get({ url: SYSTEM_PREFIX + '/permission/get', params })
}

export const getPermissionPage = (data: any) => {
  return request.post({ url: SYSTEM_PREFIX + '/permission/page', data })
}

export const savePermission = (data: Partial<PermissionType>): Promise<IResponse> => {
  return request.post({ url: SYSTEM_PREFIX + '/permission/create', data })
}

export const delPermission = (id: string | undefined): Promise<IResponse<PermissionType>> => {
  return request.get({ url: SYSTEM_PREFIX + '/permission/delete', params: { id } })
}

export const batchDeletePermission = (ids: string[]): Promise<IResponse<PermissionType>> => {
  return request.post({ url: SYSTEM_PREFIX + '/permission/batch/delete', data: ids })
}

export const updatePermission = (data: Partial<PermissionType>): Promise<IResponse> => {
  return request.post({ url: SYSTEM_PREFIX + '/permission/update', data })
}

export const updateApiPermission = (data: any): Promise<IResponse> => {
  return request.post({ url: SYSTEM_PREFIX + '/permission/api/update', data })
}

export const getDataPermission = (params: any) => {
  return request.get({ url: SYSTEM_PREFIX + '/permission/data/get', params })
}

export const updateDataPermission = (data: any) => {
  return request.post({ url: SYSTEM_PREFIX + '/permission/data/update', data })
}
