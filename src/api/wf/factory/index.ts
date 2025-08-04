import request from '@/axios'
import { WF_PREFIX } from '../../common/index'
import type { FactoryType } from './types'

export const getFactoryApi = (params: any) => {
  return request.get({ url: '/factory/get', params })
}

export const getFactoryPageApi = (data: any) => {
  return request.post({ url: WF_PREFIX + '/factory/page', data })
}

export const getFactorySimplePageApi = (data: any) => {
  return request.post({ url: WF_PREFIX + '/factory/simple/page', data })
}

export const getFactoryProductsPage = (data: any) => {
  return request.post({ url: WF_PREFIX + '/factory/product', data })
}

export const saveFactoryProducts = (data: any) => {
  return request.post({ url: WF_PREFIX + '/factory/product', data })
}

export const saveFactory = (data: Partial<FactoryType>): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/factory/create', data })
}

export const delFactory = (id: string | undefined): Promise<IResponse<FactoryType>> => {
  return request.get({ url: WF_PREFIX + '/factory/delete', params: { id } })
}

export const batchDeleteFactory = (ids: string[]): Promise<IResponse<FactoryType>> => {
  return request.post({ url: WF_PREFIX + '/factory/batch/delete', data: ids })
}

export const updateFactory = (data: Partial<FactoryType>): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/factory/update', data })
}
