<script setup lang="tsx">
import { Form } from '@/components/Form'
import { watch, reactive, onMounted } from 'vue'
import { FormSchema, SelectOption } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
import { ElOption } from 'element-plus'
import { getGroupPage } from '@/api/task/group/index'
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
    field: 'job_class_name',
    label: '方式',
    component: 'Select',
    componentProps: {
      clearable: false,
      options: [
        {
          label: 'HTTP调用',
          value: 'cn.grassknife.scheduler.service.job.HttpJob'
        },
        {
          label: '消息队列',
          value: '2'
        }
      ]
    }
  },
  {
    field: 'description',
    label: '名称',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'job_group',
    label: '分类',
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
        type: 1,
        pageSize: 100,
        currentPage: 1
      })
      return res.result.items
    }
  },
  {
    field: 'params',
    label: '参数',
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
