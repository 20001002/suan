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
        template: '普通信息',
        title: '新春活动,大促销',
        delay: '10',
        cover: true,
        content: '我愿化作星辰，为你照亮夜空，让每一个夜晚都有温暖的陪伴',
        total: 10,
        send_count: '1',
        creation_time: '2020-12-21 13:00:00'
      },
      {
        id: '2',
        template: '普通信息',
        title: '新春活动,大促销',
        delay: '10',
        cover: true,
        content: '无论何时何地，我的心永远为你留一个位置，那里充满了爱与思念。',
        total: 100000,
        send_count: '100000',
        creation_time: '2020-12-21 13:00:00'
      }
    ],
    total: 20
  }
}

export default [
  // 列表接口
  {
    url: PREFIX + '/push/page',
    method: 'get',
    timeout,
    response: ({}) => {
      page.data.total = page.data.items.length
      return page
    }
  },
  {
    url: PREFIX + '/push/create',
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
    url: PREFIX + '/push/update',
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
    url: PREFIX + '/push/delete',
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
    url: PREFIX + '/push/batch/delete',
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
