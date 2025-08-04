import request from '@/axios'
import { SYSTEM_PREFIX } from '../../common/index'
import type { MenuType } from './types'

export const getMenuApi = (params: any) => {
  return request.get({ url: SYSTEM_PREFIX + '/menu/get', params })
}

export const getMenuPageApi = (data: any) => {
  return request.post({ url: SYSTEM_PREFIX + '/menu/page', data })
}

export const saveMenu = (data: Partial<MenuType>): Promise<IResponse> => {
  return request.post({ url: SYSTEM_PREFIX + '/menu/create', data })
}

export const delMenu = (id: string | undefined): Promise<IResponse<MenuType>> => {
  return request.get({ url: SYSTEM_PREFIX + '/menu/delete', params: { id } })
}

export const batchDeleteMenu = (ids: string[]): Promise<IResponse<MenuType>> => {
  return request.post({ url: SYSTEM_PREFIX + '/menu/batch/delete', data: ids })
}

export const updateMenu = (data: Partial<MenuType>): Promise<IResponse> => {
  return request.post({ url: SYSTEM_PREFIX + '/menu/update', data })
}
