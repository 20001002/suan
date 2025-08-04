import { MockMethod } from 'vite-plugin-mock'
const timeout = 300
const PREFIX = '/notify'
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
        type: '短信',
        template: '支付验证码',
        title: '支付验证码',
        content: '【支付宝】支付验证码：476852。支付宝全力保护你的账户安全，验证码请勿泄露给他人。',
        total: 10,
        send_count: '1',
        creation_time: '2020-12-21 13:00:00'
      },
      {
        id: '2',
        type: '短信',
        title: '支付验证码',
        template: '支付验证码',
        content: '【支付宝】支付验证码：477752。支付宝全力保护你的账户安全，验证码请勿泄露给他人。',
        total: 10,
        send_count: '1',
        creation_time: '2020-12-21 13:00:00'
      },
      {
        id: '3',
        type: '短信',
        title: '支付验证码',
        template: '支付验证码',
        content: '【支付宝】支付验证码：471852。支付宝全力保护你的账户安全，验证码请勿泄露给他人。',
        total: 10,
        send_count: '1',
        creation_time: '2020-12-21 13:00:00'
      },
      {
        id: '4',
        type: '短信',
        template: '支付验证码',
        title: '支付验证码',
        content: '【支付宝】支付验证码：476552。支付宝全力保护你的账户安全，验证码请勿泄露给他人。',
        total: 10,
        send_count: '1',
        creation_time: '2020-12-21 13:00:00'
      },
      {
        id: '5',
        type: '短信',
        title: '支付验证码',
        template: '支付验证码',
        content: '【支付宝】支付验证码：473852。支付宝全力保护你的账户安全，验证码请勿泄露给他人。',
        total: 10,
        send_count: '1',
        creation_time: '2020-12-21 13:00:00'
      }
    ],
    total: 20
  }
}

export default [
  // 列表接口
  {
    url: PREFIX + '/email/page',
    method: 'get',
    timeout,
    response: ({}) => {
      page.data.total = page.data.items.length
      return page
    }
  },
  {
    url: PREFIX + '/email/create',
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
    url: PREFIX + '/email/update',
    method: 'put',
    timeout,
    response: ({ body }) => {
      page.data.items.forEach((e) => {
        if (e.id == body.id) {
        }
      })
      result.data = body
      return result
    }
  },
  {
    url: PREFIX + '/email/delete',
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
    url: PREFIX + '/email/batch/delete',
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
