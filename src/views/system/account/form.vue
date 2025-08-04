<script setup lang="tsx">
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
    field: 'nickname',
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
    field: 'code',
    label: '编码',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'expire_date',
    label: '到期日期',
    component: 'DatePicker',
    componentProps: {
      valueFormat: 'x',
      on: {
        change: async () => {
          emit('update:modelValue', await formMethods.getFormData())
        }
      }
    }
  },
  // {
  //   field: 'area_path',
  //   label: '地区',
  //   component: 'Cascader',
  //   componentProps: {
  //     options: regionData,
  //     props: {
  //       multiple: false
  //     },
  //     on: {
  //       change: change
  //     }
  //   }
  // },
  {
    field: 'status',
    label: '状态',
    component: 'RadioButton',
    componentProps: {
      options: [
        {
          label: '启用',
          value: '1'
        },
        {
          label: '停用',
          value: '2'
        },
        {
          label: '锁定',
          value: '3'
        }
      ]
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
<style lang="less">
.el-icon.avatar-uploader-icon {
  width: 178px;
  height: 178px;
  font-size: 28px;
  color: #8c939d;
  text-align: center;
}
</style>
