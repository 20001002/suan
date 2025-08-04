<script setup lang="tsx">
import { h, ref, unref, reactive, onMounted, watch } from 'vue'
import { ContentWrap } from '@/components/ContentWrap'
import { Table, TableColumn, TableSlotDefault } from '@/components/Table'
import {
  ElRow,
  ElCol,
  ElButtonGroup,
  ElButton,
  ElInput,
  ElSpace,
  ElDivider,
  ElDrawer,
  ElMessage,
  ElMessageBox,
  ElPopover,
  ElCheckbox,
  ElText,
  ElUpload,
  ElTooltip
} from 'element-plus'
import { useIcon } from '@/hooks/web/useIcon'
import { useTable } from '@/hooks/web/useTable'
import productForm from './form.vue'
import type { ProductType } from '@/api/wf/product/types'
import {
  getProductPageApi,
  saveProduct,
  updateProduct,
  delProduct,
  batchDeleteProduct
} from '@/api/wf/product/index'
import { getFactoryProductsPage, saveFactoryProducts } from '@/api/wf/factory/index'
import { useUserStoreWithOut } from '@/store/modules/user'
const props = defineProps<{
  modelValue: any
}>()
const userStore = useUserStoreWithOut()
const uploadRef = ref(null)
/**图标**/
const addIcon = useIcon({ icon: 'uil:plus' })
const searchIcon = useIcon({ icon: 'uil:search' })
const gridsIcon = useIcon({ icon: 'uil:grids' })
const batchDeleteIcon = useIcon({ icon: 'uil:trash-alt' })
const deleteIcon = useIcon({ icon: 'uil:trash' })
const refreshIcon = useIcon({ icon: 'uil:refresh' })
const edithIcon = useIcon({ icon: 'uil:edit' })
const uploadIcon = useIcon({ icon: 'tdesign:upload' })
const downloadIcon = useIcon({ icon: 'tdesign:download' })

/**数据**/
const columns = reactive<TableColumn[]>([
  {
    field: 'selection',
    label: '多选框',
    type: 'selection',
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
    field: 'name',
    label: '名称'
  },
  {
    field: 'specification',
    label: '规格',
    width: 100
  },
  {
    field: 'standard_name',
    label: '标准',
    width: 100
  },
  {
    field: 'unit',
    label: '单位',
    width: 80,
    align: 'center',
    headerAlign: 'center'
  },
  {
    field: 'pricing_method',
    label: '计价方式',
    width: 100,
    slots: {
      default: (data) => {
        return (
          <ElText class="mx-1">{data.row.pricing_method === 1 ? '固定报价' : '浮动报价'}</ElText>
        )
      }
    }
  },
  {
    field: 'category_name',
    label: '分类',
    width: 150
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
            <ElButton type="success" icon={edithIcon} onClick={() => methods.edit(data)}></ElButton>
            <ElButton type="danger" icon={deleteIcon} onClick={() => methods.del(data)}></ElButton>
          </ElButtonGroup>
        )
      }
    }
  }
])

const fcolumns = reactive<TableColumn[]>([
  {
    field: 'selection',
    label: '多选框',
    type: 'selection',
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
    field: 'name',
    label: '名称'
  },
  {
    field: 'specification',
    label: '规格',
    width: 100
  },
  {
    field: 'standard_name',
    label: '标准',
    width: 100
  },
  {
    field: 'unit',
    label: '单位',
    width: 80,
    align: 'center',
    headerAlign: 'center'
  },
  {
    field: 'unit_price',
    label: '单价',
    width: 80,
    align: 'center',
    headerAlign: 'center'
  },
  {
    field: 'pricing_method',
    label: '计价方式',
    width: 100,
    slots: {
      default: (data) => {
        return (
          <ElText class="mx-1">{data.row.pricing_method === 1 ? '固定报价' : '浮动报价'}</ElText>
        )
      }
    }
  },
  {
    field: 'category_name',
    label: '分类',
    width: 150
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
            <ElButton type="success" icon={edithIcon} onClick={() => methods.edit(data)}></ElButton>
            <ElButton type="danger" icon={deleteIcon} onClick={() => methods.del(data)}></ElButton>
          </ElButtonGroup>
        )
      }
    }
  }
])

