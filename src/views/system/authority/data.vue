<script setup lang="tsx">
import { h, ref, unref, reactive, onMounted, watch } from 'vue'
import { ContentWrap } from '@/components/ContentWrap'
import { Table, TableColumn, TableSlotDefault } from '@/components/Table'
import { Dialog } from '@/components/Dialog'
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
  ElSelect,
  ElOption,
  ElTransfer,
  ElRadioGroup,
  ElRadioButton
} from 'element-plus'
import { useIcon } from '@/hooks/web/useIcon'
import { useTable } from '@/hooks/web/useTable'
import type { MenuType } from '@/api/system/menu/types'
import type { RoleType } from '@/api/system/role/types'
import { getRolePagetApi } from '@/api/system/role/index'
import { updateDataPermission, getDataPermission } from '@/api/system/permission/index'
import { regionData, provinceList } from 'element-china-area-data'
import { delAuthority, getServiceList } from '@/api/system/authority/index'
import _MessageBox from 'element-plus/es/components/message-box'
import { forEach } from 'lodash-es'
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
    field: 'description',
    label: '名称',
    width: 150
  },
  {
    field: 'name',
    label: '编码',
    width: 150
  },
  {
    field: 'column',
    label: '授权',
    align: 'center',
    headerAlign: 'center',
    slots: {
      default: (data) => {
        return (
          <ElButtonGroup>
            {data.row.column?.map((res) => (
              <ElButton
                onClick={() => {
                  methods.authority(data.row, res)
                }}
              >
                {res.description + '【' + ((res.values ? res.values.length : 0) + '】项')}
              </ElButton>
            ))}
          </ElButtonGroup>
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
const selectValues = ref([])
const selectedService = ref({})
const selectedAuthority = ref({})
const formDrawerShow = ref(false)
const spacer = h(ElDivider, { direction: 'vertical' })
const currentPage = ref(1)
const pageSize = ref(10)
const formShow = ref(false)
const { tableRegister, tableMethods } = useTable()
const roles = ref([])
const selectedRole = ref({} as Partial<RoleType>)
const tableHeight = ref(600)
const selectAccountValue = ref<String>('-1')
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
  refresh: async () => {
    methods.search()
  },
  serviceChange: async (v) => {
    selectedService.value = v
    if (selectedRole.value.id) {
      getDataPermission({ service_name: v, role_id: selectedRole.value.id }).then((res) => {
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
    getDataPermission({ service_name: selectedService.value, role_id: selectedRole.value.id }).then(
      (res) => {
        if (res.code == '000000') {
          paths.value = res.result
        } else {
          paths.value = []
        }
      }
    )
  },
  authority: (row, column) => {
    formShow.value = true
    if (column.code == 'account') {
      selectAccountValue.value = column.values.length > 0 ? column.values[0] : -1
    }
    selectedAuthority.value = {
      role_id: selectedRole.value.id,
      service_name: selectedService.value,
      name: row.name,
      code: column.code,
      values: column.values
    }

    console.log(regionData)
    // updateDataPermission({
    //   service_mame: selectedService.value,
    //   name: row.name,
    //   code: column.code,
    //   values: []
    // }).then((res) => {})
    // console.log(row)
    // console.log(column)
  },
  formConfirm: () => {
    updateDataPermission(selectedAuthority.value).then((res) => {
      if (res.code == '000000') {
        formShow.value = false
        getDataPermission({
          service_name: selectedService.value,
          role_id: selectedRole.value.id
        }).then((res) => {
          if (res.code == '000000') {
            paths.value = res.result
          } else {
            paths.value = []
          }
        })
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
  <Dialog title="设置" :fullscreen="false" v-model="formShow" destroy-on-close>
    <div style="text-align: center" v-if="selectedAuthority.code == 'account'">
      <el-radio-group
        @change="
          (v) => {
            console.log(v)
            selectedAuthority.values = []
            selectedAuthority.values.push(v)
          }
        "
        v-model="selectAccountValue"
        size="large"
      >
        <el-radio-button label="-1">查看自己的</el-radio-button>
        <el-radio-button label="0">查看所有的</el-radio-button>
      </el-radio-group>
    </div>
    <div style="text-align: center" v-if="selectedAuthority.code == 'province'">
      <el-transfer
        v-model="selectedAuthority.values"
        width="100%"
        :titles="['未授权', '已授权']"
        :props="{
          key: 'value',
          label: 'label'
        }"
        :data="regionData"
      />
    </div>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="formShow = false">取消</el-button>
        <el-button type="primary" @click="methods.formConfirm">确认</el-button>
      </div>
    </template>
  </Dialog>
</template>
