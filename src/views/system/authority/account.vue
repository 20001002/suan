<script setup lang="tsx">
import { h, ref, unref, reactive, onMounted, watch } from 'vue'
import { ContentWrap } from '@/components/ContentWrap'
import { Table, TableColumn, TableSlotDefault } from '@/components/Table'
import { Icon } from '@/components/Icon'
import {
  ElCard,
  ElRow,
  ElCol,
  ElButtonGroup,
  ElButton,
  ElInput,
  ElSpace,
  ElDivider,
  ElMessageBox,
  ElMessage,
  ElAutocomplete,
  ElText
} from 'element-plus'
import { useIcon } from '@/hooks/web/useIcon'
import { useTable } from '@/hooks/web/useTable'
import type { RoleType } from '@/api/system/role/types'
import type { AccountType } from '@/api/system/account/types'
import { getRolePagetApi } from '@/api/system/role/index'
import { updatePermission, getPermissionPage } from '@/api/system/permission/index'
import { getAuthorityAccount, delAuthority, saveAuthority } from '@/api/system/authority/index'
import { getAccountPage } from '@/api/system/account/index'
import _MessageBox from 'element-plus/es/components/message-box'
import { forEach } from 'lodash-es'
/**图标**/
const addIcon = useIcon({ icon: 'uil:plus' })
const searchIcon = useIcon({ icon: 'uil:search' })
const deleteIcon = useIcon({ icon: 'uil:trash' })
/**数据**/
const accountColumns = reactive<TableColumn[]>([
  {
    field: 'id',
    label: '序号',
    type: 'index',
    align: 'center',
    headerAlign: 'center'
  },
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
const roleKeywords = ref('')
const account = ref('')
const selectedAccount = ref({} as Partial<AccountType>)
let data = ref([])
const spacer = h(ElDivider, { direction: 'vertical' })
const currentPage = ref(1)
const pageSize = ref(10)
const { tableRegister, tableMethods } = useTable()
const roles = ref([])
const accounts = ref([])
const selectedRole = ref({} as Partial<RoleType>)
const tableHeight = ref(600)
/**事件**/
const methods = {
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
  search: async () => {},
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
  roleClick: async (row) => {
    selectedRole.value = row
    getAuthorityAccount({ role_id: row.id }).then((res) => {
      accounts.value = res.result
    })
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
  initHeight: async () => {
    tableHeight.value =
      (window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight) -
      270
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
  await methods.initHeight()
  window.onresize = async () => {
    return (async () => {
      await methods.initHeight()
    })()
  }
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
        <el-scrollbar :height="tableHeight">
          <el-card
            type="border-card"
            v-for="role in roles"
            :key="role.id"
            :style="{ 'margin-right': ' 4%', 'margin-bottom': '10px' }"
            :shadow="role.id == selectedRole.id ? 'always' : 'Hover'"
            @click="methods.roleClick(role)"
            >{{ role.name }}</el-card
          ></el-scrollbar
        >
      </el-col>
      <el-col :span="18">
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
        <Table
          row-key="id"
          :columns="accountColumns"
          :height="tableHeight"
          stripe
          :data="accounts"
        />
      </el-col>
    </el-row>
  </ContentWrap>
</template>
