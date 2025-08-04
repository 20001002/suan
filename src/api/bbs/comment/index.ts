import request from '@/axios'
import { BBS_PREFIX } from '../../common/index'
import type { CommentType } from './types'

export const getCommentApi = (params: any) => {
  return request.get({ url: '/comment/get', params })
}

export const getCommentPageApi = (data: any) => {
  return request.post({ url: BBS_PREFIX + '/comment/page', data })
}

export const saveComment = (data: Partial<CommentType>): Promise<IResponse> => {
  return request.post({ url: BBS_PREFIX + '/comment/create', data })
}

export const delComment = (id: string | undefined): Promise<IResponse<CommentType>> => {
  return request.delete({ url: BBS_PREFIX + '/comment/delete', params: { id } })
}

export const batchDeleteComment = (ids: string[]): Promise<IResponse<CommentType>> => {
  return request.post({ url: BBS_PREFIX + '/comment/batch/delete', data: ids })
}

export const updateComment = (data: Partial<CommentType>): Promise<IResponse> => {
  return request.post({ url: BBS_PREFIX + '/comment/update', data })
}
