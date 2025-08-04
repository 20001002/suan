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
import ruleForm from './form.vue'
import type { RuleType } from '@/api/sic/rule/types'
import { getRulePage, saveRule, updateRule, delRule, batchDeleteRule } from '@/api/sic/rule/index'
import { getScenePage } from '@/api/sic/scene/index'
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
    field: 'name',
    label: '名称'
  },
  {
    field: 'desc',
    label: '描述',
    slots: {
      default: (data) => {
        if (data.row.rule_type == 'DAYS') {
          return <ElText>{'每天签到,获得奖励'}</ElText>
        }
        if (data.row.rule_type == 'TOTAL_DAYS') {
          return <ElText>{'总计签到' + data.row.ext_info.rule.days + '天,获得奖励'}</ElText>
        }
        if (data.row.rule_type == 'CONSECUTIVE_DAYS') {
          return <ElText>{'连签签到' + data.row.ext_info.rule.days + '天,获得奖励'}</ElText>
        }
        if (data.row.rule_type == 'FESTIVAL') {
          return (
            <ElText>
              {data.row.ext_info.rule.start_date +
                '至' +
                data.row.ext_info.rule.end_date +
                ',签到获得奖励'}
            </ElText>
          )
        }
        return <ElText>{'未知规则'}</ElText>
      }
    }
  },
  {
    field: 'rule_type_desc',
    label: '规则类型',
    fixed: 'right',
    width: 100,
    align: 'center',
    headerAlign: 'center'
  },
  {
    field: 'reward_type_desc',
    label: '奖励类型',
    fixed: 'right',
    width: 100,
    align: 'center',
    headerAlign: 'center'
  },
  {
    field: 'status_desc',
    label: '状态',
    fixed: 'right',
    width: 100,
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
const item = ref({} as Partial<RuleType>)
const keywords = ref('')
const sid = ref('')
let data = ref([])
let scenes = ref([])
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
      name: '',
      ext_info: {
        rule: { days: 7, end_date: '', start_date: '' },
        reward: { url: '', param: { sid: '' } }
      }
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
      await delRule(data.row.id).then(() => {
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
      await batchDeleteRule(ids.value).then(() => {
        methods.refresh()
      })
    })
  },
  confirmDel: async () => {
    await delRule(item.value.id).then(() => {
      methods.refresh()
    })
  },
  formConfirm: async () => {
    if (item.value.id) {
      await updateRule(item.value).then(() => {
        methods.refresh()
        formDrawerShow.value = false
      })
    } else {
      await saveRule(item.value).then(() => {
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
    await getRulePage({
      search_count: true,
      sid: sid.value,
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
  const app = await getScenePage({
    page_size: 1000,
    page_num: 1
  })
  scenes.value = app.result.items
  if (app.result.items.length > 0) {
    sid.value = app.result.items[0].id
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
          clearable
        >
          <template #prepend>
            <el-select v-model="sid" placeholder="场景" size="large" style="width: 150px">
              <el-option v-for="v in scenes" :label="v.name" :value="v.id" :key="v.id" />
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
      <div><rule-form v-model="item" /></div>
    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="formDrawerShow = false">取消</el-button>
        <el-button type="primary" @click="methods.formConfirm">确认</el-button>
      </div>
    </template>
  </el-drawer>
</template>
