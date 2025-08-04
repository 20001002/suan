<script setup lang="tsx">
import { h, ref, unref, reactive, onMounted, watch } from 'vue'
import { ContentWrap } from '@/components/ContentWrap'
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
  ElText,
  ElCard
} from 'element-plus'
import { useIcon } from '@/hooks/web/useIcon'
import { useTable } from '@/hooks/web/useTable'
import quotationForm from './form.vue'
import type { QuotationType } from '@/api/wf/quotation/types'
import {
  getQuotationPageApi,
  saveQuotation,
  updateQuotation,
  delQuotation,
  batchDeleteQuotation
} from '@/api/wf/quotation/index'
import { color } from 'echarts'
/**图标**/
const addIcon = useIcon({ icon: 'uil:plus' })
const searchIcon = useIcon({ icon: 'uil:search' })
const gridsIcon = useIcon({ icon: 'uil:grids' })
const batchDeleteIcon = useIcon({ icon: 'uil:trash-alt' })
const deleteIcon = useIcon({ icon: 'uil:trash' })
const refreshIcon = useIcon({ icon: 'uil:refresh' })
const edithIcon = useIcon({ icon: 'uil:edit' })
/**数据**/
const customerInfo = reactive<DescriptionsSchema[]>([
  {
    field: 'name',
    label: '客户'
  },
  {
    field: 'phone',
    label: '联系方式'
  },
  {
    field: 'detailed_address',
    label: '详细地址',
    slots: {
      default: (v) => {
        return (
          <ElText>
            {(codeToText[v.province_code] ? codeToText[v.province_code] : '') +
              (codeToText[v.city_code] ? ',' + codeToText[v.city_code] : '') +
              (codeToText[v.county_code] ? ',' + codeToText[v.county_code] : '') +
              (v.address ? ',' + v.address : '')}
          </ElText>
        )
      }
    }
  }
])

const vehicleInfo = reactive<DescriptionsSchema[]>([
  {
    field: 'vehicle_model_name',
    label: '车型'
  },
  {
    field: 'kilometer',
    label: '公里数(公里)',
    slots: {
      default: (v) => {
        return <ElText style="color: blue;">{v.kilometer.toFixed(2)}</ElText>
      }
    }
  },
  {
    field: 'vehicle_model_price',
    label: '单价(元)',
    slots: {
      default: (v) => {
        return <ElText style="color: red;">{'￥' + v.vehicle_model_price.toFixed(2)}</ElText>
      }
    }
  },
  {
    field: 'logistics_cost',
    label: '物流费用(元)',
    slots: {
      default: (v) => {
        return <ElText style="color: red;">{'￥' + v.logistics_cost.toFixed(2)}</ElText>
      }
    }
  }
])

const proudctInfo = reactive<DescriptionsSchema[]>([
  {
    field: 'product_name',
    label: '产品'
  },
  {
    field: 'specification',
    label: '规格'
  },
  {
    field: 'standard_name',
    label: '标准'
  },
  {
    field: 'pricing_method',
    label: '计价方式',
    slots: {
      default: (v) => {
        return <ElText class="mx-1">{v.pricing_method === 1 ? '固定报价' : '浮动报价'}</ElText>
      }
    }
  },
  {
    field: 'quantity',
    label: '需求数量',
    slots: {
      default: (v) => {
        return <ElText style="color: blue;">{v.quantity.toFixed(2) + '米'}</ElText>
      }
    }
  },
  {
    field: 'ton_price',
    label: '吨价(元)',
    slots: {
      default: (v) => {
        return <ElText style="color: red;">{'￥' + v.ton_price.toFixed(2)}</ElText>
      }
    }
  },
  {
    field: 'unit_price',
    label: '单价(元)',
    slots: {
      default: (v) => {
        return <ElText style="color: red;">{'￥' + v.unit_price.toFixed(2)}</ElText>
      }
    }
  },
  {
    field: 'total_product_price',
    label: '产品总价(元)',
    slots: {
      default: (v) => {
        return <ElText style="color: red;">{'￥' + v.total_product_price.toFixed(2)}</ElText>
      }
    }
  }
])

