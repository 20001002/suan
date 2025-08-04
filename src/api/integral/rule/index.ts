import request from '@/axios'
import { INTEGRAL_PREFIX } from '../../common/index'
import type { RuleType } from './types'

export const getRuleApi = (params: any) => {
  return request.get({ url: INTEGRAL_PREFIX + '/rule/get', params })
}

export const getRuleTypes = () => {
  return request.get({ url: INTEGRAL_PREFIX + '/rule/type/list' })
}

export const getRuleCount = () => {
  return request.get({ url: INTEGRAL_PREFIX + '/rule/count/list' })
}

export const getRuleValue = () => {
  return request.get({ url: INTEGRAL_PREFIX + '/rule/value/list' })
}

export const getRuleDate = () => {
  return request.get({ url: INTEGRAL_PREFIX + '/rule/date/list' })
}

export const getRulePage = (data: any) => {
  return request.post({ url: INTEGRAL_PREFIX + '/rule/page', data })
}

export const saveRule = (data: Partial<RuleType>): Promise<IResponse> => {
  return request.post({ url: INTEGRAL_PREFIX + '/rule/create', data })
}

export const delRule = (id: string | undefined): Promise<IResponse<RuleType>> => {
  return request.get({ url: INTEGRAL_PREFIX + '/rule/delete', params: { id } })
}

export const batchDeleteRule = (ids: string[]): Promise<IResponse<RuleType>> => {
  return request.post({ url: INTEGRAL_PREFIX + '/rule/batch/delete', data: ids })
}

export const updateRule = (data: Partial<RuleType>): Promise<IResponse> => {
  return request.post({ url: INTEGRAL_PREFIX + '/rule/update', data })
}
