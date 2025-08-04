<script setup lang="tsx">
import { h, ref, unref, reactive, onMounted, watch } from 'vue'
import { ContentWrap } from '@/components/ContentWrap'
import { Table, TableColumn, TableSlotDefault } from '@/components/Table'
import { codeToText } from 'element-china-area-data'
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
  ElText
} from 'element-plus'
import { useIcon } from '@/hooks/web/useIcon'
import { useTable } from '@/hooks/web/useTable'
import menuForm from './form.vue'
import type { MenuType } from '@/api/system/menu/types'
import {
  getLogisticsPage,
  updateLogisticsCar,
  updateLogistics,
  delLogistics,
  batchDeleteLogistics
} from '@/api/wf/logistics/index'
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
const vehicleInfo = reactive<TableColumn[]>([
  {
    field: 'selection',
    label: '多选框',
    type: 'selection',
    disabled: true
  },
  {
    field: 'vehicle_model_name',
    label: '车型'
  },
  {
    field: 'car_number',
    label: '车牌'
  },
  {
    field: 'kilometer',
    label: '公里数(公里)',
    align: 'right',
    headerAlign: 'center',
    slots: {
      default: (v) => {
        return <ElText style="color: blue;">{v.row.kilometer.toFixed(2)}</ElText>
      }
    }
  },
  {
    field: 'vehicle_model_price',
    label: '单价(元)',
    align: 'right',
    headerAlign: 'center',
    slots: {
      default: (v) => {
        return <ElText style="color: red;">{'￥' + v.row.vehicle_model_price.toFixed(2)}</ElText>
      }
    }
  },
  {
    field: 'logistics_cost',
    label: '费用(元)',
    align: 'right',
    headerAlign: 'center',
    slots: {
      default: (v) => {
        return <ElText style="color: red;">{'￥' + v.row.logistics_cost.toFixed(2)}</ElText>
      }
    }
  },
  {
    field: 'max',
    label: '最大装载量(米)',
    align: 'right',
    headerAlign: 'center',
    width: 120,
    slots: {
      default: (v) => {
        return (
          <ElText style="color: blue;">
            {v.row.max == undefined ? 0 : v.row.max.toFixed(2) + '米'}
          </ElText>
        )
      }
    }
  },
  {
    field: 'quantity',
    label: '装车数量(米)',
    align: 'right',
    headerAlign: 'center',
    width: 120,
    slots: {
      default: (v) => {
        return (
          <ElText style="color: blue;">
            {v.row.quantity == undefined ? 0 : v.row.quantity.toFixed(2) + '米'}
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
      default: (v) => {
        switch (v.row.status) {
          case '10':
            return (
              <ElText tag="b" type="danger">
                产品报价
              </ElText>
            )
          case '20':
            return (
              <ElText tag="b" type="danger">
                合同签署
              </ElText>
            )
          case '30':
            return (
              <ElText tag="b" type="warning">
                装载配车
              </ElText>
            )
          case '40':
            return (
              <ElText tag="b" type="primary">
                已经发车
              </ElText>
            )
          default:
            return <ElText tag="b">未知状态</ElText>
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
    width: 120,
    fixed: 'right',
    slots: {
      default: (v) => {
        return (
          <ElButtonGroup>
            <ElButton
              type="success"
              disabled={false}
              icon={edithIcon}
              onClick={() => methods.edit(v)}
            ></ElButton>
          </ElButtonGroup>
        )
      }
    }
  }
])

const proudctInfo = reactive<TableColumn[]>([
  {
    field: 'selection',
    label: '多选框',
    type: 'selection',
    disabled: true
  },
  {
    field: 'expand',
    type: 'expand',
    fixed: 'left',
    slots: {
      default: ({ row }: TableSlotDefault) => {
        return (
          <div style="padding-left:49px">
            <Table columns={vehicleInfo} data={row.vehicles}></Table>
          </div>
        )
      }
    }
  },
  {
    field: 'product_name',
    label: '产品'
  },
  {
    field: 'specification',
    label: '规格',
    align: 'center',
    headerAlign: 'center',
    width: 100
  },
  {
    field: 'standard_name',
    label: '标准',
    align: 'center',
    headerAlign: 'center',
    width: 100
  },
  {
    field: 'pricing_method',
    label: '计价方式',
    width: 100,
    align: 'center',
    headerAlign: 'center',
    slots: {
      default: (v) => {
        return <ElText class="mx-1">{v.row.pricing_method === 1 ? '固定报价' : '浮动报价'}</ElText>
      }
    }
  },
  {
    field: 'factory_name',
    label: '厂家'
  },
  {
    field: 'kilometer',
    label: '公里数',
    align: 'right',
    headerAlign: 'center',
    width: 120,
    slots: {
      default: (v) => {
        return (
          <ElText style="color: blue;">
            {(v.row.kilometer == undefined ? 0 : v.row.kilometer.toFixed(2)) + '公里'}
          </ElText>
        )
      }
    }
  },
  {
    field: 'quantity',
    label: '需求数量',
    align: 'right',
    headerAlign: 'center',
    width: 100,
    slots: {
      default: (v) => {
        return (
          <ElText style="color: blue;">
            {(v.row.quantity == undefined ? 0 : v.row.quantity.toFixed(2)) + '米'}
          </ElText>
        )
      }
    }
  },
  {
    field: 'surplus',
    label: '配车余量',
    align: 'right',
    headerAlign: 'center',
    width: 100,
    slots: {
      default: (v) => {
        return (
          <ElText style="color: blue;">
            {(v.row.surplus == undefined ? 0 : v.row.surplus.toFixed(2)) + '米'}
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
      default: (v) => {
        switch (v.row.status) {
          case '10':
            return (
              <ElText style="color: blue;" tag="b" type="success">
                产品报价
              </ElText>
            )
          case '20':
            return (
              <ElText tag="b" type="danger">
                合同签署
              </ElText>
            )
          case '30':
            return (
              <ElText tag="b" type="warning">
                装载配车
              </ElText>
            )
          default:
            return <ElText tag="b">未知状态</ElText>
        }
      }
    }
  }
])

const columns = reactive<TableColumn[]>([
  {
    field: 'selection',
    label: '多选框',
    type: 'selection',
    disabled: true
  },
  {
    field: 'expand',
    type: 'expand',
    fixed: 'left',
    slots: {
      default: ({ row }: TableSlotDefault) => {
        return (
          <div style="padding-left:49px">
            <Table columns={proudctInfo} data={row.products}></Table>
          </div>
        )
      }
    }
  },
  {
    field: 'id',
    label: '序号',
    type: 'index',
    align: 'center',
    headerAlign: 'center'
  },
  {
    field: 'code',
    label: '物流编码',
    width: 200,
    align: 'center',
    headerAlign: 'center'
  },
  {
    field: 'order_code',
    label: '订单编码',
    width: 200,
    align: 'center',
    headerAlign: 'center'
  },
  {
    field: 'name',
    label: '客户',
    width: 200
  },
  {
    field: 'phone',
    label: '联系方式',
    width: 120,
    align: 'center',
    headerAlign: 'center'
  },
  {
    field: 'detailed_address',
    label: '详细地址',
    slots: {
      default: (data) => {
        return (
          <ElText>
            {(codeToText[data.row.province_code] ? codeToText[data.row.province_code] + ',' : '') +
              (codeToText[data.row.city_code] ? codeToText[data.row.city_code] + ',' : '') +
              (codeToText[data.row.county_code] ? codeToText[data.row.county_code] + ',' : '') +
              data.row.address}
          </ElText>
        )
      }
    }
  },

  {
    field: 'remark',
    label: '描述'
  },
  {
    field: 'status',
    label: '状态',
    width: 120,
    align: 'center',
    headerAlign: 'center',
    fixed: 'right',
    slots: {
      default: (v) => {
        switch (v.row.status.toString()) {
          case '10':
            return (
              <ElText style="color: blue;" tag="b" type="success">
                装载配车
              </ElText>
            )
          case '20':
            return (
              <ElText tag="b" type="danger">
                合同签署
              </ElText>
            )
          case '30':
            return (
              <ElText tag="b" type="warning">
                装载配车
              </ElText>
            )
          default:
            return <ElText tag="b">未知状态</ElText>
        }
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
  },
  del: async (data: TableSlotDefault) => {
    await ElMessageBox.confirm('是否删除所选中数据', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(async () => {
      await delLogistics(data.row.id).then(() => {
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
      await batchDeleteLogistics(ids.value).then(() => {
        methods.refresh()
      })
    })
  },
  formConfirm: async () => {
    await updateLogisticsCar(item.value).then(() => {
      methods.refresh()
      formDrawerShow.value = false
    })
  },
  initHeight: async () => {
    tableHeight.value =
      (window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight) -
      320
  },
  search: async () => {
    await getLogisticsPage({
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
    getLogisticsPage({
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
