import request from '@/axios'
import { FILES_PREFIX } from '../../common/index'
import type { TextType } from './types'

export const getTextApi = (params: any) => {
  return request.get({ url: FILES_PREFIX + '/text/get', params })
}

export const getTextPageApi = (data: any) => {
  return request.post({ url: FILES_PREFIX + '/text/page', data })
}

export const saveText = (data: Partial<TextType>): Promise<IResponse> => {
  return request.post({ url: FILES_PREFIX + '/text/create', data })
}

export const delText = (id: string | undefined): Promise<IResponse<TextType>> => {
  return request.delete({ url: FILES_PREFIX + '/text/delete', params: { id } })
}

export const batchDeleteText = (ids: string[]): Promise<IResponse<TextType>> => {
  return request.post({ url: FILES_PREFIX + '/text/batch/delete', data: ids })
}

export const updateText = (data: Partial<TextType>): Promise<IResponse> => {
  return request.put({ url: FILES_PREFIX + '/text/update', data })
}
