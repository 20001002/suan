<script setup lang="tsx">
import { reactive, ref, watch, onMounted } from 'vue'
import { Form, FormSchema } from '@/components/Form'
import { useI18n } from '@/hooks/web/useI18n'
import { ElCheckbox, ElLink } from 'element-plus'
import { useForm } from '@/hooks/web/useForm'
import { loginApi, tokenApi, codeApi, getCurrentPermission, getUserInfoApi } from '@/api/login'
import { useAppStore } from '@/store/modules/app'
import { usePermissionStore } from '@/store/modules/permission'
import { useUserStore } from '@/store/modules/user'

import { useRouter } from 'vue-router'
import type { RouteLocationNormalizedLoaded, RouteRecordRaw } from 'vue-router'
import { UserType } from '@/api/login/types'
import { useValidator } from '@/hooks/web/useValidator'
import { Icon } from '@/components/Icon'
import { BaseButton } from '@/components/Button'
import { toAnyString } from '@/utils'
import { useRoute } from 'vue-router'

const { required } = useValidator()

const emit = defineEmits(['to-register'])

const appStore = useAppStore()

const userStore = useUserStore()

const permissionStore = usePermissionStore()

const { currentRoute, addRoute, push } = useRouter()

const { t } = useI18n()

const rules = {
  username: [required()],
  password: [required()]
}

const schema = reactive<FormSchema[]>([
  {
    field: 'title',
    colProps: {
      span: 24
    },
    formItemProps: {
      slots: {
        default: () => {
          return (
            <>
              <div class="flex flex-col items-center w-full">
              <h2 style="margin-bottom:4px;margin-top:0;" class="text-2xl font-bold text-center w-full">{t('login.login')}</h2>
              <h7 style="margin-top:4px;margin-bottom:0;" class="text-center text-base text-gray-400 mt-2">{t('login.loginText')}</h7>
              </div>
            </>
          )
        }
      }
    }
  },
  {
    field: 'username',
    // label: t('login.username'),
    // value: 'admin',
    component: 'Input',
    colProps: {
      span: 24
    },
    componentProps: {
      placeholder: t('login.usernamePlaceholder')
    }
  },
  {
    field: 'password',
    // label: t('login.password'),
    // value: 'admin',
    component: 'InputPassword',
    colProps: {
      span: 24
    },
    componentProps: {
      style: {
        width: '100%'
      },
      placeholder: t('login.passwordPlaceholder')
    }
  },
  // {
  //   field: 'tool',
  //   colProps: {
  //     span: 24
  //   },
  //   formItemProps: {
  //     slots: {
  //       default: () => {
  //         return (
  //           <>
  //             <div class="flex justify-between items-center w-[100%]">
  //               <ElCheckbox v-model={remember.value} label={t('login.remember')} size="small" />
  //               <ElLink type="primary" underline={false}>
  //                 {t('login.forgetPassword')}
  //               </ElLink>
  //             </div>
  //           </>
  //         )
  //       }
  //     }
  //   }
  // },
  {
    field: 'login',
    colProps: {
      span: 24
    },
    formItemProps: {
      slots: {
        default: () => {
          return (
            <>
              <div class="flex justify-between items-center w-[100%]">
                <ElCheckbox v-model={remember.value} label={t('login.remember')} size="small" />
                <ElLink type="primary" underline={false}>
                  {t('login.forgetPassword')}
                </ElLink>
              </div>
              <div class="w-[100%]">
                <BaseButton
                  loading={loading.value}
                  type="primary"
                  class="w-[100%]"
                  onClick={signIn}
                >
                  {t('login.login')}
                </BaseButton>
              </div>
              <div class="w-full mt-4 text-center text-gray-500 text-sm">
                <span>您还没有账号？</span>
                <BaseButton type="text" class="ml-1 text-primary" onClick={toRegister}>
                  注册账号
                </BaseButton>
              </div>
              {/* <div class="w-[100%] mt-15px">
                <BaseButton class="w-[100%]" onClick={toRegister}>
                  注册
                </BaseButton>
              </div> */}
            </>
          )
        }
      }
    }
  },
  // {
  //   field: 'other',
  //   component: 'Divider',
  //   label: t('login.otherLogin'),
  //   componentProps: {
  //     contentPosition: 'center'
  //   }
  // }
  // {
  //   field: 'otherIcon',
  //   colProps: {
  //     span: 24
  //   },
  //   formItemProps: {
  //     slots: {
  //       default: () => {
  //         return (
  //           <>
  //             <div class="flex justify-between w-[100%]">
  //               <Icon
  //                 icon="ant-design:github-filled"
  //                 size={iconSize}
  //                 class="cursor-pointer ant-icon"
  //                 color={iconColor}
  //                 hoverColor={hoverColor}
  //               />
  //               <Icon
  //                 icon="ant-design:wechat-filled"
  //                 size={iconSize}
  //                 class="cursor-pointer ant-icon"
  //                 color={iconColor}
  //                 hoverColor={hoverColor}
  //               />
  //               <Icon
  //                 icon="ant-design:alipay-circle-filled"
  //                 size={iconSize}
  //                 color={iconColor}
  //                 hoverColor={hoverColor}
  //                 class="cursor-pointer ant-icon"
  //               />
  //               <Icon
  //                 icon="ant-design:weibo-circle-filled"
  //                 size={iconSize}
  //                 color={iconColor}
  //                 hoverColor={hoverColor}
  //                 class="cursor-pointer ant-icon"
  //               />
  //             </div>
  //           </>
  //         )
  //       }
  //     }
  //   }
  // }
])

