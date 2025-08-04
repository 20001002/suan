<script setup lang="tsx">
import { watch, reactive, onMounted } from 'vue'
import { FormSchema, SelectOption, Form } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
import { getActionPageApi } from '@/api/system/action/index'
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
    field: 'car_number',
    label: '车牌',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    componentProps: {
      options: [
        {
          label: '装载配车',
          value: '30'
        },
        {
          label: '已经发车',
          value: '40'
        }
      ],
      on: {
        change: async () => {
          emit('update:modelValue', await formMethods.getFormData())
        }
      }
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
