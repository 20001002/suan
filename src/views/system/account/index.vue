<script setup lang="tsx">
import { h, ref, unref, reactive, onMounted, watch } from 'vue'
import { ContentWrap } from '@/components/ContentWrap'
import { Icon } from '@/components/Icon'
import { Dialog } from '@/components/Dialog'
import { Table, TableColumn, TableSlotDefault } from '@/components/Table'
import { Descriptions, DescriptionsSchema } from '@/components/Descriptions'
import { codeToText } from 'element-china-area-data'
import {
  ElRow,
  ElCol,
  ElButtonGroup,
  ElButton,
  ElInput,
  ElSpace,
  ElDivider,
  ElDrawer,
  ElMessageBox,
  ElPopover,
  ElCheckbox,
  ElImage,
  ElLink,
  ElText
} from 'element-plus'
import moment from 'moment'
import { useIcon } from '@/hooks/web/useIcon'
import { useTable } from '@/hooks/web/useTable'
import accountForm from './form.vue'
import type { AccountType } from '@/api/system/account/types'
import type { UserType } from '@/api/system/user/types'
import {
  getAccountPage,
  saveAccount,
  updateAccount,
  delAccount,
  batchDeleteAccount,
  resetPassword
} from '@/api/system/account/index'
import { getUserApi } from '@/api/system/user/index'
/**图标**/
const addIcon = useIcon({ icon: 'uil:plus' })
const searchIcon = useIcon({ icon: 'uil:search' })
const gridsIcon = useIcon({ icon: 'uil:grids' })
const batchDeleteIcon = useIcon({ icon: 'uil:trash-alt' })
const deleteIcon = useIcon({ icon: 'uil:trash' })
const refreshIcon = useIcon({ icon: 'uil:refresh' })
const edithIcon = useIcon({ icon: 'uil:edit' })
const passwordIcon = useIcon({ icon: 'tdesign:user-password' })
/**数据**/
const columns = reactive<TableColumn[]>([
  {
    type: 'selection',
    field: 'selection',
    disabled: true
  },
  {
    field: 'id',
    label: '序号',
    type: 'index',
    align: 'center',
    headerAlign: 'center'
  },
  {
    field: 'nickname',
    label: '昵称',
    width: 180,
    slots: {
      default: (data) => {
        return (
          <ElLink
            onClick={async () => {
              await getUserApi({ id: data.row.uid }).then((res) => {
                userDetail.value = res.result
              })
              dialogVisible.value = !dialogVisible.value
            }}
          >
            {data.row.nickname}
            {/* <Icon size={18} color={'green'} icon={'ep:view'}></Icon> */}
          </ElLink>
        )
      }
    }
  },
  {
    field: 'sex',
    label: '性别',
    width: 60,
    align: 'center',
    headerAlign: 'center',
    slots: {
      default: (data) => {
        return (
          <Icon
            size={26}
            color={data.row.sex == 1 ? 'red' : 'green'}
            icon={data.row.sex == 1 ? 'ep:male' : 'ep:female'}
          ></Icon>
        )
      }
    }
  },
  {
    field: 'code',
    label: '账号',
    width: 220
  },
  {
    field: 'avatar',
    label: '头像',
    width: 100,
    align: 'center',
    headerAlign: 'center',
    slots: {
      default: (data) => {
        return (
          <ElImage
            style="width: 32px; height: 32px"
            zoom-rate="1.2"
            max-scale="7"
            min-scale="0.2"
            preview-teleported={true}
            preview-src-list={[data.row.avatar]}
            initial-index="1"
            fit="fill"
            src={data.row.avatar}
          ></ElImage>
        )
      }
    }
  },
  {
    field: 'area_path',
    label: '地区',
    slots: {
      default: (data) => {
        return (
          <ElText>
            {data.row.area_path
              ? codeToText[data.row.area_path[0]] +
                ',' +
                codeToText[data.row.area_path[1]] +
                ',' +
                codeToText[data.row.area_path[2]]
              : ''}
          </ElText>
        )
      }
    }
  },
  // {
  //   field: 'platform',
  //   label: '平台',
  //   width: 120,
  //   align: 'center',
  //   headerAlign: 'center'
  // },
  {
    field: 'creation_time',
    label: '注册时间',
    width: 170,
    align: 'center',
    headerAlign: 'center',
    slots: {
      default: (data) => {
        return (
          <ElText>{moment(new Date(data.row.creation_time * 1000)).format('YYYY-MM-DD')}</ElText>
        )
      }
    }
  },
  {
    field: 'expire_date',
    label: '到期日期',
    width: 170,
    align: 'center',
    headerAlign: 'center',
    slots: {
      default: (data) => {
        if (data.row.expire_date == 0) {
          return <ElText></ElText>
        }
        return (
          <ElText style="color:red">
            {moment(new Date(data.row.expire_date)).format('YYYY-MM-DD')}
          </ElText>
        )
      }
    }
  },
  {
    field: 'status',
    label: '状态',
    width: 120,
    align: 'center',
    headerAlign: 'center',
    fixed: 'right',
    slots: {
      default: (data) => {
        switch (data.row.status.toString()) {
          case '1':
            return (
              <ElText tag="b" type="success">
                启用
              </ElText>
            )
          case '2':
            return (
              <ElText tag="b" type="danger">
                停用
              </ElText>
            )
          case '3':
            return (
              <ElText tag="b" type="warning">
                锁定
              </ElText>
            )
          default:
            return null
        }
      }
    }
  },
  {
    field: 'oper',
    label: '操作',
    disabled: true,
    align: 'center',
    headerAlign: 'center',
    width: 180,
    fixed: 'right',
    slots: {
      default: (data) => {
        return (
          <ElButtonGroup>
            <ElButton
              disabled={!(data.row.isReset == undefined || data.row.isReset == false)}
              type="primary"
              icon={passwordIcon}
              onClick={() => methods.password(data.row)}
            ></ElButton>
            <ElButton type="success" icon={edithIcon} onClick={() => methods.edit(data)}></ElButton>
            <ElButton type="danger" icon={deleteIcon} onClick={() => methods.del(data)}></ElButton>
          </ElButtonGroup>
        )
      }
    }
  }
])

