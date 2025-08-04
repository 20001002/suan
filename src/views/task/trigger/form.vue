<script setup lang="tsx">
import { Form } from '@/components/Form'
import { watch, reactive, onMounted } from 'vue'
import { FormSchema, SelectOption } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
import { ElOption } from 'element-plus'
import { getGroupPage } from '@/api/task/group/index'
import { getJobPage } from '@/api/task/job/index'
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
    field: 'description',
    label: '名称',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'job_name',
    label: '作业',
    component: 'Select',
    componentProps: {
      valueKey: 'job_name',
      slots: {
        default: (options: SelectOption[]) => {
          return options?.map((v) => (
            <ElOption key={v.id} label={v.description} value={v.job_name}></ElOption>
          ))
        }
      },
      on: {
        change: async () => {
          emit('update:modelValue', await formMethods.getFormData())
        }
      }
    },
    optionApi: async () => {
      const res = await getJobPage({
        type: 2,
        pageSize: 1000,
        currentPage: 1
      })
      return res.result.items
    }
  },
  {
    field: 'trigger_group',
    label: '分组',
    component: 'Select',
    componentProps: {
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
      const res = await getGroupPage({
        type: 2,
        pageSize: 1000,
        currentPage: 1
      })
      return res.result.items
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
