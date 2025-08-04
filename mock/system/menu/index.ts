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
        id: '2',
        name: '素材管理',
        code: 'GK-M-FILES',
        icon: 'ep:files',
        remark: '',
        children: [
          {
            id: '22',
            name: '文本',
            code: 'GK-M-FILES-TEXT',
            path: 'views/files/text/index',
            icon: 'ep:document',
            remark: ''
          },
          {
            id: '23',
            name: '图片',
            code: 'GK-M-FILES-PICTURE',
            path: 'views/files/picture/index',
            icon: 'ep:picture',
            remark: ''
          },
          {
            id: '24',
            name: '视频',
            code: 'GK-M-FILES-VIDEO',
            path: 'views/files/video/index',
            icon: 'ep:video-camera',
            remark: ''
          },
          {
            id: '25',
            name: '音频',
            code: 'GK-M-FILES-AUDIO',
            path: 'views/files/audio/index',
            icon: 'ant-design:sound-outlined',
            remark: ''
          }
        ]
      },
      {
        id: '1',
        name: '系统管理',
        code: 'GK-M-SYSTEM',
        icon: 'ep:setting',
        remark: '',
        children: [
          {
            id: '11',
            name: '账号维护',
            code: 'GK-M-SYSTEM-USER',
            path: 'views/system/account/index',
            icon: 'tdesign:user-circle',
            hidden: false,
            actions: [
              { id: '1', name: '创建', code: 'ADD', remark: '' },
              { id: '2', name: '修改', code: 'EDIT', remark: '' },
              { id: '3', name: '删除', code: 'DELETE', remark: '' },
              { id: '4', name: '批量删除', code: 'BATCH-DELETE', remark: '' }
            ],
            remark: ''
          },
          {
            id: '12',
            name: '用户维护',
            code: 'GK-M-SYSTEM-USER',
            path: 'views/system/user/index',
            icon: 'ep:user',
            remark: ''
          },
          {
            id: '13',
            name: '角色维护',
            code: 'GK-M-SYSTEM-ROLE',
            path: 'views/system/role/index',
            icon: 'tdesign:usergroup',
            remark: ''
          },
          {
            id: '14',
            name: '操作维护',
            code: 'GK-M-SYSTEM-ACTION',
            path: 'views/system/action/index',
            icon: 'ep:mouse',
            remark: ''
          },
          {
            id: '114',
            name: '标签维护',
            code: 'GK-M-SYSTEM-TAG',
            path: 'views/system/tag/index',
            icon: 'tdesign:tag',
            remark: ''
          },
          {
            id: '16',
            name: '资源维护',
            code: 'GK-M-SYSTEM-RESOURCE',
            path: 'views/system/resource/index',
            icon: 'ep:coin',
            remark: ''
          },
          {
            id: '15',
            name: '菜单维护',
            code: 'GK-M-SYSTEM-MENU',
            path: 'views/system/menu/index',
            icon: 'tdesign:app',
            remark: ''
          },
          {
            id: '18',
            name: '部门维护',
            code: 'GK-M-SYSTEM-DEPARTMENT',
            path: 'views/system/department/index',
            icon: 'ant-design:apartment-outlined',
            remark: ''
          },
          {
            id: '17',
            name: '设备维护',
            code: 'GK-M-SYSTEM-AUTHORITY',
            path: 'views/system/authority/index',
            icon: 'tdesign:user-locked',
            remark: ''
          },
          {
            id: '19',
            name: '设备维护',
            code: 'GK-M-SYSTEM-DEVICE',
            path: 'views/system/device/index',
            icon: 'tdesign:device',
            remark: ''
          }
        ]
      }
    ],
    total: 20
  }
}

export default [
  // 列表接口
  {
    url: PREFIX + '/menu/page',
    method: 'get',
    timeout,
    response: ({}) => {
      page.data.total = page.data.items.length
      return page
    }
  },
  {
    url: PREFIX + '/menu/create',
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
    url: PREFIX + '/menu/update',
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
    url: PREFIX + '/menu/delete',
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
    url: PREFIX + '/menu/batch/delete',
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
