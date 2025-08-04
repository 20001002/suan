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
  ElImage,
  ElText
} from 'element-plus'
import moment from 'moment'
import { useIcon } from '@/hooks/web/useIcon'
import { useTable } from '@/hooks/web/useTable'
import postForm from './form.vue'
import type { PostType } from '@/api/system/bbs/types'
import {
  getPostPageApi,
  statusPost,
  savePost,
  updatePost,
  delPost,
  batchDeletePost
} from '@/api/bbs/post/index'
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
    field: 'avatar',
    label: '头像',
    width: 80,
    align: 'center',
    headerAlign: 'center',
    slots: {
      default: (data) => {
        return (
          <ElImage
            style="width: 32px; height: 32px"
            zoomRate={1.2}
            maxScale={7.0}
            minScale={0.2}
            preview-teleported={true}
            preview-src-list={[data.row.avatar]}
            initialIndex={1}
            fit="fill"
            src={data.row.avatar}
          ></ElImage>
        )
      }
    }
  },
  {
    field: 'nickname',
    label: '昵称',
    width: 200
  },
  {
    field: 'type_desc',
    label: '类型',
    width: 80,
    align: 'center',
    headerAlign: 'center'
  },
  {
    field: 'count.BROWSE',
    label: '浏览',
    width: 80,
    align: 'right',
    headerAlign: 'center'
  },
  {
    field: 'count.LIKE',
    label: '点赞',
    width: 80,
    align: 'right',
    headerAlign: 'center'
  },
  {
    field: 'count.COMMENT',
    label: '评论',
    width: 80,
    align: 'right',
    headerAlign: 'center'
  },
  {
    field: 'count.COLLECT',
    label: '收藏',
    width: 80,
    align: 'right',
    headerAlign: 'center'
  },
  {
    field: 'count.FORWARD',
    label: '转发',
    width: 80,
    align: 'right',
    headerAlign: 'center'
  },
  {
    field: 'content',
    label: '内容'
  },
  {
    field: 'images',
    label: '图片',
    width: 80,
    slots: {
      default: (data) => {
        return (
          <ElImage
            style="width: 32px; height: 32px"
            zoomRate={1.2}
            maxScale={7.0}
            minScale={0.2}
            preview-teleported={true}
            preview-src-list={data.row.images}
            initialIndex={9}
            fit="fill"
            src={data.row.images[0]}
          ></ElImage>
        )
      }
    },
    align: 'center',
    headerAlign: 'center'
  },
  {
    field: 'creation_time',
    label: '发布时间',
    width: 170,
    align: 'center',
    headerAlign: 'center',
    slots: {
      default: (data) => {
        return (
          <ElText>{moment(new Date(data.row.creation_time * 1000)).format('YYYY-MM-DD')}</ElText>
        )
      }
    }
  },
  {
    field: 'status_desc',
    label: '状态',
    width: 80,
    align: 'right',
    headerAlign: 'center',
    fixed: 'right'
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
const item = ref({} as Partial<PostType>)
const keywords = ref('')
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
      await delPost(data.row.id).then(() => {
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
      await batchDeletePost(ids.value).then(() => {
        methods.refresh()
      })
    })
  },
  confirmDel: async () => {
    await delPost(item.value.id).then(() => {
      methods.refresh()
    })
  },
  formConfirm: async () => {
    if (item.value.id) {
      await statusPost(item.value).then(() => {
        methods.refresh()
        formDrawerShow.value = false
      })
    } else {
      await savePost(item.value).then(() => {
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
    await getPostPageApi({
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
      <div><post-form v-model="item" /></div>
    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="formDrawerShow = false">取消</el-button>
        <el-button type="primary" @click="methods.formConfirm">确认</el-button>
      </div>
    </template>
  </el-drawer>
</template>
