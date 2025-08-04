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
        name: '生日祝福',
        group_name: '周期短信',
        params: "{ path: 'https://www.baidu.com', method: 'POST' }",
        remark: ''
      },
      { id: '2', name: '节日问候', group_name: '周期短信', params: '', remark: '' },
      { id: '3', name: '任务提醒', group_name: '周期推送', params: '', remark: '' }
    ],
    total: 20
  }
}

export default [
  // 列表接口
  {
    url: PREFIX + '/job/page',
    method: 'get',
    timeout,
    response: ({ query }) => {
      console.log(query)
      page.data.total = page.data.items.length
      return page
    }
  },
  {
    url: PREFIX + '/job/create',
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
    url: PREFIX + '/job/update',
    method: 'put',
    timeout,
    response: ({ body }) => {
      page.data.items.forEach((e) => {
        if (e.id == body.id) {
          e.name = body.name
          e.params = body.params
          e.remark = body.remark
        }
      })
      result.data = body
      return result
    }
  },
  {
    url: PREFIX + '/job/delete',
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
    url: PREFIX + '/job/batch/delete',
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
