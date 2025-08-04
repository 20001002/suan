import { MockMethod } from 'vite-plugin-mock'
const timeout = 300
const PREFIX = '/task'
const result = {
  code: '000000',
  data: { items: [], total: 20 }
}

const page = {
  code: '000000',
  data: {
    items: [
      { id: '1', name: '特殊节日', type: 1, remark: '' },
      { id: '2', name: '权益发放', type: 1, remark: '' },
      { id: '3', name: '积分回收', type: 1, remark: '' },
      { id: '4', name: '任务提醒', type: 1, remark: '' },
      { id: '5', name: '定时短信', type: 2, remark: '' },
      { id: '6', name: '定时邮件', type: 2, remark: '' },
      { id: '7', name: '定时推送', type: 2, remark: '' },
      { id: '8', name: '周期推送', type: 2, remark: '' }
    ],
    total: 20
  }
}

export default [
  // 列表接口
  {
    url: PREFIX + '/group/page',
    method: 'get',
    timeout,
    response: ({ query }) => {
      result.data.items = page.data.items.filter((x) => {
        return x.type.toString() == query.type
      })
      result.data.total = result.data.items.length
      return result
    }
  },
  {
    url: PREFIX + '/group/create',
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
    url: PREFIX + '/group/update',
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
    url: PREFIX + '/group/delete',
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
    url: PREFIX + '/group/batch/delete',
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
