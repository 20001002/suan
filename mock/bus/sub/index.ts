import { MockMethod } from 'vite-plugin-mock'
const timeout = 300
const PREFIX = '/bus'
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
        name: '订单状态',
        type: 'UPDATE',
        table_name: 't_order',
        field_name: 'status',
        url: 'https://www.baidu.com/s?wd=sssssss',
        remark: ''
      },
      {
        id: '2',
        name: '手机号变更',
        type: 'UPDATE',
        table_name: 't_account',
        field_name: 'phone',
        url: 'lb://gk-system/s?wd=sssssss',
        remark: ''
      },
      {
        id: '3',
        name: '内容点赞',
        type: 'CREATE',
        table_name: 't_like',
        field_name: 'type',
        url: 'lb://gk-system/s?wd=sssssss',
        remark: ''
      }
    ],
    total: 20
  }
}

export default [
  // 列表接口
  {
    url: PREFIX + '/sub/page',
    method: 'get',
    timeout,
    response: ({}) => {
      page.data.total = page.data.items.length
      return page
    }
  },
  {
    url: PREFIX + '/sub/create',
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
    url: PREFIX + '/sub/update',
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
    url: PREFIX + '/sub/delete',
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
    url: PREFIX + '/sub/batch/delete',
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
