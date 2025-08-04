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
        name: '系统管理员',
        code: 'GK-R-100000001',
        remark:
          '管理系统,分配用户权限保证系统正常运行，分配用户权限保证系统正常运行，分配用户权限保证系统正常运行'
      },
      {
        id: '2',
        name: '普通用户',
        code: 'GK-R-100000002',
        remark:
          '管理系统,分配用户权限保证系统正常运行，分配用户权限保证系统正常运行，分配用户权限保证系统正常运行'
      },
      {
        id: '3',
        name: 'VIP用户',
        code: 'GK-R-100000003',
        remark:
          '管理系统,分配用户权限保证系统正常运行，分配用户权限保证系统正常运行，分配用户权限保证系统正常运行'
      },
      {
        id: '4',
        name: '资深用户',
        code: 'GK-R-100000004',
        remark:
          '管理系统,分配用户权限保证系统正常运行，分配用户权限保证系统正常运行，分配用户权限保证系统正常运行'
      },
      {
        id: '5',
        name: '研发人员',
        code: 'GK-R-100000005',
        remark:
          '管理系统,分配用户权限保证系统正常运行，分配用户权限保证系统正常运行，分配用户权限保证系统正常运行'
      },
      {
        id: '6',
        name: '黄金用户',
        code: 'GK-R-100000006',
        remark:
          '管理系统,分配用户权限保证系统正常运行，分配用户权限保证系统正常运行，分配用户权限保证系统正常运行'
      },
      {
        id: '7',
        name: '黄金用户',
        code: 'GK-R-100000007',
        remark:
          '管理系统,分配用户权限保证系统正常运行，分配用户权限保证系统正常运行，分配用户权限保证系统正常运行'
      },
      {
        id: '8',
        name: '黄金用户',
        code: 'GK-R-100000008',
        remark:
          '管理系统,分配用户权限保证系统正常运行，分配用户权限保证系统正常运行，分配用户权限保证系统正常运行'
      },
      {
        id: '9',
        name: '黄金用户',
        code: 'GK-R-100000009',
        remark:
          '管理系统,分配用户权限保证系统正常运行，分配用户权限保证系统正常运行，分配用户权限保证系统正常运行'
      }
    ],
    total: 20
  }
}

export default [
  // 列表接口
  {
    url: PREFIX + '/role/page',
    method: 'get',
    timeout,
    response: ({}) => {
      page.data.total = page.data.items.length
      return page
    }
  },
  {
    url: PREFIX + '/role/create',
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
    url: PREFIX + '/role/update',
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
    url: PREFIX + '/role/delete',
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
    url: PREFIX + '/role/batch/delete',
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
