import request from '@/axios'
import { SIC_PREFIX } from '../../common/index'
import type { RewardType } from './types'

export const getRewardApi = (params: any) => {
  return request.get({ url: SIC_PREFIX + '/reward/get', params })
}

export const getRewardPage = (data: any) => {
  return request.post({ url: SIC_PREFIX + '/reward/page', data })
}

export const saveReward = (data: Partial<RewardType>): Promise<IResponse> => {
  return request.post({ url: SIC_PREFIX + '/reward/create', data })
}

export const delReward = (id: string | undefined): Promise<IResponse<RewardType>> => {
  return request.get({ url: SIC_PREFIX + '/reward/delete', params: { id } })
}

export const sendReward = (id: string | undefined): Promise<IResponse<RewardType>> => {
  return request.get({ url: SIC_PREFIX + '/reward/send', params: { id } })
}

export const batchDeleteReward = (ids: string[]): Promise<IResponse<RewardType>> => {
  return request.post({ url: SIC_PREFIX + '/reward/batch/delete', data: ids })
}

export const updateReward = (data: Partial<RewardType>): Promise<IResponse> => {
  return request.post({ url: SIC_PREFIX + '/reward/update', data })
}
