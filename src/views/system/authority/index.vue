<script setup lang="tsx">
import { h, ref, unref, reactive, onMounted, watch } from 'vue'
import { ContentWrap } from '@/components/ContentWrap'
import { Table, TableColumn, TableSlotDefault } from '@/components/Table'
import { Icon } from '@/components/Icon'
import {
  ElCard,
  ElRow,
  ElCol,
  ElTabs,
  ElTabPane,
  ElCheckboxButton,
  ElButtonGroup,
  ElButton,
  ElInput,
  ElSpace,
  ElDivider,
  ElMessageBox,
  ElMessage,
  ElAutocomplete,
  ElBacktop,
  ElText,
  ElSelect,
  ElOption
} from 'element-plus'
import { useIcon } from '@/hooks/web/useIcon'
import { useTable } from '@/hooks/web/useTable'
import type { MenuType } from '@/api/system/menu/types'
import { getMenuPageApi } from '@/api/system/menu/index'
import type { RoleType } from '@/api/system/role/types'
import type { AccountType } from '@/api/system/account/types'
import { getRolePagetApi } from '@/api/system/role/index'
import { updatePermission, getPermissionPage } from '@/api/system/permission/index'
import {
  getAuthorityAccount,
  delAuthority,
  saveAuthority,
  getServiceList,
  getServicePath
} from '@/api/system/authority/index'
import { getAccountPage } from '@/api/system/account/index'
import _MessageBox from 'element-plus/es/components/message-box'
import { forEach } from 'lodash-es'
/**图标**/
const addIcon = useIcon({ icon: 'uil:plus' })
const searchIcon = useIcon({ icon: 'uil:search' })
const deleteIcon = useIcon({ icon: 'uil:trash' })
/**数据**/
const apiColumns = reactive<TableColumn[]>([
  {
    field: 'selection',
    label: '多选框',
    type: 'selection'
  },
  {
    field: 'id',
    label: '序号',
    type: 'index',
    align: 'center',
    headerAlign: 'center'
  },
  {
    field: 'method',
    label: '请求类型',
    width: 150
  },
  {
    field: 'path',
    label: '地址'
  },
  {
    field: 'status',
    label: '访问状态',
    width: 150
  }
])

const accountColumns = reactive<TableColumn[]>([
  {
    field: 'nickname',
    label: '昵称'
  },
  {
    field: 'code',
    label: '账号',
    width: 300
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
    width: 80,
    fixed: 'right',
    slots: {
      default: (data) => {
        return (
          <ElButtonGroup>
            <ElButton type="danger" icon={deleteIcon} onClick={() => methods.del(data)}></ElButton>
          </ElButtonGroup>
        )
      }
    }
  }
])
const menuColumns = reactive<TableColumn[]>([
  {
    field: 'selection',
    label: '多选框',
    type: 'selection'
  },
  {
    field: 'name',
    label: '名称',
    width: 150
  },
  {
    field: 'code',
    label: '编码',
    width: 300
  },
  {
    field: 'icon',
    label: '图标',
    align: 'center',
    headerAlign: 'center',
    width: 80,
    slots: {
      default: (data) => {
        return <Icon size={26} icon={data.row.icon ? data.row.icon : ''}></Icon>
      }
    }
  },
  {
    field: 'actions',
    label: '操作',
    disabled: true,
    headerAlign: 'center',
    slots: {
      default: (data) => {
        return (
          // <ElCheckboxGroup>
          //   {}
          // </ElCheckboxGroup>
          data.row.actions?.map((res) => (
            <ElCheckboxButton
              onChange={(data) => {}}
              checked={res.checked}
              label={res.name}
            ></ElCheckboxButton>
          ))
        )
      }
    }
  }
])

const activeName = ref('menu')
const item = ref({} as Partial<MenuType>)
const roleKeywords = ref('')
const keywords = ref('')
const account = ref('')
const selectedAccount = ref({} as Partial<AccountType>)
let data = ref([])

const services = ref([])
const paths = ref([])

