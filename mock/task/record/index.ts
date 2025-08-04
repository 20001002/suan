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
        trigger_name: '每天执行一次',
        job_name: '生日祝福',
        job_group: '特殊问候',
        trigger_group: '周期短信',
        job_id: '1',
        group_id: '1',
        start_time: '2024-01-01 13:00:00',
        end_time: '2024-01-01 13:00:00',
        status: 'SUCCESS',
        remark: ''
      },
      {
        id: '2',
        trigger_name: '每天执行一次',
        job_name: '生日祝福',
        job_group: '特殊问候',
        trigger_group: '周期短信',
        job_id: '1',
        group_id: '1',
        start_time: '2024-01-01 13:00:00',
        end_time: '2024-01-01 13:00:00',
        status: 'FAILED',
        remark: ''
      },
      {
        id: '3',
        trigger_name: '每天执行一次',
        job_name: '生日祝福',
        job_group: '特殊问候',
        trigger_group: '周期短信',
        job_id: '1',
        group_id: '1',
        start_time: '2024-01-01 13:00:00',
        end_time: '2024-01-01 13:00:00',
        status: 'SUCCESS',
        remark: ''
      }
    ],
    total: 20
  }
}

export default [
  // 列表接口
  {
    url: PREFIX + '/record/page',
    method: 'get',
    timeout,
    response: ({}) => {
      page.data.total = page.data.items.length
      return page
    }
  },
  {
    url: PREFIX + '/record/create',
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
    url: PREFIX + '/record/update',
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
    url: PREFIX + '/record/delete',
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
    url: PREFIX + '/record/batch/delete',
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
