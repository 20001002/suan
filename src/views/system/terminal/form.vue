<script setup lang="tsx">
import { Form, FormSchema, SelectOption } from '@/components/Form'
import { watch, reactive, onMounted } from 'vue'
import { useForm } from '@/hooks/web/useForm'
import { ElOption } from 'element-plus'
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
    field: 'client_name',
    label: '客户端名称',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'client_id',
    label: '客户端标识',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'client_authentication_methods',
    label: '授权模式',
    component: 'Select',
    componentProps: {
      multiple: true,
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
      return [
        { id: 'client_secret_post', name: 'POST模式' },
        { id: 'client_secret_basic', name: '基础模式' }
      ]
    }
  },
  {
    field: 'scopes',
    label: '授权范围',
    component: 'Select',
    componentProps: {
      multiple: true,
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
      return [
        { id: 'read', name: '读取' },
        { id: 'write', name: '写入' }
      ]
    }
  },
  {
    field: 'authorization_grant_types',
    label: '授权类型',
    component: 'Select',
    componentProps: {
      multiple: true,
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
      return [
        { id: 'password', name: '密码模式' },
        { id: 'refresh_token', name: '令牌刷新' },
        { id: 'authorization_code', name: '授权码模式' }
      ]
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
