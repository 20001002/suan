import { faker } from '@faker-js/faker'
import { SUCCESS_CODE } from '@/constants'
import { toAnyString } from '@/utils'

const timeout = 1000

const adminList = [
  {
    path: '/dashboard',
    component: '#',
    redirect: '/dashboard/analysis',
    name: 'Dashboard',
    meta: {
      title: 'router.dashboard',
      icon: 'ant-design:dashboard-filled',
      alwaysShow: true
    },
    children: [
      {
        path: 'analysis',
        component: 'views/Dashboard/Analysis',
        name: 'Analysis',
        meta: {
          title: 'router.analysis',
          noCache: true,
          affix: true
        }
      },
      {
        path: 'workplace',
        component: 'views/Dashboard/Workplace',
        name: 'Workplace',
        meta: {
          title: 'router.workplace',
          noCache: true,
          affix: true
        }
      }
    ]
  },
  {
    path: '/external-link',
    component: '#',
    meta: {},
    name: 'ExternalLink',
    children: [
      {
        path: 'https://element-plus-admin-doc.cn/',
        name: 'DocumentLink',
        meta: {
          title: 'router.document',
          icon: 'clarity:document-solid'
        }
      }
    ]
  },
  {
    path: '/notify',
    component: '#',
    redirect: '/notify/push',
    name: 'notify',
    meta: {
      title: '消息通知',
      icon: 'ep:message-box'
    },
    children: [
      {
        path: 'email',
        name: 'notify-email',
        component: 'views/notify/email/index',
        meta: {
          title: '电子邮件',
          icon: 'ep:message'
        }
      },
      {
        path: 'sms',
        name: 'notify-sms',
        component: 'views/notify/sms/index',
        meta: {
          title: '手机短信',
          icon: 'ant-design:message-twotone'
        }
      },
      {
        path: 'push',
        name: 'notify-push',
        component: 'views/notify/push/index',
        meta: {
          title: '推送信息',
          icon: 'tdesign:system-messages'
        }
      },
      {
        path: 'template',
        name: 'notify-template',
        component: 'views/notify/template/index',
        meta: {
          title: '模板维护',
          icon: 'tdesign:template'
        }
      }
    ]
  },
  {
    path: '/files',
    component: '#',
    redirect: '/files/text',
    name: 'files',
    meta: {
      title: '素材管理',
      icon: 'ep:files'
    },
    children: [
      {
        path: 'text',
        name: 'text',
        component: 'views/files/text/index',
        meta: {
          title: '文本',
          icon: 'ep:document'
        }
      },
      {
        path: 'picture',
        name: 'picture',
        component: 'views/files/picture/index',
        meta: {
          title: '图片',
          icon: 'ep:picture'
        }
      },
      {
        path: 'video',
        name: 'video',
        component: 'views/files/video/index',
        icon: 'ep:video-camera',
        meta: {
          title: '视频',
          icon: 'ep:video-camera'
        }
      },
      {
        path: 'audio',
        name: 'audio',
        component: 'views/system/user/index',
        meta: {
          title: '音频',
          icon: 'ant-design:sound-outlined'
        }
      }
    ]
  },

  {
    path: '/system',
    component: '#',
    redirect: '/system/user',
    name: 'system',
    meta: {
      title: '系统管理',
      icon: 'uil:setting'
    },
    children: [
      {
        path: 'account',
        name: 'account',
        component: 'views/system/account/index',
        meta: {
          title: '账号维护',
          icon: 'tdesign:user-circle'
        }
      },
      {
        path: 'user',
        name: 'user',
        component: 'views/system/user/index',
        meta: {
          title: '用户维护',
          icon: 'uil:user'
        }
      },
      {
        path: 'role',
        name: 'role',
        component: 'views/system/role/index',
        meta: {
          title: '角色维护',
          icon: 'uil:users-alt'
        }
      },
      {
        path: 'action',
        name: 'action',
        component: 'views/system/action/index',
        meta: {
          title: '操作维护',
          icon: 'ep:operation'
        }
      },
      {
        path: 'tag',
        name: 'tag',
        component: 'views/system/tag/index',
        meta: {
          title: '标签维护',
          icon: 'tdesign:tag'
        }
      },
      {
        path: 'resource',
        name: 'resource',
        component: 'views/system/resource/index',
        meta: {
          title: '资源维护',
          icon: 'ep:coin'
        }
      },
      {
        path: 'menu',
        name: 'menu',
        component: 'views/system/menu/index',
        meta: {
          title: '菜单维护',
          icon: 'uil:apps'
        }
      },
      {
        path: 'department',
        name: 'department',
        component: 'views/system/department/index',
        meta: {
          title: '部门维护',
          icon: 'uil:sitemap'
        }
      },
      {
        path: 'authority',
        name: 'authority',
        component: 'views/system/authority/index',
        meta: {
          title: '权限维护',
          icon: 'uil:user-square'
        }
      },
      {
        path: 'device',
        name: 'device',
        component: 'views/system/device/index',
        meta: {
          title: '设备维护',
          icon: 'tdesign:device'
        }
      }
    ]
  },
  {
    path: '/log',
    component: '#',
    redirect: '/log/login',
    name: 'log',
    meta: {
      title: '日志管理',
      icon: 'tdesign:system-log'
    },
    children: [
      {
        path: 'login',
        name: 'login-log',
        component: 'views/log/login/index',
        meta: {
          title: '登录日志',
          icon: 'tdesign:login'
        }
      },
      {
        path: 'operation',
        name: 'operation-log',
        component: 'views/log/operation/index',
        meta: {
          title: '操作日志',
          icon: 'ep:operation'
        }
      },
      {
        path: 'data',
        name: 'data-log',
        component: 'views/log/data/index',
        meta: {
          title: '敏感变更',
          icon: 'tdesign:catalog'
        }
      }
    ]
  }
]

