import request from '@/axios'
import { SAS_PREFIX } from '../../common/index'
import type { TerminalType } from './types'

export const getTerminalApi = (params: any) => {
  return request.get({ url: SAS_PREFIX + '/terminal/get', params })
}

export const getTerminalPage = (data: any) => {
  return request.post({ url: SAS_PREFIX + '/terminal/page', data })
}

export const saveTerminal = (data: Partial<TerminalType>): Promise<IResponse> => {
  return request.post({ url: SAS_PREFIX + '/terminal/create', data })
}

export const delTerminal = (id: string | undefined): Promise<IResponse<TerminalType>> => {
  return request.get({ url: SAS_PREFIX + '/terminal/delete', params: { id } })
}

export const batchDeleteTerminal = (ids: string[]): Promise<IResponse<TerminalType>> => {
  return request.post({ url: SAS_PREFIX + '/terminal/batch/delete', data: ids })
}

export const updateTerminal = (data: Partial<TerminalType>): Promise<IResponse> => {
  return request.post({ url: SAS_PREFIX + '/terminal/update', data })
}
