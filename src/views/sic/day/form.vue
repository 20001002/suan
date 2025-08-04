<script setup lang="tsx">
import { Form, FormSchema, SelectOption } from '@/components/Form'
import { watch, reactive, onMounted } from 'vue'
import { useForm } from '@/hooks/web/useForm'
import { ElOption } from 'element-plus'
import { getSignInType } from '@/api/sic/day/index'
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
    field: 'aid',
    label: '账号',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'uid',
    label: '用户',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'date_time',
    label: '到期日期',
    component: 'DatePicker',
    componentProps: {
      valueFormat: 'x',
      on: {
        change: async () => {
          emit('update:modelValue', await formMethods.getFormData())
        }
      }
    }
  },
  {
    field: 'type',
    label: '类型',
    component: 'Select',
    componentProps: {
      multiple: false,
      valueKey: 'code',
      slots: {
        default: (options: SelectOption[]) => {
          return options?.map((v) => <ElOption label={v.desc} value={v.code}></ElOption>)
        }
      },
      on: {
        change: async () => {
          emit('update:modelValue', await formMethods.getFormData())
        }
      }
    },
    optionApi: async () => {
      const status = await getSignInType()
      if (status.result.length > 0) {
        if (props.modelValue.status == undefined) {
          emit('update:modelValue', { status: status.result[0].code })
        }
      }
      return status.result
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
