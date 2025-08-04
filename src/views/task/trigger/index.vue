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
  ElText,
  ElSelect,
  ElOption
} from 'element-plus'
import { useIcon } from '@/hooks/web/useIcon'
import { useTable } from '@/hooks/web/useTable'
import triggerForm from './form.vue'
import type { TriggerType } from '@/api/task/trigger/types'
import {
  getTriggerPage,
  saveTrigger,
  updateTrigger,
  delTrigger,
  batchDeleteTrigger
} from '@/api/task/trigger/index'
import { getGroupPage } from '@/api/task/group/index'
import { GroupType } from '@/api/task/group/types'
/**图标**/
const addIcon = useIcon({ icon: 'uil:plus' })
const searchIcon = useIcon({ icon: 'uil:search' })
const gridsIcon = useIcon({ icon: 'uil:grids' })
const batchDeleteIcon = useIcon({ icon: 'uil:trash-alt' })
const deleteIcon = useIcon({ icon: 'uil:trash' })
const refreshIcon = useIcon({ icon: 'uil:refresh' })
const edithIcon = useIcon({ icon: 'uil:edit' })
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
    field: 'description',
    label: '名称',
    width: 200
  },
  {
    field: 'job_description',
    label: '作业',
    align: 'center',
    headerAlign: 'center',
    width: 200
  },
  {
    field: 'trigger_group_name',
    label: '分组',
    align: 'center',
    headerAlign: 'center',
    width: 100
  },
  {
    field: 'job_data',
    label: '参数'
  },
  {
    field: 'trigger_state',
    label: '状态',
    width: 100,
    align: 'center',
    headerAlign: 'center',
    fixed: 'right',
    slots: {
      default: (data) => {
        switch (data.row.trigger_state) {
          case 'WAITING':
            return (
              <ElText tag="b" type="warning">
                准备就绪
              </ElText>
            )
          case 'ACQUIRED':
            return (
              <ElText tag="b" type="success">
                开始处理
              </ElText>
            )
          case 'BLOCKED':
            return (
              <ElText tag="b" type="danger">
                任务阻塞
              </ElText>
            )
          case 'PAUSED':
            return (
              <ElText tag="b" type="danger">
                暂时停止
              </ElText>
            )
          case 'COMPLETE':
            return (
              <ElText tag="b" type="success">
                处理完成
              </ElText>
            )
          case 'ERROR':
            return (
              <ElText tag="b" type="danger">
                任务异常
              </ElText>
            )
          case 'EXECUTING':
            return (
              <ElText tag="b" type="success">
                正在执行
              </ElText>
            )
          case 'PAUSED_BLOCKED':
            return (
              <ElText tag="b" type="danger">
                暂停阻塞
              </ElText>
            )
          default:
            return (
              <ElText tag="b" type="info">
                已经删除
              </ElText>
            )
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
            <ElButton type="success" icon={edithIcon} onClick={() => methods.edit(data)}></ElButton>
            <ElButton type="danger" icon={deleteIcon} onClick={() => methods.del(data)}></ElButton>
          </ElButtonGroup>
        )
      }
    }
  }
])
const item = ref({} as Partial<TriggerType>)
const queryParams = ref({ keywords: '', group_id: '' })
let data = ref([])
let groups = ref([] as Partial<GroupType>[])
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
    item.value = { job_name: '', trigger_group: '', trigger_name: '', job_data: '', start_time: '' }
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
      await delTrigger(data.row).then(() => {
        methods.refresh()
      })
    })
  },
  batchDelete: async () => {
    await ElMessageBox.confirm('是否删除所选中数据', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(async () => {
      await batchDeleteTrigger(await tableMethods.getSelectionRows()).then(() => {
        methods.refresh()
      })
    })
  },
  confirmDel: async () => {
    await delTrigger(item.value.id).then(() => {
      methods.refresh()
    })
  },
  formConfirm: async () => {
    if (item.value.id) {
      await updateTrigger(item.value).then(() => {
        methods.refresh()
        formDrawerShow.value = false
      })
    } else {
      await saveTrigger(item.value).then(() => {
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
  getGroups: async () => {
    await getGroupPage({
      type: 2,
      pageSize: 1000,
      currentPage: 1
    }).then((res) => {
      groups.value = res.result.items
    })
  },
  search: async () => {
    await getTriggerPage({
      search_count: true,
      keywords: queryParams.value.keywords,
      group_id: queryParams.value.group_id,
      pageSize: pageSize.value,
      currentPage: currentPage.value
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
  methods.getGroups()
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
          v-model="queryParams.keywords"
          placeholder="请输入关键字"
          class="input-with-select"
        >
          <template #prepend>
            <el-select
              size="large"
              v-model="queryParams.group_id"
              placeholder="选择分组"
              clearable
              style="width: 200px"
            >
              <el-option v-for="i in groups" :key="i.id" :label="i.name" :value="i.id" />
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
  <el-drawer v-model="formDrawerShow" title="表单详情" direction="rtl">
    <template #default>
      <div><trigger-form v-model="item" /></div>
    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="formDrawerShow = false">取消</el-button>
        <el-button type="primary" @click="methods.formConfirm">确认</el-button>
      </div>
    </template>
  </el-drawer>
</template>