const testList: string[] = [
  '/dashboard',
  '/dashboard/analysis',
  '/dashboard/workplace',
  'external-link',
  'https://element-plus-admin-doc.cn/',
  '/guide',
  '/guide/index',
  '/components',
  '/components/form',
  '/components/form/default-form',
  '/components/form/use-form',
  '/components/form/ref-form',
  '/components/table',
  '/components/table/default-table',
  '/components/table/use-table',
  '/components/table/tree-table',
  '/components/table/table-image-preview',
  '/components/table/table-video-preview',
  '/components/table/ref-table',
  '/components/table/card-table',
  '/components/editor-demo',
  '/components/editor-demo/editor',
  '/components/editor-demo/json-editor',
  '/components/search',
  '/components/descriptions',
  '/components/image-viewer',
  '/components/dialog',
  '/components/icon',
  '/components/iconPicker',
  '/components/echart',
  '/components/count-to',
  '/components/qrcode',
  '/components/highlight',
  '/components/infotip',
  '/components/input-password',
  '/components/waterfall',
  '/components/image-cropping',
  '/components/video-player',
  'function',
  '/function/multiple-tabs',
  '/function/multiple-tabs-demo/:id',
  '/function/request',
  '/function/test',
  '/hooks',
  '/hooks/useWatermark',
  '/hooks/useTagsView',
  '/hooks/useValidator',
  '/hooks/useCrudSchemas',
  '/hooks/useClipboard',
  '/hooks/useNetwork',
  '/level',
  '/level/menu1',
  '/level/menu1/menu1-1',
  '/level/menu1/menu1-1/menu1-1-1',
  '/level/menu1/menu1-2',
  '/level/menu2',
  '/example',
  '/example/example-dialog',
  '/example/example-page',
  '/example/example-add',
  '/example/example-edit',
  '/example/example-detail',
  '/authorization',
  '/authorization/department',
  '/authorization/user',
  '/authorization/role',
  '/authorization/menu',
  '/error',
  '/error/404-demo',
  '/error/403-demo',
  '/error/500-demo'
]

