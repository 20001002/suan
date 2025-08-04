import request from '@/axios'
import { FILES_PREFIX } from '../../common/index'
import type { VideoType } from './types'

export const getVideoApi = (params: any) => {
  return request.get({ url: FILES_PREFIX + '/video/get', params })
}

export const getVideoPageApi = (data: any) => {
  return request.post({ url: FILES_PREFIX + '/video/page', data })
}

export const saveVideo = (data: Partial<VideoType>): Promise<IResponse> => {
  return request.post({ url: FILES_PREFIX + '/video/create', data })
}

export const delVideo = (id: string | undefined): Promise<IResponse<VideoType>> => {
  return request.delete({ url: FILES_PREFIX + '/video/delete', params: { id } })
}

export const batchDeleteVideo = (ids: string[]): Promise<IResponse<VideoType>> => {
  return request.post({ url: FILES_PREFIX + '/video/batch/delete', data: ids })
}

export const updateVideo = (data: Partial<VideoType>): Promise<IResponse> => {
  return request.put({ url: FILES_PREFIX + '/video/update', data })
}
