<script setup lang="ts">
import { Form } from '@/components/Form'
import { ref, watch, reactive, onMounted } from 'vue'
import { FormSchema } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
import { regionData, provinceAndCityData } from 'element-china-area-data'
import type { DataItem } from 'element-china-area-data'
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
const areaOptions = ref([] as DataItem[])

const schema = reactive<FormSchema[]>([
  {
    field: 'name',
    label: '名称',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'area_path',
    label: '地区',
    component: 'Cascader',
    componentProps: {
      options: provinceAndCityData,
      props: {
        multiple: false
      },
      on: {
        change: change
      }
    }
  },
  {
    field: 'contacts',
    label: '联系人',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'phone',
    label: '联系电话',
    component: 'Input',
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
