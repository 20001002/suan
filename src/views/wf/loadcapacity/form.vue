<script setup lang="tsx">
import { ref, watch, reactive, onMounted, onUpdated } from 'vue'
import { Form, FormSchema, SelectOption } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
import { ElOption } from 'element-plus'
import { getProductPageApi } from '@/api/wf/product/index'
import { getVehicleModelPageApi } from '@/api/wf/vehiclemodel/index'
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
const schema = reactive<FormSchema[]>([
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
          pageSize: 100,
          currentPage: 1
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
        }
      }
    },
    optionApi: async () => {
      return products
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
    field: 'min',
    label: '最小载重',
    component: 'Input',
    componentProps: { type: 'number' }
  },
  {
    field: 'max',
    label: '最大载重',
    component: 'Input',
    componentProps: { type: 'number' }
  },
  {
    field: 'unit',
    label: '单位',
    component: 'RadioButton',
    componentProps: {
      options: [
        {
          label: '米',
          value: '米'
        },
        {
          label: '吨',
          value: '吨'
        }
      ]
    }
  }
])

const getProduct = async (query) => {
  await getProductPageApi({
    id: query,
    keyword: '',
    pageSize: 100,
    currentPage: 1
  }).then((res) => {
    products.value = res.result.items
  })
}
onMounted(() => {
  getProduct(props.modelValue.product_id)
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
