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
  ElSelect,
  ElOption,
  ElDialog
} from 'element-plus'
import { useIcon } from '@/hooks/web/useIcon'
import { Icon } from '@/components/Icon'
import { useTable } from '@/hooks/web/useTable'
import departmentForm from './form.vue'
import type { DepartmentType } from '@/api/system/department/types'
import {
  getDepartmentPagetApi,
  saveDepartment,
  updateDepartment,
  delDepartment,
  batchDeleteDepartment,
  listDepartmentUser,
  createDepartmentUser,
  deleteDepartmentUser,
  batchDeleteDepartmentUser
} from '@/api/system/department/index'
import { getUserPageApi } from '@/api/system/user/index'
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
    label: '名称',
    width: 200
  },
  {
    field: 'remark',
    label: '描述'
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
            <ElButton type="success" icon={addIcon} onClick={() => methods.rowAdd(data)} />
            <ElButton type="success" icon={edithIcon} onClick={() => methods.edit(data)}></ElButton>
            <ElButton type="danger" icon={deleteIcon} onClick={() => methods.del(data)}></ElButton>
          </ElButtonGroup>
        )
      }
    }
  }
])

const userColumns = reactive<TableColumn[]>([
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
    label: '名称',
    width: 200
  },
  {
    field: 'sex',
    label: '性别',
    width: 60,
    align: 'center',
    headerAlign: 'center',
    slots: {
      default: (data) => {
        return (
          <Icon
            size={26}
            color={data.row.sex == 1 ? 'red' : 'green'}
            icon={data.row.sex == 1 ? 'ep:male' : 'ep:female'}
          ></Icon>
        )
      }
    }
  },
  {
    field: 'remark',
    label: '描述'
  },
  {
    field: 'oper',
    label: '操作',
    disabled: true,
    align: 'center',
    headerAlign: 'center',
    width: 80,
    fixed: 'right',
    slots: {
      default: (data) => {
        return (
          <ElButtonGroup>
            <ElButton
              type="danger"
              icon={deleteIcon}
              onClick={() => methods.delUser(data.row)}
            ></ElButton>
          </ElButtonGroup>
        )
      }
    }
  }
])
const item = ref({} as Partial<DepartmentType>)
const selectItem = ref({} as Partial<DepartmentType>)
const keywords = ref('')
let data = ref([])
let users = ref([])
let userList = ref([])
let selectUsers = ref([])
const formDrawerShow = ref(false)
const formUserShow = ref(false)
const loading = ref(false)
const spacer = h(ElDivider, { direction: 'vertical' })
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)
const { tableRegister, tableMethods } = useTable()
/**事件**/
const methods = {
  add: () => {
    formDrawerShow.value = true
    item.value = { id: '', code: '', status: '1', icon: 'ep:basketball', name: '', remark: '' }
  },
  rowAdd: (data: TableSlotDefault) => {
    formDrawerShow.value = true
    item.value = {
      id: '',
      name: '',
      parent_id: data.row.id,
      parent_name: data.row.name,
      code: '',
      icon: 'ep:basketball',
      status: '1',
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
      await delDepartment(data.row.id).then(() => {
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
      await batchDeleteDepartment(ids.value).then(() => {
        methods.refresh()
      })
    })
  },
  formConfirm: async () => {
    if (item.value.id) {
      await updateDepartment(item.value).then(() => {
        methods.refresh()
        formDrawerShow.value = false
      })
    } else {
      await saveDepartment(item.value).then(() => {
        methods.refresh()
        formDrawerShow.value = false
      })
    }
  },
  delUser: async (row) => {
    await deleteDepartmentUser({ user_id: row.id, dept_id: selectItem.value.id }).then(() => {
      listDepartmentUser({ id: selectItem.value.id }).then((res) => {
        users.value = res.result
      })
    })
  },
  batchDeleteUser: async (row) => {
    await batchDeleteDepartmentUser({ user_id: row.id, dept_id: selectItem.value.id }).then(() => {
      listDepartmentUser({ id: selectItem.value.id }).then((res) => {
        users.value = res.result
      })
    })
  },
  createUser: async () => {
    const tmp = []
    selectUsers.value.forEach((x) => {
      tmp.push({ dept_id: selectItem.value.id, user_id: x })
    })
    createDepartmentUser(tmp).then(() => {
      console.log(selectItem.value.id)
      listDepartmentUser({ id: selectItem.value.id }).then((res) => {
        users.value = res.result
        formUserShow.value = false
      })
    })
  },
  getUsers: async (row) => {
    selectItem.value = row
    listDepartmentUser({ id: row.id }).then((res) => {
      users.value = res.result
    })
  },
  search: async () => {
    await getDepartmentPagetApi({
      search_count: true,
      keyword: keywords.value,
      parent_id: 1,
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
onMounted(() => {
  methods.search()
})
</script>
<template>
  <ContentWrap>
    <el-row :gutter="20">
      <el-col :span="12">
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
          highlight-current-row
          row-key="id"
          :columns="columns"
          height="600px"
          stripe
          :data="data"
          v-model:pageSize="pageSize"
          v-model:currentPage="currentPage"
          @row-click="methods.getUsers"
          :pagination="{
            total: total
          }"
          @register="tableRegister"
        />
      </el-col>
      <el-col :span="12">
        <el-row :gutter="20" style="padding-bottom: 10px">
          <el-col :span="12">
            <el-button-group size="large">
              <el-button
                type="success"
                :disabled="selectItem.id == undefined"
                :icon="addIcon"
                @click="formUserShow = true"
              />
              <!-- <el-button type="danger" :icon="batchDeleteIcon" @click="methods.batchDelete" /> -->
              <!-- <el-button type="primary" :icon="refreshIcon" @click="methods.refresh" /> -->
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
          :columns="userColumns"
          height="600px"
          stripe
          :data="users"
          @register="tableRegister"
        />
      </el-col>
    </el-row>
  </ContentWrap>
  <el-drawer v-model="formDrawerShow" destroy-on-close title="表单详情" direction="rtl">
    <template #default>
      <div><department-form v-model="item" /></div>
    </template>
    <template #footer>
      <div style="flex: auto">
        <el-button @click="formDrawerShow = false">取消</el-button>
        <el-button type="primary" @click="methods.formConfirm">确认</el-button>
      </div>
    </template>
  </el-drawer>
  <el-dialog v-model="formUserShow" title="用户" width="500">
    <el-select
      v-model="selectUsers"
      multiple
      filterable
      remote
      placeholder="请选择用户"
      remote-show-suffix
      :remote-method="
        (query) => {
          getUserPageApi({ keyword: query, page_size: 50, page_num: 1 }).then((res) => {
            userList = res.result.items
          })
        }
      "
      :loading="loading"
      style="width: 100%"
    >
      <el-option v-for="u in userList" :key="u.id" :label="u.name" :value="u.id" />
    </el-select>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="formUserShow = false">取消</el-button>
        <el-button type="primary" @click="methods.createUser"> 保存 </el-button>
      </div>
    </template>
  </el-dialog>
</template>