const item = ref({} as Partial<ProductType>)
const keywords = ref('')
// const uploadRef = ref(null)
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
    item.value = {
      factory_id: props.modelValue.id,
      id: '',
      code: '',
      name: '',
      unit: '米',
      unit_price: 0,
      pricing_method: 1,
      specification: '',
      remark: ''
    }
  },
  edit: (data: TableSlotDefault) => {
    formDrawerShow.value = true
    item.value = data.row
    Object.assign(item.value, {
      factory_id: props.modelValue ? props.modelValue.id : undefined
    })
  },
  del: async (data: TableSlotDefault) => {
    await ElMessageBox.confirm('是否删除所选中数据', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(async () => {
      if (props.modelValue) {
        await saveFactoryProducts({
          action: 'delete',
          factory_id: props.modelValue.id,
          product_ids: [data.row.id]
        }).then(() => {
          methods.refresh()
        })
      } else {
        await delProduct(data.row.id).then(() => {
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
      if (props.modelValue) {
        await saveFactoryProducts({
          action: 'delete',
          factory_id: props.modelValue.id,
          product_ids: ids.value
        }).then(() => {
          methods.refresh()
        })
      } else {
        await batchDeleteProduct(ids.value).then(() => {
          methods.refresh()
        })
      }
    })
  },
  confirmDel: async () => {
    if (props.modelValue) {
      await saveFactoryProducts({
        action: 'delete',
        factory_id: props.modelValue.id,
        product_ids: [item.value.id]
      }).then(() => {
        methods.refresh()
      })
    } else {
      await delProduct(item.value.id).then(() => {
        methods.refresh()
      })
    }
  },
  formConfirm: async () => {
    item.value.factory_id = props.modelValue ? props.modelValue.id : ''
    if (item.value.id) {
      await updateProduct(item.value).then((res) => {
        if (res && res.code == '000000') {
          methods.refresh()
          formDrawerShow.value = false
        }
      })
    } else {
      await saveProduct(item.value).then((res) => {
        if (res && res.code == '000000') {
          methods.refresh()
          formDrawerShow.value = false
        }
      })
    }
  },
  initHeight: async () => {
    tableHeight.value =
      (window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight) -
      330
  },
  search: async () => {
    if (props.modelValue) {
      await getFactoryProductsPage({
        action: 'page',
        search_count: true,
        factory_id: props.modelValue.id,
        keyword: keywords.value,
        page_size: pageSize.value,
        page_num: currentPage.value
      }).then((res) => {
        data.value = res.result.items
        total.value = res.result.total
      })
    } else {
      await getProductPageApi({
        search_count: true,
        keyword: keywords.value,
        page_size: pageSize.value,
        page_num: currentPage.value
      }).then((res) => {
        data.value = res.result.items
        total.value = res.result.total
      })
    }
  },
  refresh: async () => {
    methods.search()
  },
  upload: () => {
    const inputElement = uploadRef.value?.$el.querySelector('input[type="file"]')
    if (inputElement) {
      inputElement.click()
    }
  },
  download: () => {
    window.open('https://www.laotulv.com.cn/product.xlsx', '_blank')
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
          <el-tooltip effect="dark" content="导入" placement="top-start">
            <el-button
              type="success"
              v-if="props.modelValue != undefined"
              :icon="uploadIcon"
              @click="methods.upload"
            />
          </el-tooltip>
          <el-tooltip effect="dark" content="模板" placement="top-start">
            <el-button
              type="warning"
              v-if="props.modelValue != undefined"
              :icon="downloadIcon"
              @click="methods.download"
            />
          </el-tooltip>
        </el-button-group>
        <el-upload
          ref="uploadRef"
          action="api/wf/product/import"
          :data="{ factoryId: props.modelValue ? props.modelValue.id : '' }"
          accept=".xlsx"
          :show-file-list="false"
          :headers="{ Authorization: userStore.getToken }"
          method="post"
          :auto-upload="true"
          :on-success="
            (res) => {
              if (res.code == '000000') {
                ElMessage({
                  message: '产品导入成功.',
                  type: 'success'
                })
                methods.search()
              }
            }
          "
        />
      </el-col>
      <el-col :span="12">
        <el-input
          size="large"
          v-model="keywords"
          clearable
          placeholder="产品名称/规格"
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
      :columns="props.modelValue ? fcolumns : columns"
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
  <el-drawer v-model="formDrawerShow" destroy-on-close title="表单详情" direction="rtl">
    <template #default>
      <div><product-form v-model="item" /></div>
    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="formDrawerShow = false">取消</el-button>
        <el-button type="primary" @click="methods.formConfirm">确认</el-button>
      </div>
    </template>
  </el-drawer>
</template>
