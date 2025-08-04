import request from '@/axios'
import { COUNT_PREFIX } from '../../common/index'
import type { SceneType } from './types'

export const getSceneApi = (params: any) => {
  return request.get({ url: COUNT_PREFIX + '/scene/get', params })
}

export const getSceneStatus = (params: any) => {
  return request.get({ url: COUNT_PREFIX + '/scene/status/list', params })
}

export const getScenePage = (data: any) => {
  return request.post({ url: COUNT_PREFIX + '/scene/page', data })
}

export const saveScene = (data: Partial<SceneType>): Promise<IResponse> => {
  return request.post({ url: COUNT_PREFIX + '/scene/create', data })
}

export const delScene = (id: string | undefined): Promise<IResponse<SceneType>> => {
  return request.get({ url: COUNT_PREFIX + '/scene/delete', params: { id } })
}

export const batchDeleteScene = (ids: string[]): Promise<IResponse<SceneType>> => {
  return request.post({ url: COUNT_PREFIX + '/scene/batch/delete', data: ids })
}

export const updateScene = (data: Partial<SceneType>): Promise<IResponse> => {
  return request.post({ url: COUNT_PREFIX + '/scene/update', data })
}
