<script setup lang="tsx">
import { ref, unref } from 'vue'
import { ContentWrap } from '@/components/ContentWrap'
import { Waterfall } from '@/components/Waterfall'
import { TableSlotDefault } from '@/components/Table'
import {
  ElRow,
  ElCol,
  ElButtonGroup,
  ElButton,
  ElInput,
  ElDrawer,
  ElMessageBox
} from 'element-plus'
import { useIcon } from '@/hooks/web/useIcon'
import { useTable } from '@/hooks/web/useTable'
import pictureForm from './form.vue'
import type { PictureType } from '@/api/files/picture/types'
import {
  getPicturePageApi,
  savePicture,
  updatePicture,
  delPicture,
  batchDeletePicture
} from '@/api/files/picture/index'
/**图标**/
const addIcon = useIcon({ icon: 'uil:plus' })
const searchIcon = useIcon({ icon: 'uil:search' })
const batchDeleteIcon = useIcon({ icon: 'uil:trash-alt' })
const refreshIcon = useIcon({ icon: 'uil:refresh' })
/**数据**/
const item = ref({} as Partial<PictureType>)
const data = ref<any>([])
const loading = ref(false)
const end = ref(false)
const formDrawerShow = ref(false)
const keywords = ref('')
const currentPage = ref(1)
const pageSize = ref(5)
const { tableMethods } = useTable()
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
      await delPicture(data.row.id).then(() => {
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
      await batchDeletePicture(ids.value).then(() => {
        methods.refresh()
      })
    })
  },
  confirmDel: async () => {
    await delPicture(item.value.id).then(() => {
      methods.refresh()
    })
  },
  formConfirm: async () => {
    if (item.value.id) {
      await updatePicture(item.value).then(() => {
        methods.refresh()
        formDrawerShow.value = false
      })
    } else {
      await savePicture(item.value).then(() => {
        methods.refresh()
        formDrawerShow.value = false
      })
    }
  },
  search: async () => {
    await getPicturePageApi({
      keywords: keywords.value,
      pageSize: pageSize.value,
      currentPage: currentPage.value
    }).then((res) => {
      loading.value = false
      data.value = [...unref(data), ...res.result.items]
      if (res.result.items.length < pageSize.value) {
        end.value = true
      }
    })
  },
  refresh: async () => {
    currentPage.value = 0
    data.value = []
    methods.search()
  },
  loadMore: () => {
    loading.value = true
    currentPage.value += 1
    methods.search()
  }
}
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
        >
          <template #append>
            <el-button :icon="searchIcon" @click="methods.refresh" />
          </template>
        </el-input>
      </el-col>
    </el-row>
    <Waterfall
      :data="data"
      :width="300"
      :loading="loading"
      :end="end"
      :props="{
        src: 'src'
      }"
      @load-more="methods.loadMore"
    />
  </ContentWrap>
  <el-drawer v-model="formDrawerShow" title="表单详情" direction="rtl">
    <template #default>
      <div><picture-form v-model="item" /></div>
    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="formDrawerShow = false">取消</el-button>
        <el-button type="primary" @click="methods.formConfirm">确认</el-button>
      </div>
    </template>
  </el-drawer>
</template>
