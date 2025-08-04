import { MockMethod } from 'vite-plugin-mock'
const timeout = 300
const PREFIX = '/files'
const result = {
  code: '000000',
  data: {}
}

const page = {
  code: '000000',
  data: {
    items: [
      {
        id: '5',
        type: 2,
        height: 250,
        src: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
        poster: 'https://t7.baidu.com/it/u=1819248061,230866778&fm=193&f=GIF',
        tags: ['情感', '小说'],
        content: ''
      },
      {
        id: '5',
        type: 2,
        height: 250,
        src: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
        poster: 'https://t7.baidu.com/it/u=1819248061,230866778&fm=193&f=GIF',
        tags: ['情感', '小说'],
        content: ''
      },
      {
        id: '5',
        type: 2,
        height: 250,
        src: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
        poster: 'https://t7.baidu.com/it/u=1819248061,230866778&fm=193&f=GIF',
        tags: ['情感', '小说'],
        content: ''
      },
      {
        id: '5',
        type: 2,
        height: 250,
        src: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
        poster: 'https://t7.baidu.com/it/u=1819248061,230866778&fm=193&f=GIF',
        tags: ['情感', '小说'],
        content: ''
      },
      {
        id: '5',
        type: 2,
        height: 250,
        src: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
        poster: 'https://t7.baidu.com/it/u=1819248061,230866778&fm=193&f=GIF',
        tags: ['情感', '小说'],
        content: ''
      },
      {
        id: '5',
        type: 2,
        height: 250,
        src: 'https://www.w3school.com.cn/example/html5/mov_bbb.mp4',
        poster: 'https://t7.baidu.com/it/u=1831997705,836992814&fm=193&f=GIF',
        tags: ['情感', '小说'],
        content: ''
      },
      {
        id: '5',
        type: 2,
        height: 250,
        src: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
        poster: 'https://t7.baidu.com/it/u=2291349828,4144427007&fm=193&f=GIF',
        tags: ['情感', '小说'],
        content: ''
      },
      {
        id: '5',
        type: 2,
        height: 250,
        src: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
        poster: 'https://t7.baidu.com/it/u=1819248061,230866778&fm=193&f=GIF',
        tags: ['情感', '小说'],
        content: ''
      }
    ],
    total: 20
  }
}

export default [
  // 列表接口
  {
    url: PREFIX + '/video/page',
    method: 'get',
    timeout,
    response: ({}) => {
      page.data.total = page.data.items.length
      return page
    }
  },
  {
    url: PREFIX + '/video/create',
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
    url: PREFIX + '/video/update',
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
    url: PREFIX + '/video/delete',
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
    url: PREFIX + '/video/batch/delete',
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
