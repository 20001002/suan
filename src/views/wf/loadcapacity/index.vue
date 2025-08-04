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
  ElMessageBox,
  ElPopover,
  ElCheckbox,
  ElMessage,
  ElUpload,
  ElTooltip,
  ElSelect,
  ElOption
} from 'element-plus'
import { useIcon } from '@/hooks/web/useIcon'
import { useTable } from '@/hooks/web/useTable'
import loadcapacityForm from './form.vue'
import type { LoadCapacityType } from '@/api/wf/loadcapacity/types'
import {
  getLoadCapacityPageApi,
  saveLoadCapacity,
  updateLoadCapacity,
  delLoadCapacity,
  batchDeleteLoadCapacity
} from '@/api/wf/loadcapacity/index'
import { getVehicleModelPageApi } from '@/api/wf/vehiclemodel/index'
import { useUserStoreWithOut } from '@/store/modules/user'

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
    field: 'vehicle_model_name',
    label: '车型',
    width: 200
  },
  {
    field: 'product_name',
    label: '产品'
  },
  {
    field: 'specification',
    label: '规格',
    width: 180
  },
  {
    field: 'standard_name',
    label: '标准',
    width: 180
  },
  {
    field: 'min',
    label: '最小载重',
    width: 100,
    align: 'right',
    headerAlign: 'center'
  },
  {
    field: 'max',
    label: '最大载重',
    width: 100,
    align: 'right',
    headerAlign: 'center'
  },
  {
    field: 'unit',
    label: '单位',
    width: 80,
    align: 'center',
    headerAlign: 'center'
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
const item = ref({} as Partial<LoadCapacityType>)
const keywords = ref('')
const vehicle_model = ref('')
const vehicle_models = ref<any>([])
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
      id: '',
      code: '',
      product_id: '',
      unit: '米',
      min: 0,
      max: 1000,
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
      await delLoadCapacity(data.row.id).then(() => {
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
      await batchDeleteLoadCapacity(ids.value).then(() => {
        methods.refresh()
      })
    })
  },
  confirmDel: async () => {
    await delLoadCapacity(item.value.id).then(() => {
      methods.refresh()
    })
  },
  formConfirm: async () => {
    if (item.value.id) {
      await updateLoadCapacity(item.value).then((res) => {
        if (res && res.code == '000000') {
          methods.refresh()
          formDrawerShow.value = false
        }
      })
    } else {
      await saveLoadCapacity(item.value).then((res) => {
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
    await getLoadCapacityPageApi({
      search_count: true,
      vehicle_model: vehicle_model.value,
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
  },
  upload: () => {
    const inputElement = uploadRef.value?.$el.querySelector('input[type="file"]')
    if (inputElement) {
      inputElement.click()
    }
  },
  download: () => {
    window.open('https://www.laotulv.com.cn/load_capacity.xlsx', '_blank')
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
  await getVehicleModelPageApi({ page_size: 1000, page_num: 1 }).then((res) => {
    if (res.code == '000000') {
      vehicle_models.value = res.result.items
    }
  })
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
            <el-button type="success" :icon="uploadIcon" @click="methods.upload" />
          </el-tooltip>
          <el-tooltip effect="dark" content="模板" placement="top-start">
            <el-button type="warning" :icon="downloadIcon" @click="methods.download" />
          </el-tooltip>
        </el-button-group>
        <el-upload
          ref="uploadRef"
          action="api/wf/loadcapacity/import"
          accept=".xlsx"
          :show-file-list="false"
          :headers="{ Authorization: userStore.getToken }"
          method="post"
          :auto-upload="true"
          :on-success="
            (res) => {
              if (res.code == '000000') {
                ElMessage({
                  message: '车型配重导入成功.',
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
          placeholder="请输入关键字"
          class="input-with-select"
        >
          <template #prepend>
            <el-select
              clearable
              v-model="vehicle_model"
              placeholder="车型"
              size="large"
              style="width: 100px"
            >
              <el-option v-for="v in vehicle_models" :label="v.name" :value="v.id" :key="v.id" />
            </el-select>
          </template>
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
      <div><loadcapacity-form v-model="item" /></div>
    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="formDrawerShow = false">取消</el-button>
        <el-button type="primary" @click="methods.formConfirm">确认</el-button>
      </div>
    </template>
  </el-drawer>
</template>
