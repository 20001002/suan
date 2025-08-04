import request from '@/axios'
import { SYSTEM_PREFIX } from '../../common/index'
import type { AuthorityType } from './types'

export const getAuthorityApi = (params: any) => {
  return request.get({ url: SYSTEM_PREFIX + '/authority/get', params })
}

export const getAuthorityRouter = (params: any) => {
  return request.get({ url: SYSTEM_PREFIX + '/authority/router', params })
}

export const getAuthorityAccount = (params: any) => {
  return request.get({
    url: SYSTEM_PREFIX + '/authority/account',
    params
  })
}

export const getServiceList = () => {
  return request.get({ url: SYSTEM_PREFIX + '/service/list' })
}

export const getServicePath = (params: any) => {
  return request.get({ url: SYSTEM_PREFIX + '/service/path', params })
}

export const getAuthorityPage = (data: any) => {
  return request.post({ url: SYSTEM_PREFIX + '/authority/page', data })
}

export const saveAuthority = (data: Partial<AuthorityType>): Promise<IResponse> => {
  return request.post({ url: SYSTEM_PREFIX + '/authority/create', data })
}

export const delAuthority = (
  menu_id: string | undefined,
  role_id: string | undefined
): Promise<IResponse<AuthorityType>> => {
  return request.get({ url: SYSTEM_PREFIX + '/authority/delete', params: { menu_id, role_id } })
}

export const batchDeleteAuthority = (ids: string[]): Promise<IResponse<AuthorityType>> => {
  return request.post({ url: SYSTEM_PREFIX + '/authority/batch/delete', data: ids })
}

export const updateAuthority = (data: Partial<AuthorityType>): Promise<IResponse> => {
  return request.post({ url: SYSTEM_PREFIX + '/authority/update', data })
}
