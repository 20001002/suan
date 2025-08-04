import request from '@/axios'
import { BBS_PREFIX } from '../../common/index'
import type { PostType } from './types'

export const getPostApi = (params: any) => {
  return request.get({ url: '/post/get', params })
}

export const getPostPageApi = (data: any) => {
  return request.post({ url: BBS_PREFIX + '/post/page', data })
}

export const statusPost = (data: Partial<PostType>): Promise<IResponse> => {
  return request.post({ url: BBS_PREFIX + '/post/status', data })
}

export const savePost = (data: Partial<PostType>): Promise<IResponse> => {
  return request.post({ url: BBS_PREFIX + '/post/create', data })
}

export const delPost = (id: string | undefined): Promise<IResponse<PostType>> => {
  return request.delete({ url: BBS_PREFIX + '/post/delete', params: { id } })
}

export const batchDeletePost = (ids: string[]): Promise<IResponse<PostType>> => {
  return request.post({ url: BBS_PREFIX + '/post/batch/delete', data: ids })
}

export const updatePost = (data: Partial<PostType>): Promise<IResponse> => {
  return request.post({ url: BBS_PREFIX + '/post/update', data })
}
