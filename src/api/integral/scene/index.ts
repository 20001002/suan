import request from '@/axios'
import { INTEGRAL_PREFIX } from '../../common/index'
import type { SceneType } from './types'

export const getSceneApi = (params: any) => {
  return request.get({ url: INTEGRAL_PREFIX + '/scene/get', params })
}

export const getSceneTypes = () => {
  return request.get({ url: INTEGRAL_PREFIX + '/scene/type/list' })
}

export const getSceneStatus = () => {
  return request.get({ url: INTEGRAL_PREFIX + '/scene/status/list' })
}

export const getScenePage = (data: any) => {
  return request.post({ url: INTEGRAL_PREFIX + '/scene/page', data })
}

export const saveScene = (data: Partial<SceneType>): Promise<IResponse> => {
  return request.post({ url: INTEGRAL_PREFIX + '/scene/create', data })
}

export const delScene = (id: string | undefined): Promise<IResponse<SceneType>> => {
  return request.get({ url: INTEGRAL_PREFIX + '/scene/delete', params: { id } })
}

export const batchDeleteScene = (ids: string[]): Promise<IResponse<SceneType>> => {
  return request.post({ url: INTEGRAL_PREFIX + '/scene/batch/delete', data: ids })
}

export const updateScene = (data: Partial<SceneType>): Promise<IResponse> => {
  return request.post({ url: INTEGRAL_PREFIX + '/scene/update', data })
}
