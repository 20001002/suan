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
  ElPopover,
  ElCheckbox
} from 'element-plus'
import { useIcon } from '@/hooks/web/useIcon'
import { useTable } from '@/hooks/web/useTable'
import { getLoginLogPageApi } from '@/api/log/login/index'
/**图标**/
const searchIcon = useIcon({ icon: 'uil:search' })
const gridsIcon = useIcon({ icon: 'uil:grids' })
const refreshIcon = useIcon({ icon: 'uil:refresh' })
/**数据**/
const columns = reactive<TableColumn[]>([
  {
    field: 'id',
    label: '序号',
    type: 'index',
    align: 'center',
    headerAlign: 'center'
  },
  {
    field: 'account_name',
    label: '账号',
    width: 200
  },
  {
    field: 'push_clientid',
    label: '客户端标识',
    width: 220,
    align: 'center',
    headerAlign: 'center'
  },
  {
    field: 'device_brand',
    label: '品牌'
  },
  {
    field: 'device_type',
    label: '类型',
    width: 120,
    align: 'center',
    headerAlign: 'center'
  },
  {
    field: 'device_model',
    label: '型号',
    width: 140,
    align: 'center',
    headerAlign: 'center'
  },
  {
    field: 'os_name',
    label: '系统名称',
    width: 180,
    align: 'center',
    headerAlign: 'center'
  },
  {
    field: 'os_version',
    label: '系统版本',
    align: 'center',
    width: 100,
    headerAlign: 'center'
  },
  {
    field: 'rom_name',
    label: 'ROM名称',
    width: 180
  },
  {
    field: 'rom_version',
    label: 'ROM版本',
    width: 170
  },
  {
    field: 'creation_time',
    label: '记录时间',
    width: 170,
    align: 'center',
    headerAlign: 'center'
  }
])
const keywords = ref('')
let data = ref([])
const spacer = h(ElDivider, { direction: 'vertical' })
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)
const { tableRegister } = useTable()
/**事件**/
const methods = {
  search: async () => {
    await getLoginLogPageApi({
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
onMounted(() => {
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
      height="600px"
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
