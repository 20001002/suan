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
import type { TemplateType } from '@/api/msg/template/types'
import {
  getTypeList,
  getTemplatePage,
  saveTemplate,
  updateTemplate,
  delTemplate,
  batchDeleteTemplate
} from '@/api/msg/template/index'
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
    field: 'template_name',
    label: '名称',
    width: 200
  },
  {
    field: 'template_code',
    label: '编码',
    width: 180,
    align: 'center',
    headerAlign: 'center'
  },
  {
    field: 'template_type',
    label: '类型',
    width: 150,
    align: 'center',
    headerAlign: 'center',
    slots: {
      default: (data) => {
        switch (data.row.template_type) {
          case 2:
            return <ElText>验证码短信</ElText>
          case 0:
            return <ElText>短信通知</ElText>
          case 1:
            return <ElText>推广短信</ElText>
          case 7:
            return <ElText>数字短信</ElText>
          default:
            return <ElText></ElText>
        }
      }
    }
  },
  {
    field: 'template_content',
    label: '内容'
  },
  {
    field: 'audit_status',
    label: '审批状态',
    align: 'center',
    headerAlign: 'center',
    width: 100,
    slots: {
      default: (data) => {
        switch (data.row.audit_status) {
          case 'AUDIT_STATE_PASS':
            return <ElText>已通过</ElText>
          case 'AUDIT_STATE_INIT':
            return <ElText>审核中</ElText>
          case 'AUDIT_STATE_NOT_PASS':
            return <ElText>未通过</ElText>
          case 'AUDIT_STATE_CANCEL':
            return <ElText>已取消</ElText>
          default:
            return <ElText></ElText>
        }
      }
    }
  },
  {
    field: 'create_date',
    label: '创建日期',
    align: 'center',
    headerAlign: 'center',
    width: 180
  }
])
const item = ref({} as Partial<TemplateType>)
const keywords = ref('')
let data = ref([])
let types = ref([])
const type = ref()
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
      await delTemplate(data.row.id).then(() => {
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
      await batchDeleteTemplate(ids.value).then(() => {
        methods.refresh()
      })
    })
  },
  confirmDel: async () => {
    await delTemplate(item.value.id).then(() => {
      methods.refresh()
    })
  },
  formConfirm: async () => {
    if (item.value.id) {
      await updateTemplate(item.value).then(() => {
        methods.refresh()
        formDrawerShow.value = false
      })
    } else {
      await saveTemplate(item.value).then(() => {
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
    await getTemplatePage({
      keyword: keywords.value,
      type: type.value,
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
  const app = await getTypeList()
  types.value = app.result
  if (app.result.length > 0) {
    type.value = app.result[0].code
  }
  methods.search()
})
</script>
<template>
  <ContentWrap>
    <el-row :gutter="20" style="padding-bottom: 10px">
      <el-col :span="24">
        <el-select
          @change="methods.search()"
          v-model="type"
          placeholder="分类"
          size="large"
          style="width: 150px"
        >
          <el-option v-for="v in types" :label="v.desc" :value="v.code" :key="v.code" />
        </el-select>
        <!-- <el-input
          size="large"
          v-model="keywords"
          placeholder="请输入关键字"
          class="input-with-select"
        >
          <template #prepend>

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
        </el-input> -->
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
</template>
