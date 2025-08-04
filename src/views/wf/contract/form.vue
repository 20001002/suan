<script setup lang="tsx">
import { watch, reactive, onMounted } from 'vue'
import { Form, FormSchema, SelectOption } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
import { ElOption } from 'element-plus'
import { getQuotationPageApi } from '@/api/wf/quotation/index'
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
    field: 'quotation_id',
    label: '报价单',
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
      const res = await getQuotationPageApi({
        pageSize: 100,
        currentPage: 1
      })
      return res.result.items
    }
  },
  {
    field: 'name',
    label: '合同名称',
    component: 'Input',
    componentProps: {
      placeholder: '不填会自动生成合同名称'
    }
  },
  {
    field: 'code',
    label: '合同编码',
    component: 'Input',
    componentProps: {
      placeholder: '不填会自动生成合同编码 LTV-0000000000'
    }
  },
  {
    field: 'sign_date',
    label: '签署日期',
    component: 'DatePicker',
    componentProps: {
      placeholder: '签署日期',
      on: {
        change: async () => {
          emit('update:modelValue', await formMethods.getFormData())
        }
      }
    }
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
