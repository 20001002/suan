import request from '@/axios'
import { SYSTEM_PREFIX } from '../../common/index'
import type { DeviceType } from './types'

export const getDeviceApi = (params: any) => {
  return request.get({ url: SYSTEM_PREFIX + '/device/get', params })
}

export const getDevicePageApi = (params: any) => {
  return request.get({ url: SYSTEM_PREFIX + '/device/page', params })
}

export const saveDevice = (data: Partial<DeviceType>): Promise<IResponse> => {
  return request.post({ url: SYSTEM_PREFIX + '/device/create', data })
}

export const delDevice = (id: string | undefined): Promise<IResponse<DeviceType>> => {
  return request.delete({ url: SYSTEM_PREFIX + '/device/delete', params: { id } })
}

export const batchDeleteDevice = (ids: string[]): Promise<IResponse<DeviceType>> => {
  return request.post({ url: SYSTEM_PREFIX + '/device/batch/delete', data: ids })
}

export const updateDevice = (data: Partial<DeviceType>): Promise<IResponse> => {
  return request.put({ url: SYSTEM_PREFIX + '/device/update', data })
}