const selectedService = ref({})
const formDrawerShow = ref(false)
const spacer = h(ElDivider, { direction: 'vertical' })
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)
const { tableRegister, tableMethods } = useTable()
const roles = ref([])
const accounts = ref([])
const selectedRole = ref({} as Partial<RoleType>)

/**事件**/
const methods = {
  add: () => {
    formDrawerShow.value = true
    item.value = { id: '', code: '', icon: 'ep:basketball', name: '', remark: '' }
  },
  rowAdd: (data: TableSlotDefault) => {
    formDrawerShow.value = true
    item.value = {
      id: '',
      parent_id: data.row.id,
      parent_name: data.row.name,
      code: '',
      icon: 'ep:basketball',
      name: '',
      remark: ''
    }
  },
  edit: (data: TableSlotDefault) => {
    formDrawerShow.value = true
    item.value = data.row
  },
  del: async (data: TableSlotDefault) => {
    await ElMessageBox.confirm('是否删除所选中数据', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(async () => {
      await delAuthority(selectedRole.value.id, data.row.id).then(() => {
        methods.tabChange()
      })
    })
  },
  search: async () => {
    await getMenuPageApi({
      keywords: keywords.value,
      parent_id: '1',
      page_size: pageSize.value,
      page_num: currentPage.value
    }).then((res) => {
      data.value = res.result.items
      total.value = res.result.total
    })
  },
  getAccounts: (queryString: string, cb: (arg: any) => void) => {
    console.log(queryString)
    getAccountPage({
      keyword: queryString,
      page_size: 100,
      page_num: 1
    }).then((res) => {
      cb(res.result.items)
    })
  },
  getRoles: async () => {
    await getRolePagetApi({
      search_count: true,
      keyword: roleKeywords.value,
      parent_id: '1',
      page_size: 20,
      page_num: 1
    }).then((res) => {
      roles.value = res.result.items
    })
  },
  selectAccount: (value) => {
    selectedAccount.value = value
  },
  addAccount: () => {
    if (selectedRole.value.id) {
      saveAuthority({ role_id: selectedRole.value.id, account_id: selectedAccount.value.id }).then(
        () => {
          methods.roleClick(selectedRole.value)
        }
      )
    } else {
      ElMessage('请点选左侧角色.')
    }
  },
  selectMenu: (d, r) => {
    // console.log(r)
    // r.isCheck = r.isCheck ? false : true
    // // methods.checkFun(r.children, r.isCheck)
    // methods.clearCheckFun(data.value, r.parent_id)
  },
  clearCheckFun(table, pid) {
    forEach(table, (element) => {
      if (pid == element.id) {
        element.isCheck = false
        tableMethods.toggleRowSelection(data.value, false)
        if (element.parent_id) {
          this.clearCheckFun(data, element.parent_id)
        }
      } else {
        if (element.children) {
          this.clearCheckFun(element.children, pid)
        }
      }
    })
  },
  refresh: async () => {
    methods.search()
  },
  tabChange: async () => {
    if (selectedRole.value.id) {
      await methods.roleClick(selectedRole.value)
    }
  },
  serviceChange: async (v) => {
    getServicePath({ service_name: v }).then((res) => {
      if (res.code == '000000') {
        paths.value = res.result
      } else {
        paths.value = []
      }
    })
  },
  roleClick: async (row) => {
    selectedRole.value = row
    if (activeName.value == 'menu') {
      tableMethods.clearSelection()
      getPermissionPage({ role_id: row.id, page_size: 1000, page_num: 1 }).then((res) => {
        forEach(data.value, (x) => {
          if (
            res.result.items.filter((y) => {
              return x.id == y.menu_id
            }).length > 0
          ) {
            tableMethods.toggleRowSelection(x, true)
          }
          methods.checkFun(x.children, res.result.items)
        })
      })
    }
    if (activeName.value == 'account') {
      getAuthorityAccount({ role_id: row.id }).then((res) => {
        accounts.value = res.result
      })
    }
    if (activeName.value == 'api') {
      getServiceList().then((res) => {
        services.value = res.result
      })
    }
  },
  checkFun(data, list) {
    data.forEach((x) => {
      if (
        list.filter((y) => {
          return x.id == y.menu_id
        }).length == 0
      ) {
        tableMethods.toggleRowSelection(x, false)
      }
      if (x.children.length > 0) {
        methods.checkFun(x.children, list)
      }
    })
  },
  save: () => {
    ElMessageBox.confirm('是否保存所选中数据', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(async () => {
      const menus = ref([])
      const res = await tableMethods.getSelectionRows()
      forEach(res, (x) => {
        menus.value.push({ id: x.id, actions: [] })
      })
      updatePermission({ role_id: selectedRole.value.id, menus: menus.value }).then(() => {
        ElMessage.success('保存完成')
      })
    })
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
  methods.search()
  methods.getRoles()
})
</script>
<template>
  <ContentWrap>
    <el-row>
      <el-col :span="6">
        <el-row style="padding-bottom: 10px">
          <el-col :span="23">
            <el-input
              clearable
              size="large"
              v-model="roleKeywords"
              placeholder="角色名称/编码"
              class="input-with-select"
            >
              <template #append>
                <el-space wrap :spacer="spacer">
                  <el-button :icon="searchIcon" @click="methods.getRoles" />
                </el-space>
              </template>
            </el-input> </el-col
        ></el-row>
        <el-card shadow="never" type="border-card" style="margin-right: 4%">
          <Table
            highlight-current-row
            :tableBodyStyle="{ height: '673px' }"
            :columns="[]"
            :data="roles"
            custom-content
            :card-wrap-style="{
              width: '345px',
              marginBottom: '15px'
            }"
          >
            <template #content="row">
              <div class="cursor-pointer" @click="methods.roleClick(row)">
                <el-row>
                  <el-col :span="12">
                    <div
                      class="mb-12px font-700 font-size-16px"
                      :style="{ color: row.id == selectedRole.id ? 'red' : 'black' }"
                      >{{ row.name }}</div
                    >
                  </el-col>
                  <el-col :span="12">
                    <div class="mb-12px font-700 font-size-16px">{{ row.code }}</div>
                  </el-col>
                </el-row>
                <div class="flex cursor-pointer">
                  <div>
                    <div class="line-clamp-3 font-size-12px">{{ row.remark }}</div>
                  </div>
                </div>
              </div>
            </template>
          </Table>
        </el-card>
      </el-col>
      <el-col :span="18">
        <el-tabs v-model="activeName" @tab-change="methods.tabChange" type="border-card">
          <el-tab-pane label="菜单" name="menu">
            <Table
              row-key="id"
              :columns="menuColumns"
              height="600px"
              stripe
              :data="data"
              :tree-props="{ children: 'children', hasChildren: 'has_children' }"
              v-model:pageSize="pageSize"
              v-model:currentPage="currentPage"
              @select="methods.selectMenu"
              :pagination="{
                total: total
              }"
              @register="tableRegister"
            />
          </el-tab-pane>
          <el-tab-pane label="账号" name="account">
            <el-row :gutter="20" style="padding-bottom: 10px">
              <el-col :span="24">
                <el-autocomplete
                  size="large"
                  v-model="account"
                  clearable
                  :debounce="500"
                  style="width: 100%"
                  value-key="nickname"
                  :fetch-suggestions="methods.getAccounts"
                  @select="methods.selectAccount"
                  placeholder="请选择要添加的用户"
                >
                  <template #suffix>
                    <el-button link :icon="addIcon" @click="methods.addAccount" />
                  </template>
                  <template #default="{ item }">
                    <div class="value">{{ item.nickname }}</div>
                  </template>
                </el-autocomplete>
              </el-col>
            </el-row>
            <Table row-key="id" :columns="accountColumns" height="600px" stripe :data="accounts"
          /></el-tab-pane>
        </el-tabs>
      </el-col>
    </el-row>
    <el-backtop
      v-show="activeName == 'menu'"
      style="width: 60px; height: 60px; background-color: green"
      :right="100"
      :visibility-height="0"
      :bottom="100"
      @click="methods.save"
      ><Icon color="white" :size="30" icon="tdesign:save"
    /></el-backtop>
  </ContentWrap>
</template>
