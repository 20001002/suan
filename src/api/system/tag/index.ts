import request from '@/axios'
import { SYSTEM_PREFIX } from '../../common/index'
import type { TagType } from './types'

export const getTagApi = (params: any) => {
  return request.get({ url: SYSTEM_PREFIX + '/tag/get', params })
}

export const getTagPageApi = (data: any) => {
  return request.post({ url: SYSTEM_PREFIX + '/tag/page', data })
}

export const saveTag = (data: Partial<TagType>): Promise<IResponse> => {
  return request.post({ url: SYSTEM_PREFIX + '/tag/create', data })
}

export const delTag = (id: string | undefined): Promise<IResponse<TagType>> => {
  return request.delete({ url: SYSTEM_PREFIX + '/tag/delete', params: { id } })
}

export const batchDeleteTag = (ids: string[]): Promise<IResponse<TagType>> => {
  return request.post({ url: SYSTEM_PREFIX + '/tag/batch/delete', data: ids })
}

export const updateTag = (data: Partial<TagType>): Promise<IResponse> => {
  return request.put({ url: SYSTEM_PREFIX + '/tag/update', data })
}
