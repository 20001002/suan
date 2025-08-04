<script setup lang="tsx">
import { Form, FormSchema, SelectOption } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
import { ElOption } from 'element-plus'
import { ref, watch, reactive, onMounted } from 'vue'
import { regionData } from 'element-china-area-data'
import { getProductPageApi } from '@/api/wf/product/index'
import { filterVehicleModel, getVehicleModelPageApi } from '@/api/wf/vehiclemodel/index'
import { getFactorySimplePageApi } from '@/api/wf/factory/index'
const props = defineProps<{
  modelValue: any
}>()
watch(
  () => props.modelValue,
  (o) => {
    if (o.id != '') {
      formMethods.setValues(o)
    } else {
      formMethods.setValues(o)
    }
  }
)
const { formRegister, formMethods } = useForm()
const emit = defineEmits(['update:modelValue'])
const change = async () => {
  emit('update:modelValue', await formMethods.getFormData())
}
const products = ref([])
const factorys = ref([])
const product_id = ref()
const baiseSchema = reactive<FormSchema[]>([
  {
    field: 'ton_price',
    label: '吨价',
    component: 'Input',
    componentProps: { type: 'number' }
  }
])
const schema = reactive<FormSchema[]>([
  {
    field: 'name',
    label: '名称',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'phone',
    label: '联系电话',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'area_path',
    label: '地区',
    component: 'Cascader',
    componentProps: {
      options: regionData,
      props: {
        multiple: false
      },
      on: {
        change: change
      }
    }
  },
  {
    field: 'address',
    label: '详细地址',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'product_id',
    label: '产品',
    component: 'Select',
    componentProps: {
      multiple: false,
      filterable: true,
      remote: true,
      valueKey: 'id',
      remoteMethod: async (query: string) => {
        await getProductPageApi({
          keyword: query,
          page_size: 1000,
          page_num: 1
        }).then((res) => {
          products.value = res.result.items
        })
      },
      slots: {
        default: (options: SelectOption[]) => {
          return options?.map((v) => (
            <ElOption
              key={v.id}
              label={v.name + '-' + v.specification + '-' + v.standard_name}
              value={v.id}
            ></ElOption>
          ))
        }
      },
      on: {
        change: async (value) => {
          emit('update:modelValue', await formMethods.getFormData())
          product_id.value = value
          baiseSchema.forEach((f) => {
            schema.forEach((x, idx) => {
              if (x.field == f.field) {
                schema.splice(idx, 1)
              }
            })
          })
          products.value.forEach((c) => {
            if (c.id == value && c.pricing_method == 2) {
              schema.splice(5, 0, baiseSchema[0])
            }
          })

          getFactorys('')
        }
      }
    },
    optionApi: async () => {
      return products
    }
  },

  {
    field: 'factory_id',
    label: '厂家',
    component: 'Select',
    componentProps: {
      multiple: false,
      filterable: true,
      clearable: true,
      valueKey: 'id',
      remote: false,
      // remoteMethod: async (query: string) => {
      //   getFactorys(query)
      // },
      slots: {
        default: (options: SelectOption[]) => {
          return options?.map((v) => <ElOption key={v.id} label={v.name} value={v.id}></ElOption>)
        }
      },
      on: {
        change: async () => {
          emit('update:modelValue', await formMethods.getFormData())
        }
      }
    },
    optionApi: async () => {
      return factorys
    }
  },
  {
    field: 'quantity',
    label: '数量(米)',
    component: 'Input',
    componentProps: {
      type: 'number',
      on: {
        change: async (value) => {
          await filterVehicleModel({ product_id: product_id.value, quantity: value }).then(
            (res) => {
              emit('update:modelValue', { vehicle_model: res.result.id })
            }
          )
          emit('update:modelValue', await formMethods.getFormData())
        }
      }
    }
  },
  {
    field: 'vehicle_model',
    label: '车型',
    component: 'Select',
    componentProps: {
      multiple: false,
      valueKey: 'id',
      slots: {
        default: (options: SelectOption[]) => {
          return options?.map((v) => <ElOption key={v.id} label={v.name} value={v.id}></ElOption>)
        }
      },
      on: {
        change: async () => {
          emit('update:modelValue', await formMethods.getFormData())
        }
      }
    },
    optionApi: async () => {
      const res = await getVehicleModelPageApi({
        keyword: '',
        pageSize: 100,
        currentPage: 1
      })
      if (res.result.items.length > 0) {
        if (props.modelValue.vehicle_model == undefined) {
          emit('update:modelValue', { vehicle_model: res.result.items[0].id })
        }
      }
      return res.result.items
    }
  },
  {
    field: 'kilometer',
    label: '公里',
    component: 'Input',
    componentProps: { type: 'number' }
  },
  {
    field: 'remark',
    label: '备注',
    component: 'Input',
    componentProps: {
      type: 'textarea',
      rows: 5
    }
  }
])
const getProduct = async (query: string) => {
  await getProductPageApi({
    id: query,
    keyword: '',
    page_size: 1000,
    page_num: 1
  }).then((res) => {
    products.value = res.result.items
  })
}
const getFactorys = async (query: string) => {
  await getFactorySimplePageApi({
    product_id: product_id.value,
    keyword: query,
    page_size: 1000,
    page_num: 1
  }).then((res) => {
    if (res.code == '000000') {
      factorys.value = res.result.items
    } else {
      factorys.value = []
    }
  })
}
onMounted(() => {
  getProduct(props.modelValue.product_id)
  baiseSchema.forEach((f) => {
    schema.forEach((x, idx) => {
      if (x.field == f.field) {
        schema.splice(idx, 1)
      }
    })
  })
  setTimeout(() => {
    products.value.forEach((c) => {
      console.log(c)
      console.log(c.id == props.modelValue.product_id)
      if (c.id == props.modelValue.product_id && c.pricing_method == 2) {
        schema.splice(5, 0, baiseSchema[0])
      }
    })
  }, 500)
  getFactorys('')
  formMethods.setValues(props.modelValue)
})
</script>
<template>
  <Form
    @change="change"
    :schema="schema"
    label-width="auto"
    @register="formRegister"
    :isCol="false"
    :label-position="'right'"
  />
</template>
<style lang="less"></style>
