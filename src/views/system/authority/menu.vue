<script setup lang="tsx">
import { h, ref, unref, reactive, onMounted, watch } from 'vue'
import { ContentWrap } from '@/components/ContentWrap'
import { Table, TableColumn, TableSlotDefault } from '@/components/Table'
import { Icon } from '@/components/Icon'
import {
  ElCard,
  ElRow,
  ElCol,
  ElCheckboxButton,
  ElButtonGroup,
  ElButton,
  ElInput,
  ElSpace,
  ElDivider,
  ElMessageBox,
  ElMessage,
  ElBacktop
} from 'element-plus'
import { useIcon } from '@/hooks/web/useIcon'
import { useTable } from '@/hooks/web/useTable'
import type { MenuType } from '@/api/system/menu/types'
import { getMenuPageApi } from '@/api/system/menu/index'
import type { RoleType } from '@/api/system/role/types'
import { getRolePagetApi } from '@/api/system/role/index'
import { updatePermission, getPermissionPage } from '@/api/system/permission/index'
import _MessageBox from 'element-plus/es/components/message-box'
import { forEach } from 'lodash-es'
/**图标**/
const searchIcon = useIcon({ icon: 'uil:search' })
/**数据**/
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
const roleKeywords = ref('')
const keywords = ref('')
let data = ref([])
const spacer = h(ElDivider, { direction: 'vertical' })
const currentPage = ref(1)
const pageSize = ref(100)
const total = ref(0)
const { tableRegister, tableMethods } = useTable()
const roles = ref([])
const selectedRole = ref({} as Partial<RoleType>)
const tableHeight = ref(600)
/**事件**/
const methods = {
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
  roleClick: async (row) => {
    selectedRole.value = row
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
        <Table
          row-key="id"
          :columns="menuColumns"
          :height="tableHeight"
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
