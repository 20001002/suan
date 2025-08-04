import request from '@/axios'
import { SIC_PREFIX } from '../../common/index'
import type { RuleType } from './types'

export const getRuleApi = (params: any) => {
  return request.get({ url: SIC_PREFIX + '/rule/get', params })
}

export const getRuleStatus = (params: any) => {
  return request.get({ url: SIC_PREFIX + '/rule/status/list', params })
}

export const getRuleType = (params: any) => {
  return request.get({ url: SIC_PREFIX + '/rule/rule/list', params })
}

export const getRewardType = (params: any) => {
  return request.get({ url: SIC_PREFIX + '/rule/reward/list', params })
}

export const getRulePage = (data: any) => {
  return request.post({ url: SIC_PREFIX + '/rule/page', data })
}

export const saveRule = (data: Partial<RuleType>): Promise<IResponse> => {
  return request.post({ url: SIC_PREFIX + '/rule/create', data })
}

export const delRule = (id: string | undefined): Promise<IResponse<RuleType>> => {
  return request.get({ url: SIC_PREFIX + '/rule/delete', params: { id } })
}

export const batchDeleteRule = (ids: string[]): Promise<IResponse<RuleType>> => {
  return request.post({ url: SIC_PREFIX + '/rule/batch/delete', data: ids })
}

export const updateRule = (data: Partial<RuleType>): Promise<IResponse> => {
  return request.post({ url: SIC_PREFIX + '/rule/update', data })
}
