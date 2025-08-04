<script setup lang="tsx">
import { Form, SelectOption } from '@/components/Form'
import { ref, watch, reactive, onMounted } from 'vue'
import { FormSchema } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
import { ElOption } from 'element-plus'
import { getScenePageApi } from '@/api/ham/scene/index'
import { getHospitalPageApi } from '@/api/ham/hospital/index'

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
    field: 'sid',
    label: '场景',
    component: 'Select',
    componentProps: {
      multiple: false,
      filterable: true,
      remote: true,
      valueKey: 'id',
      remoteMethod: async (query: string) => {
        await getScenePageApi({
          keyword: query,
          page_size: 1000,
          page_num: 1
        }).then((res) => {
          scenes.value = res.result.items
        })
      },
      slots: {
        default: (options: SelectOption[]) => {
          return options?.map((v) => <ElOption key={v.id} label={v.name} value={v.id}></ElOption>)
        }
      },
      on: {
        change: async (value) => {
          emit('update:modelValue', await formMethods.getFormData())
        }
      }
    },
    optionApi: async () => {
      return scenes.value
    }
  },
  {
    field: 'hid',
    label: '医院',
    component: 'Select',
    componentProps: {
      multiple: false,
      filterable: true,
      remote: true,
      valueKey: 'id',
      remoteMethod: async (query: string) => {
        await getHospitalPageApi({
          keyword: query,
          page_size: 1000,
          page_num: 1
        }).then((res) => {
          hospitals.value = res.result.items
        })
      },
      slots: {
        default: (options: SelectOption[]) => {
          return options?.map((v) => (
            <ElOption key={v.id} label={v.short_name} value={v.id}></ElOption>
          ))
        }
      },
      on: {
        change: async (value) => {
          emit('update:modelValue', await formMethods.getFormData())
        }
      }
    },
    optionApi: async () => {
      return hospitals.value
    }
  },
  {
    field: 'amount',
    label: '金额',
    component: 'InputNumber',
    componentProps: {}
  },
  {
    field: 'status',
    label: '状态',
    component: 'RadioButton',
    componentProps: {
      options: [
        {
          label: '启用',
          value: 'ENABLE'
        },
        {
          label: '禁用',
          value: 'DISABLE'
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
const scenes = ref([])
const hospitals = ref([])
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
