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
  ElRadioGroup,
  ElRadioButton,
  ElText,
  ElSelect,
  ElOption
} from 'element-plus'
import { useIcon } from '@/hooks/web/useIcon'
import { useTable } from '@/hooks/web/useTable'
import type { MenuType } from '@/api/system/menu/types'
import type { RoleType } from '@/api/system/role/types'
import { getRolePagetApi } from '@/api/system/role/index'
import { updatePermission, updateApiPermission } from '@/api/system/permission/index'
import { delAuthority, getServiceList, getServicePath } from '@/api/system/authority/index'
import _MessageBox from 'element-plus/es/components/message-box'
import { forEach } from 'lodash-es'
import { color } from 'echarts'
/**图标**/
const addIcon = useIcon({ icon: 'uil:plus' })
const searchIcon = useIcon({ icon: 'uil:search' })
const deleteIcon = useIcon({ icon: 'uil:trash' })
/**数据**/
const apiColumns = reactive<TableColumn[]>([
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
    width: 220,
    align: 'center',
    headerAlign: 'center',
    slots: {
      default: (data) => {
        return (
          <ElRadioGroup
            v-model={data.row.status}
            onChange={(v) => {
              updateApiPermission({
                role_id: selectedRole.value.id,
                status: v,
                code: data.row.code
              })
            }}
          >
            <ElRadioButton label={'1'}>{'授权'}</ElRadioButton>
            <ElRadioButton label={'2'}>{'拒绝'}</ElRadioButton>
            <ElRadioButton label={'3'}>{'忽略'}</ElRadioButton>
          </ElRadioGroup>
        )
      }
    }
  }
])

const item = ref({} as Partial<MenuType>)
const roleKeywords = ref('')
let data = ref([])

const services = ref([])
const paths = ref([])

const selectedService = ref({})
const formDrawerShow = ref(false)
const spacer = h(ElDivider, { direction: 'vertical' })
const currentPage = ref(1)
const pageSize = ref(10)
const { tableRegister, tableMethods } = useTable()
const roles = ref([])
const selectedRole = ref({} as Partial<RoleType>)
const tableHeight = ref(600)
/**事件**/
const methods = {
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
      await delAuthority(selectedRole.value.id, data.row.id).then(() => {})
    })
  },
  search: async () => {},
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
  serviceChange: async (v) => {
    selectedService.value = v
    if (selectedRole.value.id) {
      getServicePath({ service_name: v, role_id: selectedRole.value.id }).then((res) => {
        if (res.code == '000000') {
          paths.value = res.result
        } else {
          paths.value = []
        }
      })
    }
  },
  roleClick: async (row) => {
    selectedRole.value = row
    getServicePath({ service_name: selectedService.value, role_id: selectedRole.value.id }).then(
      (res) => {
        if (res.code == '000000') {
          paths.value = res.result
        } else {
          paths.value = []
        }
      }
    )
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
  getServiceList().then((res) => {
    services.value = res.result
    selectedService.value = services.value[0].name
  })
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
            <el-select
              size="large"
              v-model="selectedService"
              filterable
              placeholder="请选择服务"
              style="width: 100%"
              @change="methods.serviceChange"
            >
              <el-option
                v-for="u in services"
                :key="u.name"
                :label="u.description"
                :value="u.name"
              />
            </el-select>
          </el-col>
        </el-row>
        <Table row-key="id" :columns="apiColumns" :height="tableHeight" stripe :data="paths" />
      </el-col>
    </el-row>
  </ContentWrap>
</template>
