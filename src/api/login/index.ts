import request from '@/axios'
import { SYSTEM_PREFIX } from '../common/index'
import type { UserType } from './types'
import { AxiosRequestHeaders } from '@/axios/types'
interface PermissionParams {
  type: string
}

export const loginApi = (data: UserType | any): Promise<IResponse<UserType>> => {
  return request.post({
    url: 'api/sas/login',
    data,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' } as AxiosRequestHeaders
  })
}

export const loginOutApi = (): Promise<IResponse> => {
  return request.get({ url: '/api/sas/logout' })
}

export const tokenApi = (data: any): Promise<IResponse> => {
  return request.post({
    url: 'api/sas/oauth2/token',
    data,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' } as AxiosRequestHeaders
  })
}

export const codeApi = (params: any): Promise<IResponse> => {
  return request.get({ url: 'api/sas/oauth2/authorize', params })
}

export const getUserInfoApi = (): Promise<IResponse> => {
  return request.get({ url: 'api/sas/userinfo' })
}

export const getUserListApi = ({ params }: AxiosConfig) => {
  return request.get<{
    code: string
    data: {
      list: UserType[]
      total: number
    }
  }>({ url: '/mock/user/list', params })
}

export const getCurrentPermission = (params: PermissionParams) => {
  return request.get({
    url: SYSTEM_PREFIX + '/authority/router',
    params,
    headers: { 'x-account-id': '111111' }
  })
}
