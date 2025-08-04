import request from '@/axios'
import { WF_PREFIX } from '../../common/index'
import type { Type } from './types'

export const getLogistics = (params: any) => {
  return request.get({ url: '/logistics/get', params })
}

export const getLogisticsPage = (data: any) => {
  return request.post({ url: WF_PREFIX + '/logistics/page', data })
}

export const saveLogistics = (data: any): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/logistics/create', data })
}

export const delLogistics = (id: string | undefined): Promise<IResponse> => {
  return request.get({ url: WF_PREFIX + '/logistics/delete', params: { id } })
}

export const batchDeleteLogistics = (ids: string[]): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/logistics/batch/delete', data: ids })
}

export const updateLogistics = (data: any): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/logistics/update', data })
}

export const updateLogisticsCar = (data: any): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/logistics/car', data })
}
