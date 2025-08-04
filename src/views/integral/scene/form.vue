<script setup lang="tsx">
import { ref, watch, reactive, onMounted } from 'vue'
import { Form, FormSchema, SelectOption } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
import { ElOption } from 'element-plus'
import { getSceneStatus, getSceneTypes } from '@/api/integral/scene/index'
import { getApplicationPage } from '@/api/integral/application/index'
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
    label: '应用',
    component: 'Select',
    componentProps: {
      multiple: false,
      valueKey: 'id',
      slots: {
        default: (options: SelectOption[]) => {
          return options?.map((v) => <ElOption label={v.name} value={v.id}></ElOption>)
        }
      },
      on: {
        change: async () => {
          emit('update:modelValue', await formMethods.getFormData())
        }
      }
    },
    optionApi: async () => {
      const app = await getApplicationPage({
        page_size: 1000,
        page_num: 1
      })
      if (app.result.items.length > 0) {
        if (props.modelValue.aid == undefined) {
          emit('update:modelValue', { aid: app.result.items[0].id })
        }
      }
      return app.result.items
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
      const types = await getSceneTypes()
      if (types.result.length > 0) {
        if (props.modelValue.type == undefined) {
          emit('update:modelValue', { type: types.result[0].code })
        }
      }
      return types.result
    }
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
      const status = await getSceneStatus()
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
