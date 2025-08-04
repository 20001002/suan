import request from '@/axios'
import { WF_PREFIX } from '../../common/index'
import type { FormulaType } from './types'

export const getFormulaApi = (params: any) => {
  return request.get({ url: '/formula/get', params })
}

export const getFormulaPageApi = (data: any) => {
  return request.post({ url: WF_PREFIX + '/formula/page', data })
}

export const saveFormula = (data: Partial<FormulaType>): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/formula/create', data })
}

export const delFormula = (id: string | undefined): Promise<IResponse<FormulaType>> => {
  return request.get({ url: WF_PREFIX + '/formula/delete', params: { id } })
}

export const batchDeleteFormula = (ids: string[]): Promise<IResponse<FormulaType>> => {
  return request.post({ url: WF_PREFIX + '/formula/batch/delete', data: ids })
}

export const updateFormula = (data: Partial<FormulaType>): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/formula/update', data })
}
