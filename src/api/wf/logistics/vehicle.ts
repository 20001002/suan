import request from '@/axios'
import { WF_PREFIX } from '../../common/index'
import type { VehicleType } from './types'

export const getLogisticsVehicle = (params: any) => {
  return request.get({ url: '/logistics/vehicle/get', params })
}

export const getLogisticsVehiclePage = (data: any) => {
  return request.post({ url: WF_PREFIX + '/logistics/vehicle/page', data })
}

export const saveLogisticsVehicle = (data: any): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/logistics/vehicle/create', data })
}

export const delLogisticsVehicle = (id: string | undefined): Promise<IResponse> => {
  return request.get({ url: WF_PREFIX + '/logistics/vehicle/delete', params: { id } })
}

export const batchDeleteLogisticsVehicle = (ids: string[]): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/logistics/vehicle/batch/delete', data: ids })
}

export const updateLogisticsVehicle = (data: any): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/logistics/vehicle/update', data })
}
