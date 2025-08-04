<script setup lang="tsx">
import { h, ref, unref, reactive, onMounted, watch } from 'vue'
import { ContentWrap } from '@/components/ContentWrap'
import { Table, TableColumn, TableSlotDefault } from '@/components/Table'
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
  ElDialog
} from 'element-plus'
import { useIcon } from '@/hooks/web/useIcon'
import { useTable } from '@/hooks/web/useTable'
import factoryForm from './form.vue'
import productForm from '../product/index.vue'
import type { FactoryType } from '@/api/wf/factory/types'
import {
  getFactoryPageApi,
  saveFactory,
  updateFactory,
  delFactory,
  batchDeleteFactory
} from '@/api/wf/factory/index'
import { provinceAndCityData } from 'element-china-area-data'
/**图标**/
const addIcon = useIcon({ icon: 'uil:plus' })
const searchIcon = useIcon({ icon: 'uil:search' })
const gridsIcon = useIcon({ icon: 'uil:grids' })
const batchDeleteIcon = useIcon({ icon: 'uil:trash-alt' })
const deleteIcon = useIcon({ icon: 'uil:trash' })
const refreshIcon = useIcon({ icon: 'uil:refresh' })
const edithIcon = useIcon({ icon: 'uil:edit' })
const productIcon = useIcon({ icon: 'tdesign:animation' })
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
    field: 'province_name',
    label: '省',
    width: 150,
    slots: {
      default: (data) => {
        return (
          <ElText class="mx-1">
            {provinceAndCityData.find((area) => area.value == data.row.province_code).label}
          </ElText>
        )
      }
    }
  },
  {
    field: 'city_name',
    label: '市',
    width: 150,
    slots: {
      default: (data) => {
        return <ElText class="mx-1">{methods.findCityNameByCode(data.row.city_code)}</ElText>
      }
    }
  },

  {
    field: 'contacts',
    label: '联系人',
    width: 150
  },
  {
    field: 'phone',
    label: '联系电话',
    width: 150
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
            <ElButton
              type="info"
              icon={productIcon}
              onClick={() => methods.products(data)}
            ></ElButton>
            <ElButton type="success" icon={edithIcon} onClick={() => methods.edit(data)}></ElButton>
            <ElButton type="danger" icon={deleteIcon} onClick={() => methods.del(data)}></ElButton>
          </ElButtonGroup>
        )
      }
    }
  }
])
const item = ref({} as Partial<FactoryType>)
const keywords = ref('')
let data = ref([])
const formDrawerShow = ref(false)
const formProductShow = ref(false)
const spacer = h(ElDivider, { direction: 'vertical' })
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)
const tableHeight = ref(600)
const { tableRegister, tableMethods } = useTable()
/**事件**/
const methods = {
  findCityNameByCode: (code) => {
    for (const province of provinceAndCityData) {
      if (province.children) {
        for (const city of province.children) {
          if (city.value === code) {
            return city.label
          }
        }
      }
    }
    return null
  },
  products: (data) => {
    item.value = data.row
    formProductShow.value = true
  },
  add: () => {
    formDrawerShow.value = true
    item.value = { id: '', area_path: ['33', '3301'], contacts: '', phone: '' }
  },
  edit: (data: TableSlotDefault) => {
    formDrawerShow.value = true
    item.value = data.row
    item.value.area_path = [data.row.province_code, data.row.city_code]
  },
  del: async (data: TableSlotDefault) => {
    await ElMessageBox.confirm('是否删除所选中数据', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(async () => {
      await delFactory(data.row.id).then(() => {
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
      await batchDeleteFactory(ids.value).then(() => {
        methods.refresh()
      })
    })
  },
  confirmDel: async () => {
    await delFactory(item.value.id).then(() => {
      methods.refresh()
    })
  },
  formConfirm: async () => {
    if (item.value.id) {
      await updateFactory(item.value).then((res) => {
        if (res && res.code == '000000') {
          methods.refresh()
          formDrawerShow.value = false
        }
      })
    } else {
      await saveFactory(item.value).then((res) => {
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
      320
  },
  search: async () => {
    await getFactoryPageApi({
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
          placeholder="厂家名称/联系人/手机号"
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
  <el-drawer v-model="formDrawerShow" destroy-on-close title="表单详情" direction="rtl">
    <template #default>
      <div><factory-form v-model="item" /></div>
    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="formDrawerShow = false">取消</el-button>
        <el-button type="primary" @click="methods.formConfirm">确认</el-button>
      </div>
    </template>
  </el-drawer>
  <Dialog title="产品" v-model="formProductShow" destroy-on-close>
    <product-form v-model="item" />
  </Dialog>
</template>
