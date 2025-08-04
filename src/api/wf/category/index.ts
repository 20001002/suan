import request from '@/axios'
import { WF_PREFIX } from '../../common/index'
import type { CategoryType } from './types'

export const getCategoryApi = (params: any) => {
  return request.get({ url: '/category/get', params })
}

export const getCategoryPageApi = (data: any) => {
  return request.post({ url: WF_PREFIX + '/category/page', data })
}

export const saveCategory = (data: Partial<CategoryType>): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/category/create', data })
}

export const delCategory = (id: string | undefined): Promise<IResponse<CategoryType>> => {
  return request.get({ url: WF_PREFIX + '/category/delete', params: { id } })
}

export const batchDeleteCategory = (ids: string[]): Promise<IResponse<CategoryType>> => {
  return request.post({ url: WF_PREFIX + '/category/batch/delete', data: ids })
}

export const updateCategory = (data: Partial<CategoryType>): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/category/update', data })
}
