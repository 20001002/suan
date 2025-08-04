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
        path: '/bus',
        component: '#',
        redirect: '/bus/sub',
        name: 'bus',
        meta: {
          title: '总线管理',
          icon: 'ep:switch'
        },
        children: [
          {
            path: 'sub',
            name: 'bus-sub',
            component: 'views/bus/sub/index',
            meta: {
              title: '订阅维护',
              icon: 'ep:discount'
            }
          },
          {
            path: 'results',
            name: 'bus-results',
            component: 'views/notify/email/index',
            meta: {
              title: '执行结果',
              icon: 'ep:tickets'
            }
          },
          {
            path: 'monitor',
            name: 'bus-monitor',
            component: 'views/notify/email/index',
            meta: {
              title: '监听数据',
              icon: 'ep:set-up'
            }
          }
        ]
      },
      {
        path: '/task',
        component: '#',
        redirect: '/task/group',
        name: 'task',
        meta: {
          title: '任务调度',
          icon: 'ep:message-box'
        },
        children: [
          {
            path: 'group',
            name: 'aaaa-group',
            component: 'views/task/group/index',
            meta: {
              title: '分组维护',
              icon: 'ep:message'
            }
          },
          {
            path: 'job',
            name: 'aaaa-job',
            component: 'views/task/job/index',
            meta: {
              title: '作业维护',
              icon: 'ep:message'
            }
          },
          {
            path: 'trigger',
            name: 'aaaa-trigger',
            component: 'views/task/trigger/index',
            meta: {
              title: '任务维护',
              icon: 'ep:message'
            }
          },
          {
            path: 'record',
            name: 'aaaa-record',
            component: 'views/task/record/index',
            meta: {
              title: '执行记录',
              icon: 'ep:list'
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
  }
}

export default [
  {
    url: PREFIX + '/authority/router',
    method: 'get',
    timeout,
    response: () => {
      return page
    }
  }
] as MockMethod[]
