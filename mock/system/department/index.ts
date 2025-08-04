import { MockMethod } from 'vite-plugin-mock'
const timeout = 300
const PREFIX = '/system'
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
        name: '杭州总部',
        code: 'GK-D-HANGZHOU',
        remark: '',
        children: [{ id: '12', name: '软件研发', code: 'GK-D-SOFT', remark: '' }]
      },
      {
        id: '2',
        name: '北京总部',
        code: 'GK-D-BEIJING',
        remark: '',
        children: [{ id: '14', name: '销售中心', code: 'GK-D-SELL', remark: '' }]
      }
    ],
    total: 20
  }
}

export default [
  // 列表接口
  {
    url: PREFIX + '/department/page',
    method: 'get',
    timeout,
    response: ({}) => {
      page.data.total = page.data.items.length
      return page
    }
  },
  {
    url: PREFIX + '/department/create',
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
    url: PREFIX + '/department/update',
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
    url: PREFIX + '/department/delete',
    method: 'delete',
    timeout,
    response: ({ query }) => {
      console.log(query)

      page.data.items.forEach((e, i) => {
        if (e.id == query.id) {
          page.data.items.splice(i, 1)
        }
      })
      return result
    }
  },
  {
    url: PREFIX + '/department/batch/delete',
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
