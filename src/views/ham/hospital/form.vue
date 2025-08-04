<script setup lang="ts">
import { Form } from '@/components/Form'
import { watch, reactive, onMounted } from 'vue'
import { FormSchema } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
import { regionData } from 'element-china-area-data'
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
    field: 'src',
    label: 'LOGO',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'name',
    label: '名称',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'short_name',
    label: '简称',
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
    field: 'area_path',
    label: '地区',
    component: 'Cascader',
    componentProps: {
      options: regionData,
      props: {
        multiple: false
      },
      on: {
        change: change
      }
    }
  },
  {
    field: 'address',
    label: '详细地址',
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
