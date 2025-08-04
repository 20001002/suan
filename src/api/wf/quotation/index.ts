import request from '@/axios'
import { WF_PREFIX } from '../../common/index'
import type { QuotationType } from './types'

export const getQuotationApi = (params: any) => {
  return request.get({ url: '/quotation/get', params })
}

export const getQuotationPageApi = (data: any) => {
  return request.post({ url: WF_PREFIX + '/quotation/page', data })
}

export const saveQuotation = (data: Partial<QuotationType>): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/quotation/create', data })
}

export const delQuotation = (id: string | undefined): Promise<IResponse<QuotationType>> => {
  return request.get({ url: WF_PREFIX + '/quotation/delete', params: { id } })
}

export const batchDeleteQuotation = (ids: string[]): Promise<IResponse<QuotationType>> => {
  return request.post({ url: WF_PREFIX + '/quotation/batch/delete', data: ids })
}

export const updateQuotation = (data: Partial<QuotationType>): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/quotation/update', data })
}