const iconSize = 30

const remember = ref(false)

const { formRegister, formMethods } = useForm()
const { getFormData, getElFormExpose } = formMethods

const loading = ref(false)

const iconColor = '#999'

const hoverColor = 'var(--el-color-primary)'

const redirect = ref<string>('')

watch(
  () => currentRoute.value,
  (route: RouteLocationNormalizedLoaded) => {
    redirect.value = route?.query?.redirect as string
  },
  {
    immediate: true
  }
)

// 登录
const signIn = async () => {
  localStorage.clear()
  sessionStorage.clear()
  const formRef = await getElFormExpose()
  formRef?.validate(async (isValid) => {
    if (isValid) {
      loading.value = true
      const formData = await getFormData<UserType>()
      try {
        formData.response_type = 'code'
        formData.client_id = 'messaging-client'
        formData.redirect_uri = 'http://localhost:8082/login'
        formData.scope = 'openid message.read'
        const res = await loginApi(formData)
        if (res.code == '000000') {
          const codeRes = await codeApi({
            response_type: 'code',
            client_id: 'messaging-client',
            redirect_uri: 'http://127.0.0.1:4000/login',
            scope: 'openid message.read message.write',
            state: toAnyString()
          })
          if (codeRes.code == '000000') {
            const tokenRes = await tokenApi({
              grant_type: 'authorization_code',
              client_id: 'messaging-client',
              client_secret: '123456',
              code: codeRes.result.code,
              state: codeRes.result.state,
              scope: 'openid message.read message.write',
              redirect_uri: 'http://127.0.0.1:4000/login'
            })
            if (tokenRes.code == '000000') {
              userStore.setToken(tokenRes.result.token_type + ' ' + tokenRes.result.access_token)
              getUserInfoApi().then((userInfo) => {
                userStore.setUserInfo(userInfo.result)
                // 是否使用动态路由
                if (appStore.getDynamicRouter) {
                  getRole()
                } else {
                  permissionStore.generateRoutes('static').catch(() => {})
                  permissionStore.getAddRouters.forEach((route) => {
                    addRoute(route as RouteRecordRaw) // 动态添加可访问路由表
                  })
                  permissionStore.setIsAddRouters(true)
                  push({ path: redirect.value || permissionStore.addRouters[0].path })
                }
              })
            }
          }
        }
        // if (res) {
        //   userStore.setUserInfo(res.data)
        //   // 是否使用动态路由
        //   if (appStore.getDynamicRouter) {
        //     getRole()
        //   } else {
        //     await permissionStore.generateRoutes('static').catch(() => {})
        //     permissionStore.getAddRouters.forEach((route) => {
        //       addRoute(route as RouteRecordRaw) // 动态添加可访问路由表
        //     })
        //     permissionStore.setIsAddRouters(true)
        //     push({ path: redirect.value || permissionStore.addRouters[0].path })
        //   }
        // }
      } finally {
        loading.value = false
      }
    }
  })
}

// 获取角色信息
const getRole = async () => {
  const params = {
    type: 'VUE3-TS-ELEMENT-PLUS'
  }
  const res = await getCurrentPermission(params)
  if (res) {
    const routers = res.result || []
    userStore.setRoleRouters(routers)
    appStore.getDynamicRouter && appStore.getServerDynamicRouter
      ? await permissionStore.generateRoutes('server', routers).catch(() => {})
      : await permissionStore.generateRoutes('frontEnd', routers).catch(() => {})

    permissionStore.getAddRouters.forEach((route) => {
      addRoute(route as RouteRecordRaw) // 动态添加可访问路由表
    })
    permissionStore.setIsAddRouters(true)
    push({ path: redirect.value || permissionStore.addRouters[0].path })
  }
}

// 去注册页面
const toRegister = () => {
  emit('to-register')
}
</script>

<template>
  <Form
    :schema="schema"
    :rules="rules"
    label-position="top"
    hide-required-asterisk
    size="large"
    class="dark:(border-1 border-[var(--el-border-color)] border-solid)"
    @register="formRegister"
  />
</template>
