<script setup lang="tsx">
import { h, ref, unref, reactive, onMounted, watch } from 'vue'
import { ContentWrap } from '@/components/ContentWrap'
import { Table, TableColumn, TableSlotDefault } from '@/components/Table'
import { Descriptions, DescriptionsSchema } from '@/components/Descriptions'
import { codeToText } from 'element-china-area-data'
import { Dialog } from '@/components/Dialog'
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
  ElText,
  ElTooltip
} from 'element-plus'
import { useIcon } from '@/hooks/web/useIcon'
import { useTable } from '@/hooks/web/useTable'
import contractForm from './contract.vue'
import orderForm from './customer.vue'
import productForm from './form.vue'
import vehicleForm from './vehicle.vue'
import printerForm from './printer.vue'
import type { OrderType } from '@/api/wf/order/types'
import {
  getOrderPageApi,
  saveOrder,
  updateOrder,
  delOrder,
  delOrderProduct,
  batchDeleteOrder,
  saveOrderProduct,
  updateOrderProduct,
  saveContract,
  saveVehicle
} from '@/api/wf/order/index'
import {
  saveLogisticsVehicle,
  updateLogisticsVehicle,
  delLogisticsVehicle
} from '@/api/wf/logistics/vehicle'

/**图标**/
const addIcon = useIcon({ icon: 'uil:plus' })
const contractIcon = useIcon({ icon: 'ep:document' })
const vehicleIcon = useIcon({ icon: 'tdesign:vehicle' })
const printerIcon = useIcon({ icon: 'ep:printer' })
const searchIcon = useIcon({ icon: 'uil:search' })
const gridsIcon = useIcon({ icon: 'uil:grids' })
const batchDeleteIcon = useIcon({ icon: 'uil:trash-alt' })
const deleteIcon = useIcon({ icon: 'uil:trash' })
const refreshIcon = useIcon({ icon: 'uil:refresh' })
const edithIcon = useIcon({ icon: 'uil:edit' })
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
    field: 'kilometer',
    label: '公里数(公里)',
    slots: {
      default: (v) => {
        return <ElText style="color: blue;">{v.row.kilometer.toFixed(2)}</ElText>
      }
    }
  },
  {
    field: 'vehicle_model_price',
    label: '单价(元)',
    slots: {
      default: (v) => {
        return <ElText style="color: red;">{'￥' + v.row.vehicle_model_price.toFixed(2)}</ElText>
      }
    }
  },
  {
    field: 'logistics_cost',
    label: '费用(元)',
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
    label: '实际装载量(米)',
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
              <ElText tag="b" type="warning">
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
    width: 150,
    fixed: 'right',
    slots: {
      default: (v) => {
        return (
          <ElButtonGroup>
            <ElButton
              type="success"
              disabled={v.row.status > 10 && v.row.status <= 30}
              icon={edithIcon}
              onClick={() => methods.edit(v, 2)}
            ></ElButton>
            <ElButton
              type="danger"
              disabled={v.row.status > 10 && v.row.status <= 30}
              icon={deleteIcon}
              onClick={() => methods.del(v, 2)}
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
    field: 'ton_price',
    label: '吨价(元)',
    align: 'right',
    headerAlign: 'center',
    width: 100,
    slots: {
      default: (v) => {
        return (
          <ElText style="color: red;">
            {'￥' + v.row.ton_price == undefined ? 0 : v.row.ton_price.toFixed(2)}
          </ElText>
        )
      }
    }
  },
  {
    field: 'unit_price',
    label: '单价(元)',
    align: 'right',
    headerAlign: 'center',
    width: 100,
    slots: {
      default: (v) => {
        return (
          <ElText style="color: red;">
            {'￥' + v.row.unit_price == undefined ? 0 : v.row.unit_price.toFixed(2)}
          </ElText>
        )
      }
    }
  },
  {
    field: 'total_product_price',
    label: '产品总价(元)',
    align: 'right',
    headerAlign: 'center',
    width: 120,
    slots: {
      default: (v) => {
        return (
          <ElText style="color: red;">
            {'￥' + v.row.total_product_price == undefined
              ? 0
              : v.row.total_product_price.toFixed(2)}
          </ElText>
        )
      }
    }
  },

  {
    field: 'logistics_cost',
    label: '物流总价(元)',
    align: 'right',
    headerAlign: 'center',
    width: 120,
    slots: {
      default: (v) => {
        return (
          <ElText style="color: red;">
            {'￥' + v.row.logistics_cost == undefined ? 0 : v.row.logistics_cost.toFixed(2)}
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
      default: (v) => {
        return (
          <ElButtonGroup>
            <ElTooltip effect="dark" content="添加车辆" placement="top">
              <ElButton
                type="success"
                disabled={v.row.status > 10 && v.row.status <= 30}
                icon={addIcon}
                onClick={() => methods.rowAdd(v, 2)}
              />
            </ElTooltip>
            <ElButton
              type="success"
              disabled={v.row.status > 10 && v.row.status <= 30}
              icon={edithIcon}
              onClick={() => methods.edit(v, 1)}
            ></ElButton>
            <ElButton
              type="danger"
              disabled={v.row.status > 10 && v.row.status <= 30}
              icon={deleteIcon}
              onClick={() => methods.del(v, 1)}
            ></ElButton>
          </ElButtonGroup>
        )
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
    field: 'name',
    label: '客户',
    width: 200,
    fixed: 'left'
  },
  {
    field: 'phone',
    label: '联系方式',
    width: 120,
    align: 'center',
    headerAlign: 'center',
    fixed: 'left'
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
    field: 'total_price',
    label: '合计(元)',
    width: 150,
    align: 'right',
    headerAlign: 'center',
    formatter: (v) => {
      return (
        <ElText style="color: red;">
          {'￥' + v.total_price == undefined ? 0 : v.total_price.toFixed(2)}
        </ElText>
      )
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
        if (v.row.status) {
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
                  物流配送
                </ElText>
              )
            case '40':
              return (
                <ElText tag="b" type="success">
                  回执完结
                </ElText>
              )
            default:
              return <ElText tag="b">未知状态</ElText>
          }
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
    width: 300,
    fixed: 'right',
    slots: {
      default: (v) => {
        return (
          <ElButtonGroup>
            <ElTooltip effect="dark" content="添加产品" placement="top">
              <ElButton
                type="success"
                disabled={v.row.status > 10 && v.row.status <= 30}
                icon={addIcon}
                onClick={() => methods.rowAdd(v, 1)}
              />
            </ElTooltip>
            <ElButton
              type="success"
              disabled={v.row.status > 10 && v.row.status <= 30}
              icon={edithIcon}
              onClick={() => methods.edit(v, 0)}
            ></ElButton>
            <ElButton
              type="danger"
              disabled={v.row.status > 10 && v.row.status <= 30}
              icon={deleteIcon}
              onClick={() => methods.del(v, 0)}
            ></ElButton>
            <ElTooltip effect="dark" content="合同签署" placement="top">
              <ElButton
                type="primary"
                disabled={v.row.status > 10 && v.row.status <= 30}
                icon={contractIcon}
                onClick={() => methods.rowAdd(v, 3)}
              />
            </ElTooltip>
            <ElTooltip effect="dark" content="生成物流单" placement="top">
              <ElButton
                type="primary"
                disabled={v.row.status != 20}
                icon={vehicleIcon}
                onClick={() => {
                  saveVehicle(v.row.id).then((res) => {
                    if (res.code == '000000') {
                      methods.refresh()
                    }
                  })
                }}
              ></ElButton>
            </ElTooltip>
            <ElTooltip effect="dark" content="打印" placement="top">
              <ElButton
                type="primary"
                icon={printerIcon}
                onClick={() => {
                  item.value = v.row
                  formPrinterShow.value = true
                }}
              ></ElButton>
            </ElTooltip>
          </ElButtonGroup>
        )
      }
    }
  }
])

const item = ref({} as Partial<OrderType>)
const keywords = ref('')
let data = ref([])
const contract = ref({})
const vehicle = ref({})
const product = ref({})
const action = ref<number>(1)
const formDrawerShow = ref(false)
const formPrinterShow = ref(false)
const spacer = h(ElDivider, { direction: 'vertical' })
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)
const tableHeight = ref(600)
const { tableRegister, tableMethods } = useTable()
/**事件**/
const methods = {
  add: () => {
    formDrawerShow.value = true
    action.value = 0
    item.value = { id: '', code: '', customer_id: 0, name: '', remark: '' }
  },
  rowAdd: (d: TableSlotDefault, a) => {
    if (a == 1) {
      product.value = { order_id: d.row.id }
      console.log(product)
    }
    if (a == 2) {
      vehicle.value = { order_id: d.row.order_id, order_product_id: d.row.id }
    }
    if (a == 3) {
      contract.value.quotation_id = d.row.id
    }
    action.value = a
    formDrawerShow.value = true
  },
  edit: (d: TableSlotDefault, a) => {
    if (a == 0) {
      item.value = d.row
      item.value.area_path = [d.row.province_code, d.row.city_code, d.row.county_code]
    }
    if (a == 1) {
      product.value = d.row
    }
    if (a == 2) {
      vehicle.value = d.row
    }
    action.value = a
    formDrawerShow.value = true
  },
  del: async (data: TableSlotDefault, a) => {
    await ElMessageBox.confirm('是否删除所选中数据', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(async () => {
      if (a == 0) {
        await delOrder(data.row.id).then(() => {
          methods.refresh()
        })
      }
      if (a == 1) {
        await delOrderProduct(data.row.id).then(() => {
          methods.refresh()
        })
      }
      if (a == 2) {
        await delLogisticsVehicle(data.row.id).then(() => {
          methods.refresh()
        })
      }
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
      await batchDeleteOrder(ids.value).then(() => {
        methods.refresh()
      })
    })
  },
  confirmDel: async () => {
    await delOrder(item.value.id).then(() => {
      methods.refresh()
    })
  },
  formConfirm: async () => {
    if (action.value == 0) {
      if (item.value.id) {
        await updateOrder(item.value).then((res) => {
          if (res.code == '000000') {
            methods.refresh()
          }
        })
      } else {
        saveOrder(item.value).then((res) => {
          if (res.code == '000000') {
            methods.refresh()
          }
        })
      }
    }
    if (action.value == 1) {
      if (product.value.id) {
        updateOrderProduct(product.value).then((res) => {
          if (res.code == '000000') {
            methods.refresh()
          }
        })
      } else {
        saveOrderProduct(product.value).then((res) => {
          if (res.code == '000000') {
            methods.refresh()
          }
        })
      }
    }
    if (action.value == 2) {
      if (vehicle.value.id) {
        updateLogisticsVehicle(vehicle.value).then((res) => {
          if (res.code == '000000') {
            methods.refresh()
          }
        })
      } else {
        saveLogisticsVehicle(vehicle.value).then((res) => {
          if (res.code == '000000') {
            methods.refresh()
          }
        })
      }
    }
    if (action.value == 3) {
      saveContract(contract.value).then((res) => {
        if (res.code == '000000') {
          methods.refresh()
        }
      })
    }
    formDrawerShow.value = false
  },
  initHeight: async () => {
    tableHeight.value =
      (window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight) -
      320
  },
  search: async () => {
    await getOrderPageApi({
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
          v-model="keywords"
          placeholder="客户名称/联系方式/产品"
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
  <el-drawer v-model="formDrawerShow" destroy-on-close title="详情" direction="rtl">
    <template #default>
      <div><order-form v-if="action == 0" v-model="item" /></div>
      <div><product-form v-if="action == 1" v-model="product" /></div>
      <div><vehicle-form v-if="action == 2" v-model="vehicle" /></div>
      <div><contract-form v-if="action == 3" v-model="contract" /></div>
    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="formDrawerShow = false">取消</el-button>
        <el-button type="primary" @click="methods.formConfirm">确认</el-button>
      </div>
    </template>
  </el-drawer>
  <Dialog title="打印" v-model="formPrinterShow" destroy-on-close>
    <printer-form v-model="item" />
  </Dialog>
</template>