const factoryInfo = reactive<DescriptionsSchema[]>([
  {
    field: 'factory_name',
    label: '厂家名称'
  }
  // {
  //   field: 'factory_contacts',
  //   label: '联系人'
  // },
  // {
  //   field: 'factory_phone',
  //   label: '联系方式'
  // },
  // {
  //   field: 'factory_detailed_address',
  //   label: '详细地址',
  //   slots: {
  //     default: (v) => {
  //       return (
  //         <ElText>
  //           {(codeToText[v.factory_province_code] ? codeToText[v.factory_province_code] : '') +
  //             (codeToText[v.factory_city_code] ? ',' + codeToText[v.factory_city_code] : '') +
  //             (codeToText[v.factory_county_code] ? ',' + codeToText[v.factory_county_code] : '') +
  //             (v.factory_address ? ',' + v.factory_address : '')}
  //         </ElText>
  //       )
  //     }
  //   }
  // }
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
      default: (data: TableSlotDefault) => {
        const { row } = data
        return (
          <div>
            <Descriptions title="客户信息" data={row} schema={customerInfo}></Descriptions>
            <Descriptions
              title="产品信息"
              message="浮动报价,有吨价。固定报价,吨价为零"
              column={3}
              data={row}
              schema={proudctInfo}
            ></Descriptions>
            <Descriptions
              title="物流信息"
              column={4}
              data={row}
              schema={vehicleInfo}
            ></Descriptions>
            <Descriptions
              title="工厂信息"
              column={3}
              data={row}
              schema={factoryInfo}
            ></Descriptions>
          </div>
        )
      }
    }
  },

  // {
  //   field: 'id',
  //   label: '序号',
  //   type: 'index',
  //   align: 'center',
  //   headerAlign: 'center',
  //   fixed: 'left'
  // },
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
    field: 'product_name',
    label: '产品',
    width: 200,
    fixed: 'left'
  },
  {
    field: 'vehicle_model_name',
    label: '车型',
    width: 100,
    align: 'center',
    headerAlign: 'center'
  },
  {
    field: 'quantity',
    label: '需求数量(米)',
    width: 150,
    align: 'right',
    headerAlign: 'center',
    formatter: (row) => {
      return <ElText style="color: blue;">{row.quantity.toFixed(2) + '米'}</ElText>
    }
  },
  {
    field: 'total_price',
    label: '合计(元)',
    width: 150,
    align: 'right',
    headerAlign: 'center',
    formatter: (row) => {
      return <ElText style="color: red;">{'￥' + row.total_price.toFixed(2)}</ElText>
    }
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
    field: 'status',
    label: '状态',
    width: 120,
    align: 'center',
    headerAlign: 'center',
    fixed: 'right',
    slots: {
      default: (data) => {
        switch (data.row.status.toString()) {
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
      default: (data) => {
        return (
          <ElButtonGroup>
            <ElButton
              type="success"
              disabled={data.row.status > 10 && data.row.status <= 40}
              icon={edithIcon}
              onClick={() => methods.edit(data)}
            ></ElButton>
            <ElButton
              type="danger"
              disabled={data.row.status > 10 && data.row.status <= 40}
              icon={deleteIcon}
              onClick={() => methods.del(data)}
            ></ElButton>
          </ElButtonGroup>
        )
      }
    }
  }
])
const item = ref({} as Partial<QuotationType>)
const keywords = ref('')
let data = ref([])
const formDrawerShow = ref(false)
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
    item.value = { id: '', code: '', quantity: 0, kilometer: 0, name: '', remark: '' }
  },
  edit: (data: TableSlotDefault) => {
    formDrawerShow.value = true
    item.value = data.row
    item.value.area_path = [data.row.province_code, data.row.city_code, data.row.county_code]
  },
  del: async (data: TableSlotDefault) => {
    await ElMessageBox.confirm('是否删除所选中数据', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(async () => {
      await delQuotation(data.row.id).then(() => {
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
      await batchDeleteQuotation(ids.value).then(() => {
        methods.refresh()
      })
    })
  },
  confirmDel: async () => {
    await delQuotation(item.value.id).then(() => {
      methods.refresh()
    })
  },
  formConfirm: async () => {
    if (item.value.id) {
      await updateQuotation(item.value).then((res) => {
        if (res.code == '000000') {
          methods.refresh()
          formDrawerShow.value = false
        }
      })
    } else {
      await saveQuotation(item.value).then((res) => {
        if (res.code == '000000') {
          methods.refresh()
          formDrawerShow.value = false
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
    await getQuotationPageApi({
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
  <el-drawer v-model="formDrawerShow" destroy-on-close title="报价单详情" direction="rtl">
    <template #default>
      <div><quotation-form v-model="item" /></div>
    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="formDrawerShow = false">取消</el-button>
        <el-button type="primary" @click="methods.formConfirm">确认</el-button>
      </div>
    </template>
  </el-drawer>
</template>
