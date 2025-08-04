<script setup lang="tsx">
import { h, ref, unref, reactive, onMounted, watch } from 'vue'
import { ContentWrap } from '@/components/ContentWrap'
import { Table, TableColumn, TableSlotDefault } from '@/components/Table'
import { Icon } from '@/components/Icon'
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
  ElTag
} from 'element-plus'
import { useIcon } from '@/hooks/web/useIcon'
import { useTable } from '@/hooks/web/useTable'
import menuForm from './form.vue'
import type { MenuType } from '@/api/system/menu/types'
import {
  getMenuPageApi,
  saveMenu,
  updateMenu,
  delMenu,
  batchDeleteMenu
} from '@/api/system/menu/index'
import _MessageBox from 'element-plus/es/components/message-box'
/**图标**/
const addIcon = useIcon({ icon: 'uil:plus' })
const searchIcon = useIcon({ icon: 'uil:search' })
const gridsIcon = useIcon({ icon: 'uil:grids' })
const batchDeleteIcon = useIcon({ icon: 'uil:trash-alt' })
const deleteIcon = useIcon({ icon: 'uil:trash' })
const refreshIcon = useIcon({ icon: 'uil:refresh' })
const edithIcon = useIcon({ icon: 'uil:edit' })
const viewIcon = useIcon({ icon: 'ep:view', color: 'green', size: 26 })
const hiddenIcon = useIcon({ icon: 'ep:view', color: 'red', size: 26 })

/**数据**/
const columns = reactive<TableColumn[]>([
  {
    field: 'selection',
    label: '多选框',
    type: 'selection',
    disabled: true
  },
  // {
  //   field: 'id',
  //   label: '序号',
  //   type: 'index',
  //   align: 'center',
  //   headerAlign: 'center'
  // },
  {
    fixed: 'left',
    field: 'name',
    label: '名称',
    width: 200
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
    field: 'code',
    label: '编码',
    width: 300
  },
  {
    field: 'hidden',
    align: 'center',
    headerAlign: 'center',
    label: '是否隐藏',
    width: 100,
    slots: {
      default: (data) => {
        return (
          <ElButtonGroup>
            <ElButton
              link
              icon={
                data.row.hidden == false || data.row.hidden == undefined ? viewIcon : hiddenIcon
              }
              onClick={() => methods.show(data)}
            />
          </ElButtonGroup>
        )
      }
    }
  },
  {
    field: 'redirect',
    headerAlign: 'center',
    label: '重定向',
    width: 300
  },
  {
    field: 'path',
    headerAlign: 'center',
    label: '资源地址',
    width: 300
  },
  {
    field: 'remark',
    label: '描述',
    width: 300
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
            <ElButton type="success" icon={addIcon} onClick={() => methods.rowAdd(data)} />
            <ElButton type="success" icon={edithIcon} onClick={() => methods.edit(data)}></ElButton>
            <ElButton type="danger" icon={deleteIcon} onClick={() => methods.del(data)}></ElButton>
          </ElButtonGroup>
        )
      }
    }
  }
])
const item = ref({} as Partial<MenuType>)
const keywords = ref('')
let data = ref([] as Partial<MenuType>[])
const formDrawerShow = ref(false)
const spacer = h(ElDivider, { direction: 'vertical' })
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)
const tableHeight = ref(600)
const { tableRegister, tableMethods } = useTable()
/**事件**/
const methods = {
  show: (data: TableSlotDefault) => {
    if (data.row.hidden == undefined) {
      data.row.hidden = false
    } else {
      data.row.hidden = !data.row.hidden
    }
  },
  add: () => {
    formDrawerShow.value = true
    item.value = { id: '', code: '', parent_id: '1', icon: 'ep:basketball', name: '', remark: '' }
  },
  rowAdd: (data: TableSlotDefault) => {
    formDrawerShow.value = true
    item.value = {
      id: '',
      parent_id: data.row.id,
      actions: [],
      code: '',
      icon: 'ep:basketball',
      name: '',
      remark: ''
    }
  },
  edit: (data: TableSlotDefault) => {
    formDrawerShow.value = true
    item.value = data.row
    if (item.value.actions == undefined) {
      item.value.actions = []
    }
  },
  del: async (data: TableSlotDefault) => {
    await ElMessageBox.confirm('是否删除所选中数据', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(async () => {
      await delMenu(data.row.id).then(() => {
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
      await batchDeleteMenu(ids.value).then(() => {
        methods.refresh()
      })
    })
  },
  formConfirm: async () => {
    if (item.value.id) {
      await updateMenu(item.value).then(() => {
        methods.refresh()
        formDrawerShow.value = false
      })
    } else {
      await saveMenu(item.value).then(() => {
        methods.refresh()
        formDrawerShow.value = false
      })
    }
  },
  initHeight: async () => {
    tableHeight.value =
      (window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight) -
      320
  },
  search: async () => {
    await getMenuPageApi({
      search_count: true,
      parent_id: '1',
      keyword: keywords.value,
      page_size: pageSize.value,
      page_num: currentPage.value
    }).then(async (res) => {
      //await methods.formatMenu(res.result.items, '1')
      data.value = res.result.items
      total.value = res.result.total
    })
  },

  getChildren: (row: MenuType, treeNode: unknown, resolve: (date: MenuType[]) => void) => {
    getMenuPageApi({
      parent_id: row.id,
      page_size: 1000,
      page_num: 1
    }).then(async (res) => {
      resolve(res.result.items)
    })
  },
  formatMenu: async (items: Array<any>, parentId: string) => {
    const root = items.filter((x) => {
      return x.parent_id == parentId
    })
    root.forEach(async (i) => {
      i.children = await methods.formatMenu(items, i.id)
    })
    return root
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
          v-model="keywords"
          placeholder="请输入关键字"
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
      :load="methods.getChildren"
      v-model:pageSize="pageSize"
      v-model:currentPage="currentPage"
      lazy
      :tree-props="{ children: 'children', hasChildren: 'has_children' }"
      :pagination="{
        total: total
      }"
      @register="tableRegister"
    />
  </ContentWrap>
  <el-drawer v-model="formDrawerShow" title="表单详情" direction="rtl">
    <template #default>
      <div><menu-form v-model="item" /></div>
    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="formDrawerShow = false">取消</el-button>
        <el-button type="primary" @click="methods.formConfirm">确认</el-button>
      </div>
    </template>
  </el-drawer>
</template>
