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
        name: '花落似雨',
        code: '00000000001010101',
        avatar: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        sex: 1,
        platform: '微信',
        area_path: ['11', '1101', '110101'],
        creation_time: '2020-12-21 13:00:00',
        last_time: '2020-12-21 13:00:00',
        status: '1',
        user_id: '1'
      },
      {
        id: '2',
        name: '神秘过客',
        code: '186****8691',
        avatar: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        sex: 2,
        area_path: ['11', '1101', '110102'],
        platform: '一键登录',
        creation_time: '2020-12-21 13:00:00',
        last_time: '2020-12-21 13:00:00',
        status: '2',
        user_id: '2'
      },
      {
        id: '3',
        name: '大海无量',
        code: '186****3214',
        avatar: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        sex: 2,
        area_path: ['11', '1101', '110106'],
        platform: '一键登录',
        creation_time: '2020-12-21 13:00:00',
        last_time: '2020-12-21 13:00:00',
        status: '3',
        user_id: '3'
      }
    ],
    total: 20
  }
}

export default [
  // 列表接口
  {
    url: PREFIX + '/account/page',
    method: 'get',
    timeout,
    response: ({}) => {
      page.data.total = page.data.items.length
      return page
    }
  },
  {
    url: PREFIX + '/account/create',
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
    url: PREFIX + '/account/update',
    method: 'put',
    timeout,
    response: ({ body }) => {
      page.data.items.forEach((e) => {
        if (e.id == body.id) {
          e.name = body.name
          e.code = body.code
        }
      })
      result.data = body
      return result
    }
  },
  {
    url: PREFIX + '/account/delete',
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
    url: PREFIX + '/account/batch/delete',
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
