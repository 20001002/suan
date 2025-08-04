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
    field: 'platform_name',
    label: '平台',
    component: 'Select',
    componentProps: {}
  },
  {
    field: 'name',
    label: '标题',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'content',
    label: '内容',
    component: 'Input',
    componentProps: {
      type: 'textarea',
      rows: 5
    }
  },
  {
    field: 'tags',
    label: '标签',
    component: 'Select',
    componentProps: {}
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
