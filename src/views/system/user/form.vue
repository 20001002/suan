<script setup lang="ts">
import { Form } from '@/components/Form'
import { watch, reactive, onMounted } from 'vue'
import { FormSchema } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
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
    field: 'name',
    label: '名称',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'id_card',
    label: '身份证号',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'phone',
    label: '手机号',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'email',
    label: '电子邮箱',
    component: 'Input',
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
