import request from '@/axios'
import { BBS_PREFIX } from '../../common/index'
import type { MediaType } from './types'

export const getMediaApi = (params: any) => {
  return request.get({ url: '/media/get', params })
}

export const getMediaPageApi = (data: any) => {
  return request.post({ url: BBS_PREFIX + '/media/page', data })
}

export const saveMedia = (data: Partial<MediaType>): Promise<IResponse> => {
  return request.post({ url: BBS_PREFIX + '/media/create', data })
}

export const delMedia = (id: string | undefined): Promise<IResponse<MediaType>> => {
  return request.delete({ url: BBS_PREFIX + '/media/delete', params: { id } })
}

export const batchDeleteMedia = (ids: string[]): Promise<IResponse<MediaType>> => {
  return request.post({ url: BBS_PREFIX + '/media/batch/delete', data: ids })
}

export const updateMedia = (data: Partial<MediaType>): Promise<IResponse> => {
  return request.post({ url: BBS_PREFIX + '/media/update', data })
}
