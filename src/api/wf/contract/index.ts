import request from '@/axios'
import { WF_PREFIX } from '../../common/index'
import type { ContractType } from './types'

export const getContractApi = (params: any) => {
  return request.get({ url: '/contract/get', params })
}

export const getContractPageApi = (data: any) => {
  return request.post({ url: WF_PREFIX + '/contract/page', data })
}

export const saveContract = (data: Partial<ContractType>): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/contract/create', data })
}

export const delContract = (id: string | undefined): Promise<IResponse<ContractType>> => {
  return request.get({ url: WF_PREFIX + '/contract/delete', params: { id } })
}

export const batchDeleteContract = (ids: string[]): Promise<IResponse<ContractType>> => {
  return request.post({ url: WF_PREFIX + '/contract/batch/delete', data: ids })
}

export const updateContract = (data: Partial<ContractType>): Promise<IResponse> => {
  return request.post({ url: WF_PREFIX + '/contract/update', data })
}
