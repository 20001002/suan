import request from '@/axios'
import { WF_PREFIX } from '../../common/index'
import type { VehicleModelType } from './types'

export const getVehicleModelApi = (params: any) => {
  return request.get({ url: '/vehiclemodel/get', params })
}

export const filterVehicleModel = (data: any) => {
  return request.post({ url: WF_PREFIX + '/vehiclemodel/filter', data })
}

export const getVehicleModelPageApi = (data: any) => {
  return request.post({ url: WF_PREFIX + '/vehiclemodel/page', data })
}

export const saveVehicleModel = (data: Partial<VehicleModelType>): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/vehiclemodel/create', data })
}

export const delVehicleModel = (id: string | undefined): Promise<IResponse<VehicleModelType>> => {
  return request.get({ url: WF_PREFIX + '/vehiclemodel/delete', params: { id } })
}

export const batchDeleteVehicleModel = (ids: string[]): Promise<IResponse<VehicleModelType>> => {
  return request.post({ url: WF_PREFIX + '/vehiclemodel/batch/delete', data: ids })
}

export const updateVehicleModel = (data: Partial<VehicleModelType>): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/vehiclemodel/update', data })
}
