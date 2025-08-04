import request from '@/axios'
import { SYSTEM_PREFIX } from '../../common/index'
import type { DepartmentType } from './types'

export const getDepartmentApi = (params: any) => {
  return request.get({ url: SYSTEM_PREFIX + '/department/get', params })
}

export const listDepartmentUser = (params: any) => {
  return request.get({ url: SYSTEM_PREFIX + '/department/user/list', params: params })
}

export const createDepartmentUser = (data: any) => {
  return request.post({ url: SYSTEM_PREFIX + '/department/user/create', data })
}

export const deleteDepartmentUser = (data: any) => {
  return request.post({ url: SYSTEM_PREFIX + '/department/user/delete', data })
}

export const batchDeleteDepartmentUser = (data: any) => {
  return request.get({ url: SYSTEM_PREFIX + '/department/user/batch/delete', data })
}

export const getDepartmentPagetApi = (data: any) => {
  return request.post({ url: SYSTEM_PREFIX + '/department/page', data })
}

export const saveDepartment = (data: Partial<DepartmentType>): Promise<IResponse> => {
  return request.post({ url: SYSTEM_PREFIX + '/department/create', data })
}

export const delDepartment = (id: string | undefined): Promise<IResponse<DepartmentType>> => {
  return request.delete({ url: SYSTEM_PREFIX + '/department/delete', params: { id } })
}

export const batchDeleteDepartment = (ids: string[]): Promise<IResponse<DepartmentType>> => {
  return request.post({ url: SYSTEM_PREFIX + '/department/batch/delete', data: ids })
}

export const updateDepartment = (data: Partial<DepartmentType>): Promise<IResponse> => {
  return request.post({ url: SYSTEM_PREFIX + '/department/update', data })
}
