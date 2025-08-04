<script setup lang="tsx">
import { ref, watch, reactive, onMounted } from 'vue'
import { Form, FormSchema, SelectOption } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
import { ElOption } from 'element-plus'
import { getRecordStatus, getRecordTypes } from '@/api/msg/record/index'
import { getTypeList } from '@/api/msg/sign/index'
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
    field: 'type',
    label: '分类',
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
      const types = await getRecordTypes()
      if (types.result.length > 0) {
        if (props.modelValue.type == undefined) {
          emit('update:modelValue', { type: types.result[0].code })
        }
      }
      return types.result
    }
  },
  {
    field: 'purveyor',
    label: '供应商',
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
      const purveyor = await getTypeList()
      if (purveyor.result.length > 0) {
        if (props.modelValue.purveyor == undefined) {
          emit('update:modelValue', { purveyor: purveyor.result[0].code })
        }
      }
      return purveyor.result
    }
  },
  {
    field: 'name',
    label: '名称',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'code',
    label: '编码',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'sign_name',
    label: '签名',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'template_code',
    label: '模板',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'status',
    label: '状态',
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
      const status = await getRecordStatus()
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
