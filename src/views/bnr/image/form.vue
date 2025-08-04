<script setup lang="tsx">
import { Form, FormSchema, SelectOption } from '@/components/Form'
import { watch, reactive, onMounted } from 'vue'
import { useForm } from '@/hooks/web/useForm'
import { ElOption, ElMessage, ElMessageBox } from 'element-plus'
import { getImageStatus } from '@/api/bnr/image/index'
import { useUserStoreWithOut } from '@/store/modules/user'
import { Icon } from '@/components/Icon'
import { getScenePageApi } from '@/api/bnr/scene/index'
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

const userStore = useUserStoreWithOut()
const schema = reactive<FormSchema[]>([
  {
    field: 'sid',
    label: '场景',
    component: 'Select',
    componentProps: {
      multiple: false,
      valueKey: 'id',
      slots: {
        default: (options: SelectOption[]) => {
          return options?.map((v) => <ElOption label={v.name} value={v.id}></ElOption>)
        }
      },
      on: {
        change: async () => {
          emit('update:modelValue', await formMethods.getFormData())
        }
      }
    },
    optionApi: async () => {
      const status = await getScenePageApi({ page_size: 1000, page_num: 1 })
      if (status.result.items.length > 0) {
        if (props.modelValue.sid == undefined) {
          emit('update:modelValue', { status: status.result.items[0].id })
        }
      }
      return status.result.items
    }
  },
  {
    field: 'name',
    label: '标题',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'path',
    label: '图片地址',
    component: 'Input',
    componentProps: {}
  },
  // {
  //   field: 'file',
  //   label: '图片',
  //   component: 'Upload',
  //   componentProps: {
  //     limit: 3,
  //     headers: { Authorization: userStore.getToken },
  //     listType: 'picture-card',
  //     action: 'api/files/picture/upload',
  //     // fileList: ,
  //     multiple: true,
  //     onPreview: (uploadFile) => {
  //       console.log(uploadFile)
  //     },
  //     onRemove: (file) => {
  //       console.log(file)
  //     },
  //     beforeRemove: (uploadFile) => {
  //       return ElMessageBox.confirm(`Cancel the transfer of ${uploadFile.name} ?`).then(
  //         () => true,
  //         () => false
  //       )
  //     },
  //     onExceed: (files, uploadFiles) => {
  //       ElMessage.warning(
  //         `The limit is 3, you selected ${files.length} files this time, add up to ${
  //           files.length + uploadFiles.length
  //         } totally`
  //       )
  //     },
  //     slots: {
  //       default: () => {
  //         return <Icon size={64} icon="uil:plus" />
  //       }
  //     }
  //   }
  // },
  {
    field: 'url',
    label: '跳转路由',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'start_time',
    label: '开始时间',
    component: 'DatePicker',
    componentProps: {
      type: 'datetime',
      format: 'YYYY-MM-DD HH:mm:ss',
      valueFormat: 'x',
      on: {
        change: async () => {
          emit('update:modelValue', await formMethods.getFormData())
        }
      }
    }
  },
  {
    field: 'end_time',
    label: '结束时间',
    component: 'DatePicker',
    componentProps: {
      type: 'datetime',
      format: 'YYYY-MM-DD HH:mm:ss',
      valueFormat: 'x',
      on: {
        change: async () => {
          emit('update:modelValue', await formMethods.getFormData())
        }
      }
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
  },
  {
    field: 'status',
    label: '状态',
    component: 'Select',
    componentProps: {
      multiple: false,
      valueKey: 'code',
      slots: {
        default: (options: SelectOption[]) => {
          return options?.map((v) => <ElOption label={v.desc} value={v.code}></ElOption>)
        }
      },
      on: {
        change: async () => {
          emit('update:modelValue', await formMethods.getFormData())
        }
      }
    },
    optionApi: async () => {
      const status = await getImageStatus()
      if (status.result.length > 0) {
        if (props.modelValue.status == undefined) {
          emit('update:modelValue', { status: status.result[0].code })
        }
      }
      return status.result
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
