import request from '@/axios'
import { TASK_PREFIX } from '../../common/index'
import type { JobType } from './types'

export const getJob = (params: any) => {
  return request.get({ url: '/job/get', params })
}

export const getJobPage = (data: any) => {
  return request.post({ url: TASK_PREFIX + '/job/page', data })
}

export const saveJob = (data: Partial<JobType>): Promise<IResponse> => {
  return request.post({ url: TASK_PREFIX + '/job/create', data })
}

export const delJob = (data: any | undefined): Promise<IResponse<JobType>> => {
  return request.post({ url: TASK_PREFIX + '/job/delete', data })
}

export const batchDeleteJob = (data: any): Promise<IResponse> => {
  return request.post({ url: TASK_PREFIX + '/job/batch/delete', data })
}

export const updateJob = (data: Partial<JobType>): Promise<IResponse> => {
  return request.post({ url: TASK_PREFIX + '/job/update', data })
}
