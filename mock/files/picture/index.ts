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
        id: '1',
        type: 1,
        src: 'https://t7.baidu.com/it/u=1595072465,3644073269&fm=193&f=GIF',
        tags: ['情感', '小说'],
        content: ''
      },
      {
        id: '2',
        type: 1,
        src: 'https://t7.baidu.com/it/u=1595072465,3644073269&fm=193&f=GIF',
        tags: ['情感', '小说'],
        content: ''
      },
      {
        id: '3',
        type: 1,
        src: 'https://t7.baidu.com/it/u=1595072465,3644073269&fm=193&f=GIF',
        tags: ['情感', '小说'],
        content: ''
      },
      {
        id: '4',
        type: 1,
        src: 'https://t7.baidu.com/it/u=1595072465,3644073269&fm=193&f=GIF',
        tags: ['情感', '小说'],
        content: ''
      },
      {
        id: '5',
        type: 1,
        src: 'https://t7.baidu.com/it/u=1595072465,3644073269&fm=193&f=GIF',
        tags: ['情感', '小说'],
        content: ''
      },
      {
        id: '6',
        type: 1,
        src: 'https://t7.baidu.com/it/u=1595072465,3644073269&fm=193&f=GIF',
        tags: ['情感', '小说'],
        content: ''
      },
      {
        id: '2',
        type: 1,
        src: 'https://t7.baidu.com/it/u=1595072465,3644073269&fm=193&f=GIF',
        tags: ['情感', '小说'],
        content: ''
      },
      {
        id: '3',
        type: 1,
        src: 'https://t7.baidu.com/it/u=1595072465,3644073269&fm=193&f=GIF',
        tags: ['情感', '小说'],
        content: ''
      },
      {
        id: '4',
        type: 1,
        src: 'https://t7.baidu.com/it/u=1595072465,3644073269&fm=193&f=GIF',
        tags: ['情感', '小说'],
        content: ''
      },
      {
        id: '5',
        type: 1,
        src: 'https://t7.baidu.com/it/u=2141219545,3103086273&fm=193&f=GIF',
        tags: ['情感', '小说'],
        content: ''
      },
      {
        id: '6',
        type: 1,
        src: 'https://t7.baidu.com/it/u=4069854689,43753836&fm=193&f=GIF',
        tags: ['情感', '小说'],
        content: ''
      },
      {
        id: '2',
        type: 1,
        src: 'https://t7.baidu.com/it/u=3601447414,1764260638&fm=193&f=GIF',
        tags: ['情感', '小说'],
        content: ''
      },
      {
        id: '3',
        type: 1,
        src: 'https://t7.baidu.com/it/u=2851687453,2321283050&fm=193&f=GIF',
        tags: ['情感', '小说'],
        content: ''
      },
      {
        id: '4',
        type: 1,
        src: 'https://t7.baidu.com/it/u=2582370511,530426427&fm=193&f=GIF',
        tags: ['情感', '小说'],
        content: ''
      },
      {
        id: '5',
        type: 1,
        src: 'https://t7.baidu.com/it/u=2405382010,1555992666&fm=193&f=GIF',
        tags: ['情感', '小说'],
        content: ''
      },
      {
        id: '6',
        type: 1,
        src: 'https://t7.baidu.com/it/u=1831997705,836992814&fm=193&f=GIF',
        tags: ['情感', '小说'],
        content: ''
      },
      {
        id: '2',
        type: 1,
        src: 'https://t7.baidu.com/it/u=1951548898,3927145&fm=193&f=GIF',
        tags: ['情感', '小说'],
        content: ''
      },
      {
        id: '3',
        type: 1,
        src: 'https://t7.baidu.com/it/u=2291349828,4144427007&fm=193&f=GIF',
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
    url: PREFIX + '/picture/page',
    method: 'get',
    timeout,
    response: ({}) => {
      page.data.total = page.data.items.length
      return page
    }
  },
  {
    url: PREFIX + '/picture/create',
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
    url: PREFIX + '/picture/update',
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
    url: PREFIX + '/picture/delete',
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
    url: PREFIX + '/picture/batch/delete',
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
