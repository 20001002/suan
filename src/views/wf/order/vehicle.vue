<script setup lang="tsx">
import { Form, FormSchema, SelectOption } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
import { ElOption } from 'element-plus'
import { ref, watch, reactive, onMounted } from 'vue'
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
const schema = reactive<FormSchema[]>([
  {
    field: 'order_id',
    label: '订单主键',
    hidden: true,
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'order_product_id',
    hidden: true,
    label: '订单产品主键',
    component: 'Input',
    componentProps: {}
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
        change: async (v) => {
          console.log(v)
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
      return res.result.items
    }
  }
])
onMounted(() => {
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
