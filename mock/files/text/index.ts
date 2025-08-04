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
        platform_name: '通义千问',
        name: '爱情小故事',
        tags: ['情感', '小说'],
        content: '我愿化作星辰，为你照亮夜空，让每一个夜晚都有温暖的陪伴。'
      },
      {
        id: '2',
        platform_name: '文言一心',
        name: '糗事百通',
        tags: ['情感', '小说'],
        content: '无论何时何地，我的心永远为你留一个位置，那里充满了爱与思念。'
      },
      {
        id: '3',
        platform_name: '讯飞星火',
        name: '大人小事儿,事事顺',
        tags: ['情感', '小说'],
        content: '遇见你，是我生命中最美丽的意外，我会珍惜每一刻与你共度的时光。'
      },
      {
        id: '4',
        platform_name: '补动采集',
        name: '大人小事儿,事事顺',
        tags: ['情感', '小说'],
        content: '你是我灵魂的归宿，无论世界多大，我都要找到你，与你共度余生。'
      },
      {
        id: '5',
        platform_name: '主动投稿',
        name: '大人小事儿,事事顺',
        tags: ['情感', '小说'],
        content: '我愿意用我所有的温柔，为你打造一个温馨的港湾，让你的心永远有处可依。'
      },
      {
        id: '6',
        platform_name: '字节豆包',
        name: '图文一体生成',
        tags: ['美图', '街拍'],
        content: '在每一个寂静的夜晚，我都会想起你的笑容，那是我心中最温暖的阳光。'
      }
    ],
    total: 20
  }
}

export default [
  // 列表接口
  {
    url: PREFIX + '/text/page',
    method: 'get',
    timeout,
    response: ({}) => {
      page.data.total = page.data.items.length
      return page
    }
  },
  {
    url: PREFIX + '/text/create',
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
    url: PREFIX + '/text/update',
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
    url: PREFIX + '/text/delete',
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
    url: PREFIX + '/text/batch/delete',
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
