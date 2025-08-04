import request from '@/axios'
import { FILES_PREFIX } from '../../common/index'
import type { PictureType } from './types'

export const getPictureApi = (params: any) => {
  return request.get({ url: FILES_PREFIX + '/picture/get', params })
}

export const getPicturePageApi = (data: any) => {
  return request.post({ url: FILES_PREFIX + '/picture/page', data })
}

export const savePicture = (data: Partial<PictureType>): Promise<IResponse> => {
  return request.post({ url: FILES_PREFIX + '/picture/create', data })
}

export const delPicture = (id: string | undefined): Promise<IResponse<PictureType>> => {
  return request.delete({ url: FILES_PREFIX + '/picture/delete', params: { id } })
}

export const batchDeletePicture = (ids: string[]): Promise<IResponse<PictureType>> => {
  return request.post({ url: FILES_PREFIX + '/picture/batch/delete', data: ids })
}

export const updatePicture = (data: Partial<PictureType>): Promise<IResponse> => {
  return request.put({ url: FILES_PREFIX + '/picture/update', data })
}
