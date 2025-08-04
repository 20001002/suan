import request from '@/axios'
import { MSG_PREFIX } from '../../common/index'
import type { SignType } from './types'

export const getSignApi = (params: any) => {
  return request.get({ url: '/sign/get', params })
}

export const getTypeList = () => {
  return request.get({ url: MSG_PREFIX + '/sign/type/list' })
}

export const getSignPage = (data: any) => {
  return request.post({ url: MSG_PREFIX + '/sign/page', data })
}

export const saveSign = (data: Partial<SignType>): Promise<IResponse> => {
  return request.post({ url: MSG_PREFIX + '/sign/create', data })
}

export const delSign = (id: string | undefined): Promise<IResponse<SignType>> => {
  return request.delete({ url: MSG_PREFIX + '/sign/delete', params: { id } })
}

export const batchDeleteSign = (ids: string[]): Promise<IResponse<SignType>> => {
  return request.post({ url: MSG_PREFIX + '/sign/batch/delete', data: ids })
}

export const updateSign = (data: Partial<SignType>): Promise<IResponse> => {
  return request.post({ url: MSG_PREFIX + '/sign/update', data })
}
