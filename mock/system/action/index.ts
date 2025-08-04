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
      { id: '1', name: '创建', code: 'ADD', remark: '' },
      { id: '2', name: '修改', code: 'EDIT', remark: '' },
      { id: '3', name: '删除', code: 'DELETE', remark: '' },
      { id: '4', name: '提交', code: 'SUBMIT', remark: '' },
      { id: '5', name: '导出', code: 'EXPORT', remark: '' },
      { id: '6', name: '导入', code: 'IMPORT', remark: '' },
      { id: '7', name: '上传', code: 'UPLOAD', remark: '' },
      { id: '8', name: '下载', code: 'DOWNLOAD', remark: '' }
    ],
    total: 20
  }
}

export default [
  // 列表接口
  {
    url: PREFIX + '/action/page',
    method: 'get',
    timeout,
    response: ({}) => {
      page.data.total = page.data.items.length
      return page
    }
  },
  {
    url: PREFIX + '/action/create',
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
    url: PREFIX + '/action/update',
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
    url: PREFIX + '/action/delete',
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
    url: PREFIX + '/action/batch/delete',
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
