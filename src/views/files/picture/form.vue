<script setup lang="tsx">
import { Form } from '@/components/Form'
import { watch, reactive, onMounted } from 'vue'
import { FormSchema } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
import { Icon } from '@/components/Icon'
import { useUserStoreWithOut } from '@/store/modules/user'
import { ElMessage, ElMessageBox } from 'element-plus'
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
    field: 'file',
    label: '备注',
    component: 'Upload',
    componentProps: {
      limit: 3,
      headers: { Authorization: userStore.getToken },
      listType: 'picture-card',
      action: 'api/files/picture/upload',
      // fileList: ,
      multiple: true,
      onPreview: (uploadFile) => {
        console.log(uploadFile)
      },
      onRemove: (file) => {
        console.log(file)
      },
      beforeRemove: (uploadFile) => {
        return ElMessageBox.confirm(`Cancel the transfer of ${uploadFile.name} ?`).then(
          () => true,
          () => false
        )
      },
      onExceed: (files, uploadFiles) => {
        ElMessage.warning(
          `The limit is 3, you selected ${files.length} files this time, add up to ${
            files.length + uploadFiles.length
          } totally`
        )
      },
      slots: {
        default: () => {
          return <Icon size={64} icon="uil:plus" />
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