const userSchema = reactive<DescriptionsSchema[]>([
  {
    field: 'name',
    label: '名称',
    slots: {
      default: (data) => {
        return (
          <ElText class="mx-1">
            {data.name}
            <Icon
              size={18}
              color={data.sex == 1 ? 'red' : 'green'}
              icon={data.sex == 1 ? 'ep:male' : 'ep:female'}
            ></Icon>
          </ElText>
        )
      }
    }
  },
  // {
  //   field: 'code',
  //   label: '编码'
  // },
  {
    field: 'phone',
    label: '手机号'
  },
  {
    field: 'email',
    label: '电子邮箱'
  },
  {
    field: 'id_card',
    label: '身份证'
  },
  {
    field: 'age',
    label: '年龄'
  },
  {
    field: 'birthday',
    label: '生日'
  },
  // {
  //   field: 'veracity',
  //   label: '实名认证'
  // },
  {
    field: 'remark',
    label: '备注'
  }
])
const item = ref({} as Partial<AccountType>)
const userDetail = ref({} as Partial<UserType>)
const keywords = ref('')
let data = ref([])
const formDrawerShow = ref(false)
const spacer = h(ElDivider, { direction: 'vertical' })
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)
const tableHeight = ref(600)
const dialogVisible = ref(false)
const { tableRegister, tableMethods } = useTable()
/**事件**/
const methods = {
  password: async (row) => {
    await ElMessageBox.confirm('是否重置所选用户密码', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(async () => {
      row.isReset = true
      resetPassword({ id: row.id }).then((res) => {
        if (res && res.code == '000000') {
          ElMessageBox.alert('新密码：' + res.result.password, '重置后的密码', {
            confirmButtonText: '确认'
          })
          row.isReset = false
        }
      })
    })
  },
  add: () => {
    formDrawerShow.value = true
    item.value = {
      id: '',
      code: '',
      sex: 1,
      status: '1',
      type: 'authorization_code',
      nickname: '',
      remark: ''
    }
  },
  edit: (data: TableSlotDefault) => {
    formDrawerShow.value = true
    item.value = JSON.parse(JSON.stringify(data.row))
  },
  del: async (data: TableSlotDefault) => {
    await ElMessageBox.confirm('是否删除所选中数据', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(async () => {
      await delAccount(data.row.id).then(() => {
        methods.refresh()
      })
    })
  },
  batchDelete: async () => {
    let ids = ref([] as string[])
    await tableMethods.getSelectionRows().then((res) => {
      res.forEach((element) => {
        ids.value?.push(element.id)
      })
    })
    await ElMessageBox.confirm('是否删除所选中数据', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(async () => {
      await batchDeleteAccount(ids.value).then(() => {
        methods.refresh()
      })
    })
  },
  confirmDel: async () => {
    await delAccount(item.value.id).then(() => {
      methods.refresh()
    })
  },
  formConfirm: async () => {
    if (item.value.id) {
      await updateAccount(item.value).then(() => {
        methods.refresh()
        formDrawerShow.value = false
      })
    } else {
      await saveAccount(item.value).then((res) => {
        if (res.code == '000000') {
          ElMessageBox.alert('密码：' + res.result.password, '用户密码请妥善保管', {
            confirmButtonText: 'OK',
            callback: () => {
              methods.refresh()
              formDrawerShow.value = false
            }
          })
        }
      })
    }
  },
  initHeight: async () => {
    tableHeight.value =
      (window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight) -
      320
  },
  search: async () => {
    await getAccountPage({
      search_count: true,
      keyword: keywords.value,
      page_size: pageSize.value,
      page_num: currentPage.value
    }).then((res) => {
      data.value = res.result.items
      total.value = res.result.total
    })
  },
  refresh: async () => {
    methods.search()
  }
}
watch(
  () => currentPage.value,
  () => {
    methods.search()
  }
)
watch(
  () => pageSize.value,
  () => {
    // 当前页不为1时，修改页数后会导致多次调用getList方法
    if (unref(currentPage) === 1) {
      methods.search()
    } else {
      currentPage.value = 1
      methods.search()
    }
  }
)
onMounted(async () => {
  await methods.initHeight()
  window.onresize = async () => {
    return (async () => {
      await methods.initHeight()
    })()
  }
  methods.search()
})
</script>
<template>
  <ContentWrap>
    <el-row :gutter="20" style="padding-bottom: 10px">
      <el-col :span="12">
        <el-button-group size="large">
          <el-button type="success" :icon="addIcon" @click="methods.add" />
          <el-button type="danger" :icon="batchDeleteIcon" @click="methods.batchDelete" />
          <el-button type="primary" :icon="refreshIcon" @click="methods.refresh" />
        </el-button-group>
      </el-col>
      <el-col :span="12">
        <el-input
          size="large"
          clearable
          v-model="keywords"
          placeholder="昵称/编码"
          class="input-with-select"
        >
          <template #append>
            <el-space wrap :spacer="spacer">
              <el-button :icon="searchIcon" @click="methods.search" />
              <el-popover
                placement="bottom"
                title="列"
                :width="100"
                trigger="hover"
                content="this is content, this is content, this is content"
              >
                <template #reference>
                  <el-button type="primary" :icon="gridsIcon" />
                </template>
                <el-checkbox
                  :width="200"
                  v-for="col in columns"
                  :checked="!col.hidden"
                  @change="col.hidden = !col.hidden"
                  :key="col.id"
                  :label="col.label"
                  v-show="!col.disabled"
                  size="large"
                />
              </el-popover>
            </el-space>
          </template>
        </el-input>
      </el-col>
    </el-row>
    <Table
      row-key="id"
      :columns="columns"
      :height="tableHeight"
      stripe
      :data="data"
      v-model:pageSize="pageSize"
      v-model:currentPage="currentPage"
      :pagination="{
        total: total
      }"
      @register="tableRegister"
    />
  </ContentWrap>
  <el-drawer v-model="formDrawerShow" title="表单详情" direction="rtl">
    <template #default>
      <div><account-form v-model="item" /></div>
    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="formDrawerShow = false">取消</el-button>
        <el-button type="primary" @click="methods.formConfirm">确认</el-button>
      </div>
    </template>
  </el-drawer>
  <Dialog v-model="dialogVisible" title="用户详情">
    <Descriptions :data="userDetail" :schema="userSchema" />
    <template #footer>
      <el-button @click="dialogVisible = false">关闭</el-button>
    </template>
  </Dialog>
</template>
