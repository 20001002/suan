import request from '@/axios'
import { MSG_PREFIX } from '../../common/index'
import type { TemplateType } from './types'

export const getTemplateApi = (params: any) => {
  return request.get({ url: '/template/get', params })
}

export const getTypeList = () => {
  return request.get({ url: MSG_PREFIX + '/template/type/list' })
}

export const getTemplatePage = (data: any) => {
  return request.post({ url: MSG_PREFIX + '/template/page', data })
}

export const saveTemplate = (data: Partial<TemplateType>): Promise<IResponse> => {
  return request.post({ url: MSG_PREFIX + '/template/create', data })
}

export const delTemplate = (id: string | undefined): Promise<IResponse<TemplateType>> => {
  return request.delete({ url: MSG_PREFIX + '/template/delete', params: { id } })
}

export const batchDeleteTemplate = (ids: string[]): Promise<IResponse<TemplateType>> => {
  return request.post({ url: MSG_PREFIX + '/template/batch/delete', data: ids })
}

export const updateTemplate = (data: Partial<TemplateType>): Promise<IResponse> => {
  return request.post({ url: MSG_PREFIX + '/template/update', data })
}
