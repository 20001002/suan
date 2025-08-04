import request from '@/axios'
import { WF_PREFIX } from '../../common/index'
import type { ProductType } from './types'

export const getProductApi = (params: any) => {
  return request.get({ url: '/product/get', params })
}

export const getProductPageApi = (data: any) => {
  return request.post({ url: WF_PREFIX + '/product/page', data })
}

export const saveProduct = (data: Partial<ProductType>): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/product/create', data })
}

export const delProduct = (id: string | undefined): Promise<IResponse<ProductType>> => {
  return request.get({ url: WF_PREFIX + '/product/delete', params: { id } })
}

export const batchDeleteProduct = (ids: string[]): Promise<IResponse<ProductType>> => {
  return request.post({ url: WF_PREFIX + '/product/batch/delete', data: ids })
}

export const updateProduct = (data: Partial<ProductType>): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/product/update', data })
}
