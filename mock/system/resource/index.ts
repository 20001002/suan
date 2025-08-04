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
        name: '菜单维护',
        children: [
          {
            id: '11',
            name: '操作',
            code: 'GK-RES-MENU-${ACTION}',
            children: [
              { id: '111', name: '创建', code: 'GK-RES-MENU-ADD', remark: '' },
              { id: '112', name: '修改', code: 'GK-RES-MENU-EDIT', remark: '' },
              { id: '113', name: '删除', code: 'GK-RES-MENU-DELETE', remark: '' },
              { id: '114', name: '批量删除', code: 'GK-RES-MENU-BATCH-DELETE', remark: '' }
            ],
            remark: ''
          },
          {
            id: '12',
            name: '接口',
            code: 'GK-RES-MENU-${METHOD}',
            children: [
              { id: '121', name: '分页列表', code: 'GK-RES-MENU-PAGE', remark: '' },
              { id: '122', name: '创建', code: 'EDIT', remark: '' },
              { id: '123', name: '删除', code: 'DELETE', remark: '' },
              { id: '124', name: '批量删除', code: 'BATCH-DELETE', remark: '' }
            ],
            remark: ''
          }
        ],
        path: 'views/system/menu/index',
        code: 'GK-RES-MENU',
        remark: ''
      },
      {
        id: '2',
        name: '用户维护',
        actions: [
          { id: '1', name: '创建', code: 'ADD', remark: '' },
          { id: '2', name: '修改', code: 'EDIT', remark: '' },
          { id: '3', name: '删除', code: 'DELETE', remark: '' },
          { id: '4', name: '批量删除', code: 'BATCH-DELETE', remark: '' }
        ],
        path: 'views/system/user/index',
        code: 'GK-RES-USER',
        remark: ''
      },
      {
        id: '3',
        name: '角色维护',
        actions: [
          { id: '1', name: '创建', code: 'ADD', remark: '' },
          { id: '2', name: '修改', code: 'EDIT', remark: '' },
          { id: '3', name: '删除', code: 'DELETE', remark: '' },
          { id: '4', name: '批量删除', code: 'BATCH-DELETE', remark: '' }
        ],
        path: 'views/system/role/index',
        code: 'GK-RES-ROLE',
        remark: ''
      },
      {
        id: '4',
        name: '标签维护',
        actions: [
          { id: '1', name: '创建', code: 'ADD', remark: '' },
          { id: '2', name: '修改', code: 'EDIT', remark: '' },
          { id: '3', name: '删除', code: 'DELETE', remark: '' },
          { id: '4', name: '批量删除', code: 'BATCH-DELETE', remark: '' }
        ],
        path: 'views/system/tag/index',
        code: 'GK-RES-TAG',
        remark: ''
      }
    ],
    total: 20
  }
}

export default [
  // 列表接口
  {
    url: PREFIX + '/resource/page',
    method: 'get',
    timeout,
    response: ({}) => {
      page.data.total = page.data.items.length
      return page
    }
  },
  {
    url: PREFIX + '/resource/create',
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
    url: PREFIX + '/resource/update',
    method: 'put',
    timeout,
    response: ({ body }) => {
      page.data.items.forEach((e) => {
        if (e.id == body.id) {
          e.name = body.name
          e.code = body.code
          e.actions = body.actions
          e.remark = body.remark
        }
      })
      result.data = body
      return result
    }
  },
  {
    url: PREFIX + '/resource/delete',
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
    url: PREFIX + '/resource/batch/delete',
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
