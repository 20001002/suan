<script setup lang="tsx">
import { h, ref, unref, reactive, onMounted, watch } from 'vue'
import { ContentWrap } from '@/components/ContentWrap'
import { Table, TableColumn, TableSlotDefault } from '@/components/Table'
import { Icon } from '@/components/Icon'
import {
  ElCard,
  ElRow,
  ElCol,
  ElButtonGroup,
  ElButton,
  ElInput,
  ElSpace,
  ElDivider,
  ElMessageBox,
  ElScrollbar
} from 'element-plus'
import { useIcon } from '@/hooks/web/useIcon'
import { useTable } from '@/hooks/web/useTable'
import {
  getFactoryPageApi,
  getFactoryProductsPage,
  saveFactoryProducts
} from '@/api/wf/factory/index'
import { getProductPageApi } from '@/api/wf/product/index'
/**图标**/
const addIcon = useIcon({ icon: 'uil:plus' })
const searchIcon = useIcon({ icon: 'uil:search' })
const deleteIcon = useIcon({ icon: 'uil:trash' })
/**数据**/
const accountColumns = reactive<TableColumn[]>([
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
    field: 'specification',
    label: '规格',
    width: 100
  },
  {
    field: 'standard_name',
    label: '标准',
    width: 100
  },
  {
    field: 'unit_price',
    label: '单价(元)',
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
    width: 80,
    fixed: 'right',
    slots: {
      default: (data) => {
        return (
          <ElButtonGroup>
            <ElButton type="danger" icon={deleteIcon} onClick={() => methods.del(data)}></ElButton>
          </ElButtonGroup>
        )
      }
    }
  }
])
const item = ref<any>()
const activeName = ref('account')
const roleKeywords = ref('')
const keywords = ref('')
const selectedProducts = ref<any>([])
const selectedAccount = ref({})
const formDrawerShow = ref(false)
const spacer = h(ElDivider, { direction: 'vertical' })
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)
const { tableRegister, tableMethods } = useTable()
const roles = ref([])
const products = ref<any>([])
const factoryProducts = ref<any>([])
const selectedRole = ref<any>({})
const tableHeight = ref(600)
/**事件**/
const methods = {
  add: () => {
    formDrawerShow.value = true
    item.value = { id: '', code: '', icon: 'ep:basketball', name: '', remark: '' }
  },
  rowAdd: (data: TableSlotDefault) => {
    formDrawerShow.value = true
    item.value = {
      id: '',
      parent_id: data.row.id,
      parent_name: data.row.name,
      code: '',
      icon: 'ep:basketball',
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
      methods.delProducts(selectedRole.value.id, [data.row.id])
    })
  },
  search: async () => {},
  getRoles: async () => {
    await getFactoryPageApi({
      search_count: true,
      keyword: roleKeywords.value,
      parent_id: '1',
      page_size: 20,
      page_num: 1
    }).then((res) => {
      roles.value = res.result.items
    })
  },
  selectAccount: (value) => {
    selectedAccount.value = value
  },
  refresh: async () => {
    methods.search()
  },
  tabChange: async () => {
    if (selectedRole.value.id) {
      await methods.roleClick(selectedRole.value)
    }
  },
  roleClick: async (row) => {
    selectedRole.value = row
    methods.getFactoryProducts()
  },
  getProducts: (query: string) => {
    getProductPageApi({
      keyword: query,
      page_size: 50,
      page_num: 1
    }).then((res) => {
      products.value = res.result.items
    })
  },
  getFactoryProducts: () => {
    getFactoryProductsPage({
      action: 'page',
      factory_id: selectedRole.value.id,
      keyword: keywords.value,
      page_size: 1000,
      page_num: 1
    }).then((res) => {
      factoryProducts.value = res.result.items
    })
  },
  addProducts: () => {
    saveFactoryProducts({
      action: 'create',
      factory_id: selectedRole.value.id,
      product_ids: selectedProducts.value
    }).then(() => {
      methods.getFactoryProducts()
    })
  },
  delProducts: (factory_id, product_ids) => {
    saveFactoryProducts({
      action: 'delete',
      factory_id: factory_id,
      product_ids: product_ids
    }).then(() => {
      methods.getFactoryProducts()
    })
  },
  initHeight: async () => {
    tableHeight.value =
      (window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight) -
      270
  },
  save: () => {
    ElMessageBox.confirm('是否保存所选中数据', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(async () => {})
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
  methods.getProducts('')
  methods.getRoles()
})
</script>
<template>
  <ContentWrap>
    <el-row>
      <el-col :span="6">
        <el-row style="padding-bottom: 10px">
          <el-col :span="23">
            <el-input
              clearable
              size="large"
              v-model="roleKeywords"
              placeholder="厂家名称"
              class="input-with-select"
            >
              <template #append>
                <el-space wrap :spacer="spacer">
                  <el-button :icon="searchIcon" @click="methods.getRoles" />
                </el-space>
              </template>
            </el-input> </el-col
        ></el-row>
        <el-scrollbar :height="tableHeight">
          <el-card
            type="border-card"
            v-for="role in roles"
            :key="role.id"
            :style="{ 'margin-right': ' 4%', 'margin-bottom': '10px' }"
            :shadow="role.id == selectedRole.id ? 'always' : 'Hover'"
            @click="methods.roleClick(role)"
            >{{ role.name }}</el-card
          ></el-scrollbar
        >
      </el-col>
      <el-col :span="18">
        <el-row :gutter="20" style="padding-bottom: 10px">
          <!-- <el-col :span="10"> -->
          <!-- <el-select
              v-model="selectedProducts"
              multiple
              clearable
              filterable
              remote
              reserve-keyword
              size="large"
              style="width: 100%"
              value-key="id"
              :remote-method="methods.getProducts"
              placeholder="选择产品"
            >
              <el-option
                v-for="prod in products"
                :key="prod.id"
                :label="prod.name"
                :value="prod.id"
              >
                <span style="float: left">{{
                  prod.name + '-' + prod.specification + '-' + prod.standard_name
                }}</span>
              </el-option>
            </el-select> -->
          <!-- </el-col>
          <el-col :span="2"> -->
          <!-- <el-button
              size="large"
              style="width: 100%"
              :icon="addIcon"
              @click="methods.addProducts"
          /> -->
          <!-- </el-col> -->
          <el-col :span="24">
            <el-input
              clearable
              size="large"
              v-model="keywords"
              placeholder="产品名称"
              class="input-with-select"
            >
              <template #append>
                <el-space wrap :spacer="spacer">
                  <el-button :icon="searchIcon" @click="methods.getFactoryProducts" />
                </el-space>
              </template>
            </el-input>
          </el-col>
        </el-row>
        <Table
          row-key="id"
          :columns="accountColumns"
          :height="tableHeight"
          stripe
          :data="factoryProducts"
        />
      </el-col>
    </el-row>
  </ContentWrap>
</template>
