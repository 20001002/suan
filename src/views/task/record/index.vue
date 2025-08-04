<script setup lang="tsx">
import { h, ref, unref, reactive, onMounted, watch } from 'vue'
import { ContentWrap } from '@/components/ContentWrap'
import { Table, TableColumn } from '@/components/Table'
import {
  ElRow,
  ElCol,
  ElButtonGroup,
  ElButton,
  ElInput,
  ElSpace,
  ElDivider,
  ElDrawer,
  ElPopover,
  ElCheckbox,
  ElText
} from 'element-plus'
import { useIcon } from '@/hooks/web/useIcon'
import { useTable } from '@/hooks/web/useTable'
import recordForm from './form.vue'
import type { RecordType } from '@/api/task/record/types'
import { getRecordPage } from '@/api/task/record/index'
/**图标**/
const searchIcon = useIcon({ icon: 'uil:search' })
const gridsIcon = useIcon({ icon: 'uil:grids' })
const refreshIcon = useIcon({ icon: 'uil:refresh' })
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
    field: 'trigger_name',
    label: '任务',
    width: 180
  },
  {
    field: 'trigger_group',
    label: '任务组',
    align: 'center',
    headerAlign: 'center',
    width: 180
  },
  {
    field: 'job_name',
    label: '作业',
    align: 'center',
    headerAlign: 'center',
    width: 180
  },
  {
    field: 'job_group',
    label: '分类',
    align: 'center',
    headerAlign: 'center',
    width: 180
  },
  {
    field: 'start_time',
    label: '开始时间',
    align: 'center',
    headerAlign: 'center',
    width: 180
  },
  {
    field: 'end_time',
    label: '结束时间',
    align: 'center',
    headerAlign: 'center',
    width: 180
  },
  {
    field: 'remark',
    label: '描述'
  },
  {
    field: 'status',
    label: '状态',
    width: 80,
    align: 'center',
    headerAlign: 'center',
    fixed: 'right',
    slots: {
      default: (data) => {
        switch (data.row.status) {
          case 'SUCCESS':
            return (
              <ElText tag="b" type="success">
                成功
              </ElText>
            )
          default:
            return (
              <ElText tag="b" type="danger">
                失败
              </ElText>
            )
        }
      }
    }
  }
])
const item = ref({} as Partial<RecordType>)
const keywords = ref('')
let data = ref([])
const formDrawerShow = ref(false)
const spacer = h(ElDivider, { direction: 'vertical' })
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)
const tableHeight = ref(600)
const { tableRegister } = useTable()
/**事件**/
const methods = {
  initHeight: async () => {
    tableHeight.value =
      (window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight) -
      320
  },
  search: async () => {
    await getRecordPage({
      keywords: keywords.value,
      pageSize: pageSize.value,
      currentPage: currentPage.value
    }).then((res) => {
      data.value = res.data.items
      total.value = res.data.total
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
      v-model:pageSize="pageSize"
      v-model:currentPage="currentPage"
      :pagination="{
        total: total
      }"
      @register="tableRegister"
    />
  </ContentWrap>
  <el-drawer v-model="formDrawerShow" title="表单详情" direction="rtl">
    <template #default>
      <div><record-form v-model="item" /></div>
    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="formDrawerShow = false">取消</el-button>
      </div>
    </template>
  </el-drawer>
</template>