const List: any[] = []

const roleNames = ['超级管理员', '管理员', '普通用户', '游客']
const menus = [
  [
    {
      path: '/dashboard',
      component: '#',
      redirect: '/dashboard/analysis',
      name: 'Dashboard',
      status: faker.number.int({ min: 0, max: 1 }),
      id: 1,
      meta: {
        title: '首页',
        icon: 'ant-design:dashboard-filled',
        alwaysShow: true
      },
      children: [
        {
          path: 'analysis',
          component: 'views/Dashboard/Analysis',
          name: 'Analysis',
          status: faker.number.int({ min: 0, max: 1 }),
          id: 2,
          meta: {
            title: '分析页',
            noCache: true
          }
        },
        {
          path: 'workplace',
          component: 'views/Dashboard/Workplace',
          name: 'Workplace',
          status: faker.number.int({ min: 0, max: 1 }),
          id: 3,
          meta: {
            title: '工作台',
            noCache: true
          }
        }
      ]
    },
    {
      path: '/external-link',
      component: '#',
      meta: {
        title: '文档',
        icon: 'clarity:document-solid'
      },
      name: 'ExternalLink',
      status: faker.number.int({ min: 0, max: 1 }),
      id: 4,
      children: [
        {
          path: 'https://element-plus-admin-doc.cn/',
          name: 'DocumentLink',
          status: faker.number.int({ min: 0, max: 1 }),
          id: 5,
          meta: {
            title: '文档'
          }
        }
      ]
    },
    {
      path: '/level',
      component: '#',
      redirect: '/level/menu1/menu1-1/menu1-1-1',
      name: 'Level',
      status: faker.number.int({ min: 0, max: 1 }),
      id: 6,
      meta: {
        title: '菜单',
        icon: 'carbon:skill-level-advanced'
      },
      children: [
        {
          path: 'menu1',
          name: 'Menu1',
          component: '##',
          status: faker.number.int({ min: 0, max: 1 }),
          id: 7,
          redirect: '/level/menu1/menu1-1/menu1-1-1',
          meta: {
            title: '菜单1'
          },
          children: [
            {
              path: 'menu1-1',
              name: 'Menu11',
              component: '##',
              status: faker.number.int({ min: 0, max: 1 }),
              id: 8,
              redirect: '/level/menu1/menu1-1/menu1-1-1',
              meta: {
                title: '菜单1-1',
                alwaysShow: true
              },
              children: [
                {
                  path: 'menu1-1-1',
                  name: 'Menu111',
                  component: 'views/Level/Menu111',
                  status: faker.number.int({ min: 0, max: 1 }),
                  id: 9,
                  permission: ['edit', 'add', 'delete'],
                  meta: {
                    title: '菜单1-1-1',
                    permission: ['edit', 'add', 'delete']
                  }
                }
              ]
            },
            {
              path: 'menu1-2',
              name: 'Menu12',
              component: 'views/Level/Menu12',
              status: faker.number.int({ min: 0, max: 1 }),
              id: 10,
              permission: ['edit', 'add', 'delete'],
              meta: {
                title: '菜单1-2',
                permission: ['edit', 'add', 'delete']
              }
            }
          ]
        },
        {
          path: 'menu2',
          name: 'Menu2Demo',
          component: 'views/Level/Menu2',
          status: faker.number.int({ min: 0, max: 1 }),
          id: 11,
          permission: ['edit', 'add', 'delete'],
          meta: {
            title: '菜单2',
            permission: ['edit', 'add', 'delete']
          }
        }
      ]
    },
    {
      path: '/example',
      component: '#',
      redirect: '/example/example-dialog',
      name: 'Example',
      status: faker.number.int({ min: 0, max: 1 }),
      id: 12,
      meta: {
        title: '综合示例',
        icon: 'ep:management',
        alwaysShow: true
      },
      children: [
        {
          path: 'example-dialog',
          component: 'views/Example/Dialog/ExampleDialog',
          name: 'ExampleDialog',
          status: faker.number.int({ min: 0, max: 1 }),
          id: 13,
          permission: ['edit', 'add', 'delete'],
          meta: {
            title: '综合示例-弹窗',
            permission: ['edit', 'add', 'delete']
          }
        },
        {
          path: 'example-page',
          component: 'views/Example/Page/ExamplePage',
          name: 'ExamplePage',
          status: faker.number.int({ min: 0, max: 1 }),
          id: 14,
          permission: ['edit', 'add', 'delete'],
          meta: {
            title: '综合示例-页面',
            permission: ['edit', 'add', 'delete']
          }
        },
        {
          path: 'example-add',
          component: 'views/Example/Page/ExampleAdd',
          name: 'ExampleAdd',
          status: faker.number.int({ min: 0, max: 1 }),
          id: 15,
          permission: ['edit', 'add', 'delete'],
          meta: {
            title: '综合示例-新增',
            noTagsView: true,
            noCache: true,
            hidden: true,
            showMainRoute: true,
            activeMenu: '/example/example-page',
            permission: ['edit', 'add', 'delete']
          }
        },
        {
          path: 'example-edit',
          component: 'views/Example/Page/ExampleEdit',
          name: 'ExampleEdit',
          status: faker.number.int({ min: 0, max: 1 }),
          id: 16,
          permission: ['edit', 'add', 'delete'],
          meta: {
            title: '综合示例-编辑',
            noTagsView: true,
            noCache: true,
            hidden: true,
            showMainRoute: true,
            activeMenu: '/example/example-page',
            permission: ['edit', 'add', 'delete']
          }
        },
        {
          path: 'example-detail',
          component: 'views/Example/Page/ExampleDetail',
          name: 'ExampleDetail',
          status: faker.number.int({ min: 0, max: 1 }),
          id: 17,
          permission: ['edit', 'add', 'delete'],
          meta: {
            title: '综合示例-详情',
            noTagsView: true,
            noCache: true,
            hidden: true,
            showMainRoute: true,
            activeMenu: '/example/example-page',
            permission: ['edit', 'add', 'delete']
          }
        }
      ]
    }
  ],
  [
    {
      path: '/dashboard',
      component: '#',
      redirect: '/dashboard/analysis',
      name: 'Dashboard',
      status: faker.number.int({ min: 0, max: 1 }),
      id: 1,
      meta: {
        title: '首页',
        icon: 'ant-design:dashboard-filled',
        alwaysShow: true
      },
      children: [
        {
          path: 'analysis',
          component: 'views/Dashboard/Analysis',
          name: 'Analysis',
          status: faker.number.int({ min: 0, max: 1 }),
          id: 2,
          meta: {
            title: '分析页',
            noCache: true
          }
        },
        {
          path: 'workplace',
          component: 'views/Dashboard/Workplace',
          name: 'Workplace',
          status: faker.number.int({ min: 0, max: 1 }),
          id: 3,
          meta: {
            title: '工作台',
            noCache: true
          }
        }
      ]
    }
  ],
  [
    {
      path: '/external-link',
      component: '#',
      meta: {
        title: '文档',
        icon: 'clarity:document-solid'
      },
      name: 'ExternalLink',
      status: faker.number.int({ min: 0, max: 1 }),
      id: 4,
      children: [
        {
          path: 'https://element-plus-admin-doc.cn/',
          name: 'DocumentLink',
          status: faker.number.int({ min: 0, max: 1 }),
          id: 5,
          meta: {
            title: '文档'
          }
        }
      ]
    },
    {
      path: '/level',
      component: '#',
      redirect: '/level/menu1/menu1-1/menu1-1-1',
      name: 'Level',
      status: faker.number.int({ min: 0, max: 1 }),
      id: 6,
      meta: {
        title: '菜单',
        icon: 'carbon:skill-level-advanced'
      },
      children: [
        {
          path: 'menu1',
          name: 'Menu1',
          component: '##',
          status: faker.number.int({ min: 0, max: 1 }),
          id: 7,
          redirect: '/level/menu1/menu1-1/menu1-1-1',
          meta: {
            title: '菜单1'
          },
          children: [
            {
              path: 'menu1-1',
              name: 'Menu11',
              component: '##',
              status: faker.number.int({ min: 0, max: 1 }),
              id: 8,
              redirect: '/level/menu1/menu1-1/menu1-1-1',
              meta: {
                title: '菜单1-1',
                alwaysShow: true
              },
              children: [
                {
                  path: 'menu1-1-1',
                  name: 'Menu111',
                  component: 'views/Level/Menu111',
                  status: faker.number.int({ min: 0, max: 1 }),
                  id: 9,
                  permission: ['edit', 'add', 'delete'],
                  meta: {
                    title: '菜单1-1-1',
                    permission: ['edit', 'add', 'delete']
                  }
                }
              ]
            },
            {
              path: 'menu1-2',
              name: 'Menu12',
              component: 'views/Level/Menu12',
              status: faker.number.int({ min: 0, max: 1 }),
              id: 10,
              permission: ['edit', 'add', 'delete'],
              meta: {
                title: '菜单1-2',
                permission: ['edit', 'add', 'delete']
              }
            }
          ]
        },
        {
          path: 'menu2',
          name: 'Menu2Demo',
          component: 'views/Level/Menu2',
          status: faker.number.int({ min: 0, max: 1 }),
          id: 11,
          permission: ['edit', 'add', 'delete'],
          meta: {
            title: '菜单2',
            permission: ['edit', 'add', 'delete']
          }
        }
      ]
    }
  ],
  [
    {
      path: '/example',
      component: '#',
      redirect: '/example/example-dialog',
      name: 'Example',
      status: faker.number.int({ min: 0, max: 1 }),
      id: 12,
      meta: {
        title: '综合示例',
        icon: 'ep:management',
        alwaysShow: true
      },
      children: [
        {
          path: 'example-detail',
          component: 'views/Example/Page/ExampleDetail',
          name: 'ExampleDetail',
          status: faker.number.int({ min: 0, max: 1 }),
          id: 17,
          permission: ['edit', 'add', 'delete'],
          meta: {
            title: '综合示例-详情',
            noTagsView: true,
            noCache: true,
            hidden: true,
            showMainRoute: true,
            activeMenu: '/example/example-page',
            permission: ['edit', 'add', 'delete']
          }
        }
      ]
    }
  ]
]

for (let i = 0; i < 4; i++) {
  List.push({
    id: toAnyString(),
    // timestamp: +Mock.Random.date('T'),
    roleName: roleNames[i],
    role: faker.lorem.sentence(1),
    status: faker.number.int({ min: 0, max: 1 }),
    createTime: faker.date.anytime(),
    remark: faker.lorem.sentence(),
    menu: menus[i]
  })
}

export default [
  // 列表接口
  {
    url: '/mock/role/list',
    method: 'get',
    timeout,
    response: () => {
      return {
        code: SUCCESS_CODE,
        data: adminList
      }
    }
  },
  {
    url: '/mock/role/table',
    method: 'get',
    timeout,
    response: () => {
      return {
        code: SUCCESS_CODE,
        data: {
          list: List,
          total: 4
        }
      }
    }
  },
  // 列表接口
  {
    url: '/mock/role/list2',
    method: 'get',
    timeout,
    response: () => {
      return {
        code: SUCCESS_CODE,
        data: testList
      }
    }
  },
  {
    url: '/mock/role/table',
    method: 'get',
    timeout,
    response: () => {
      return {
        code: SUCCESS_CODE,
        data: {
          list: List,
          total: 4
        }
      }
    }
  }
]
