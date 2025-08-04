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
    field: 'sex',
    label: '性别',
    component: 'RadioButton',
    componentProps: {
      options: [
        {
          label: '男',
          value: 1
        },
        {
          label: '女',
          value: 2
        },
        {
          label: '保密',
          value: 0
        }
      ]
    }
  },
  {
    field: 'phone',
    label: '手机',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'age',
    label: '年龄',
    component: 'InputNumber',
    componentProps: {}
  },
  {
    field: 'relation',
    label: '关系',
    component: 'RadioButton',
    componentProps: {
      options: [
        {
          label: '夫妻',
          value: '夫妻'
        },
        {
          label: '子女',
          value: '子女'
        },
        {
          label: '亲戚',
          value: '亲戚'
        },
        {
          label: '父母',
          value: '父母'
        },
        {
          label: '朋友',
          value: '朋友'
        },
        {
          label: '同事',
          value: '同事'
        }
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
