import request from '@/axios'
import { NOTIFY_PREFIX } from '../../common/index'
import type { TemplateType } from './types'

export const getTemplateApi = (params: any) => {
  return request.get({ url: NOTIFY_PREFIX + '/template/get', params })
}

export const getTemplatePageApi = (params: any) => {
  return request.get({ url: NOTIFY_PREFIX + '/template/page', params })
}

export const saveTemplate = (data: Partial<TemplateType>): Promise<IResponse> => {
  return request.post({ url: NOTIFY_PREFIX + '/template/create', data })
}

export const delTemplate = (id: string | undefined): Promise<IResponse<TemplateType>> => {
  return request.delete({ url: NOTIFY_PREFIX + '/template/delete', params: { id } })
}

export const batchDeleteTemplate = (ids: string[]): Promise<IResponse<TemplateType>> => {
  return request.post({ url: NOTIFY_PREFIX + '/template/batch/delete', data: ids })
}

export const updateTemplate = (data: Partial<TemplateType>): Promise<IResponse> => {
  return request.put({ url: NOTIFY_PREFIX + '/template/update', data })
}
