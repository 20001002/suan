import request from '@/axios'
import { BNR_PREFIX } from '../../common/index'
import type { ImageType } from './types'

export const getImageApi = (params: any) => {
  return request.get({ url: '/image/get', params })
}

export const getImageStatus = () => {
  return request.get({ url: BNR_PREFIX + '/image/status/list' })
}

export const getImagePageApi = (data: any) => {
  return request.post({ url: BNR_PREFIX + '/image/page', data })
}

export const saveImage = (data: Partial<ImageType>): Promise<IResponse> => {
  return request.post({ url: BNR_PREFIX + '/image/create', data })
}

export const delImage = (id: string | undefined): Promise<IResponse<ImageType>> => {
  return request.delete({ url: BNR_PREFIX + '/image/delete', params: { id } })
}

export const batchDeleteImage = (ids: string[]): Promise<IResponse<ImageType>> => {
  return request.post({ url: BNR_PREFIX + '/image/batch/delete', data: ids })
}

export const updateImage = (data: Partial<ImageType>): Promise<IResponse> => {
  return request.post({ url: BNR_PREFIX + '/image/update', data })
}
