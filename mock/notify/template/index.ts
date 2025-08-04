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
        id: '1443452679358517249',
        name: '支付验证码',
        type: '短信',
        content:
          '【支付宝】支付验证码：${sms_code}。支付宝全力保护你的账户安全，验证码请勿泄露给他人。',
        parm: { phone: '${phone}', type: 'aliyun', template_id: '1000000000000000001' },
        creation_time: '2022-12-21 13:00:00'
      },
      {
        id: '1443452679358517250',
        name: '登录签证码',
        type: '短信',
        content:
          '【支付宝】登录验证码：${sms_code}。支付宝全力保护你的账户安全，验证码请勿泄露给他人。',
        parm: { phone: '${phone}', type: 'aliyun', template_id: '1000000000000000002' },
        creation_time: '2020-12-21 13:00:00'
      },
      {
        id: '1443452679358517251',
        name: '支付验证码',
        type: '邮件',
        content: '',
        parm: {},
        creation_time: '2022-12-21 13:00:00'
      },
      {
        id: '1443452679358517252',
        name: '登录签证码',
        type: '邮件',
        content: '',
        parm: {},
        creation_time: '2020-12-27 13:00:00'
      },
      {
        id: '1443452679358517253',
        name: '普通信息',
        type: '推送',
        content: '',
        parm: {},
        creation_time: '2023-12-21 13:00:00'
      },
      {
        id: '1443452679358517254',
        name: '图文信息',
        type: '推送',
        content: '',
        parm: {},
        creation_time: '2020-12-21 13:00:00'
      }
    ],
    total: 20
  }
}

export default [
  // 列表接口
  {
    url: PREFIX + '/template/page',
    method: 'get',
    timeout,
    response: ({}) => {
      page.data.total = page.data.items.length
      return page
    }
  },
  {
    url: PREFIX + '/template/create',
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
    url: PREFIX + '/template/update',
    method: 'put',
    timeout,
    response: ({ body }) => {
      page.data.items.forEach((e) => {
        if (e.id == body.id) {
          e.name = body.name
        }
      })
      result.data = body
      return result
    }
  },
  {
    url: PREFIX + '/template/delete',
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
    url: PREFIX + '/template/batch/delete',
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
