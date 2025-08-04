import { MockMethod } from 'vite-plugin-mock'
const timeout = 300
const PREFIX = '/task'
const result = {
  code: '000000',
  data: {}
}

const page = {
  code: '000000',
  data: {
    items: [
      {
        id: '1',
        name: '每天执行一次',
        job_name: '生日祝福',
        group_name: '周期短信',
        job_id: '1',
        group_id: '1',
        status: 'WAITING',
        remark: ''
      },
      {
        id: '2',
        name: '每周执行一次',
        job_name: '节日问候',
        group_name: '周期短信',
        job_id: '1',
        group_id: '1',
        status: 'ACQUIRED',
        remark: ''
      },
      {
        id: '3',
        name: '每月执行一次',
        job_name: '任务提醒',
        group_name: '周期推送',
        job_id: '1',
        group_id: '1',
        status: 'BLOCKED',
        remark: ''
      },
      {
        id: '4',
        name: '每月执行一次',
        job_name: '任务提醒',
        group_name: '周期推送',
        job_id: '1',
        group_id: '1',
        status: 'PAUSED',
        remark: ''
      },
      {
        id: '5',
        name: '每月执行一次',
        job_name: '任务提醒',
        group_name: '周期推送',
        job_id: '1',
        group_id: '1',
        status: 'COMPLETE',
        remark: ''
      },
      {
        id: '6',
        name: '每月执行一次',
        job_name: '任务提醒',
        group_name: '周期推送',
        job_id: '1',
        group_id: '1',
        status: 'ERROR',
        remark: ''
      },
      {
        id: '7',
        name: '每月执行一次',
        job_name: '任务提醒',
        group_name: '周期推送',
        job_id: '1',
        group_id: '1',
        status: 'EXECUTING',
        remark: ''
      },
      {
        id: '8',
        name: '每月执行一次',
        job_name: '任务提醒',
        group_name: '周期推送',
        job_id: '1',
        group_id: '1',
        status: 'NONE',
        remark: ''
      }
    ],
    total: 20
  }
}

export default [
  // 列表接口
  {
    url: PREFIX + '/trigger/page',
    method: 'get',
    timeout,
    response: ({}) => {
      page.data.total = page.data.items.length
      return page
    }
  },
  {
    url: PREFIX + '/trigger/create',
    method: 'post',
    timeout,
    response: ({ body }) => {
      body.id = page.data.items.length + 1
      page.data.items.push(body)
      result.data = body
      return result
    }
  },
  {
    url: PREFIX + '/trigger/update',
    method: 'put',
    timeout,
    response: ({ body }) => {
      page.data.items.forEach((e) => {
        if (e.id == body.id) {
          e.name = body.name
          e.code = body.code
          e.remark = body.remark
        }
      })
      result.data = body
      return result
    }
  },
  {
    url: PREFIX + '/trigger/delete',
    method: 'delete',
    timeout,
    response: ({ query }) => {
      page.data.items.forEach((e, i) => {
        if (e.id == query.id) {
          page.data.items.splice(i, 1)
        }
      })
      return result
    }
  },
  {
    url: PREFIX + '/trigger/batch/delete',
    method: 'post',
    timeout,
    response: ({ body }) => {
      body.forEach((e) => {
        const index = page.data.items.findIndex((item) => {
          if (item.id == e) {
            return true
          }
        })
        page.data.items.splice(index, 1)
      })
      return result
    }
  }
] as MockMethod[]
