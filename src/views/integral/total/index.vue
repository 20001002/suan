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
import totalForm from './form.vue'
import type { TotalType } from '@/api/integral/total/types'
import {
  getTotalPage,
  saveTotal,
  updateTotal,
  delTotal,
  batchDeleteTotal
} from '@/api/integral/total/index'
import { getApplicationPage } from '@/api/integral/application/index'
import moment from 'moment'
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
    field: 'uid',
    label: '用户',
    width: 200,
    align: 'center',
    headerAlign: 'center'
  },
  {
    field: 'score',
    label: '值',
    width: 100,
    align: 'right',
    headerAlign: 'center'
  },
  {
    field: 'modification_time',
    label: '修改日期',
    width: 180,
    align: 'center',
    headerAlign: 'center',
    slots: {
      default: (data) => {
        return (
          <ElText>
            {moment(new Date(data.row.modification_time * 1000)).format('YYYY-MM-DD hh:mm:ss')}
          </ElText>
        )
      }
    }
  },
  {
    field: 'creation_time',
    label: '创建日期',
    width: 180,
    align: 'center',
    headerAlign: 'center',
    slots: {
      default: (data) => {
        return (
          <ElText>
            {moment(new Date(data.row.creation_time * 1000)).format('YYYY-MM-DD hh:mm:ss')}
          </ElText>
        )
      }
    }
  },
  {
    field: 'remark',
    label: '描述'
  }
  // {
  //   field: 'oper',
  //   label: '操作',
  //   disabled: true,
  //   align: 'center',
  //   headerAlign: 'center',
  //   width: 150,
  //   fixed: 'right',
  //   slots: {
  //     default: (data) => {
  //       return (
  //         <ElButtonGroup>
  //           <ElButton type="success" icon={edithIcon} onClick={() => methods.edit(data)}></ElButton>
  //           <ElButton type="danger" icon={deleteIcon} onClick={() => methods.del(data)}></ElButton>
  //         </ElButtonGroup>
  //       )
  //     }
  //   }
  // }
])
const item = ref({} as Partial<TotalType>)
const keywords = ref('')
let data = ref([])
let applications = ref([])
const aid = ref()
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
    item.value = { id: '', code: '', name: '', remark: '' }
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
      await delTotal(data.row.id).then(() => {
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
      await batchDeleteTotal(ids.value).then(() => {
        methods.refresh()
      })
    })
  },
  confirmDel: async () => {
    await delTotal(item.value.id).then(() => {
      methods.refresh()
    })
  },
  formConfirm: async () => {
    if (item.value.id) {
      await updateTotal(item.value).then(() => {
        methods.refresh()
        formDrawerShow.value = false
      })
    } else {
      await saveTotal(item.value).then(() => {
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
    await getTotalPage({
      aid: aid.value,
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
  const app = await getApplicationPage({
    page_size: 1000,
    page_num: 1
  })
  applications.value = app.result.items
  if (app.result.items.length > 0) {
    aid.value = app.result.items[0].id
  }
  methods.search()
})
</script>
<template>
  <ContentWrap>
    <el-row :gutter="20" style="padding-bottom: 10px">
      <!-- <el-col :span="12">
        <el-button-group size="large">
          <el-button type="success" :icon="addIcon" @click="methods.add" />
          <el-button type="danger" :icon="batchDeleteIcon" @click="methods.batchDelete" />
          <el-button type="primary" :icon="refreshIcon" @click="methods.refresh" />
        </el-button-group>
      </el-col> -->
      <el-col :span="24">
        <el-input
          size="large"
          v-model="keywords"
          placeholder="请输入关键字"
          class="input-with-select"
        >
          <template #prepend>
            <el-select v-model="aid" placeholder="应用" size="large" style="width: 150px">
              <el-option v-for="v in applications" :label="v.name" :value="v.id" :key="v.id" />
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
      <div><total-form v-model="item" /></div>
    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="formDrawerShow = false">取消</el-button>
        <el-button type="primary" @click="methods.formConfirm">确认</el-button>
      </div>
    </template>
  </el-drawer>
</template>
