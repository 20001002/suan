import request from '@/axios'
import { WF_PREFIX } from '../../common/index'
import type { OrderType } from './types'

export const getOrderApi = (params: any) => {
  return request.get({ url: '/order/get', params })
}

export const getOrderPageApi = (data: any) => {
  return request.post({ url: WF_PREFIX + '/order/page', data })
}

export const saveOrder = (data: Partial<OrderType>): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/order/create', data })
}

export const delOrder = (id: string | undefined): Promise<IResponse<OrderType>> => {
  return request.get({ url: WF_PREFIX + '/order/delete', params: { id } })
}

export const updateOrder = (data: Partial<OrderType>): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/order/update', data })
}

export const saveContract = (data: Partial<any>): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/order/contract', data })
}

export const saveVehicle = (id: string | undefined): Promise<IResponse<OrderType>> => {
  return request.get({ url: WF_PREFIX + '/order/vehicle', params: { id } })
}

export const batchDeleteOrder = (ids: string[]): Promise<IResponse<OrderType>> => {
  return request.post({ url: WF_PREFIX + '/order/batch/delete', data: ids })
}

export const saveOrderProduct = (data: Partial<OrderType>): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/order/product/create', data })
}

export const delOrderProduct = (id: string | undefined): Promise<IResponse<OrderType>> => {
  return request.get({ url: WF_PREFIX + '/order/product/delete', params: { id } })
}

export const updateOrderProduct = (data: Partial<OrderType>): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/order/product/update', data })
}
