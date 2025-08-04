<script setup lang="tsx">
import { Form, FormSchema, SelectOption } from '@/components/Form'
import { watch, reactive, onMounted } from 'vue'
import { useForm } from '@/hooks/web/useForm'
import { ElOption } from 'element-plus'
import { getSceneStatus } from '@/api/count/scene/index'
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
    field: 'request',
    label: '请求',
    component: 'JsonEditor',
    componentProps: {}
  },
  {
    field: 'response',
    label: '响应',
    component: 'JsonEditor',
    componentProps: {}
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
