<script setup lang="tsx">
import { watch, reactive, onMounted } from 'vue'
import { Form, FormSchema, SelectOption } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
import { ElOption } from 'element-plus'
import { getRuleValue, getRuleCount, getRuleTypes, getRuleDate } from '@/api/integral/rule/index'
import { getScenePage } from '@/api/integral/scene/index'
import { getApplicationPage } from '@/api/integral/application/index'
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

const countSchema = reactive<FormSchema[]>([
  {
    field: 'code',
    label: '规则',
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
        change: async (v) => {
          emit('update:modelValue', {
            ...props.modelValue,
            ...{ code: v }
          })
        }
      }
    },
    optionApi: async () => {
      const counts = await getRuleCount()
      if (counts.result.length > 0) {
        if (props.modelValue.code == undefined) {
          emit('update:modelValue', {
            ...props.modelValue,
            ...{ code: counts.result[0].code }
          })
        }
      }
      return counts.result
    }
  },
  {
    field: 'value',
    label: '次数',
    component: 'Input',
    componentProps: { type: 'number' }
  }
])

const dateSchema = reactive<FormSchema[]>([
  {
    field: 'code',
    label: '规则',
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
        change: async (v) => {
          emit('update:modelValue', {
            ...props.modelValue,
            ...{ code: v }
          })
        }
      }
    },
    optionApi: async () => {
      const counts = await getRuleDate()
      if (counts.result.length > 0) {
        if (props.modelValue.code == undefined) {
          emit('update:modelValue', {
            ...props.modelValue,
            ...{ code: counts.result[0].code }
          })
        }
      }
      return counts.result
    }
  },
  {
    field: 'value',
    label: '日期',
    component: 'DatePicker',
    componentProps: {
      format: 'YYYY-MM-DD',
      valueFormat: 'YYYY-MM-DD',
      on: {
        change: async (v) => {
          emit('update:modelValue', {
            ...props.modelValue,
            ...{ value: v }
          })
        }
      }
    }
  }
])

const valueSchema = reactive<FormSchema[]>([
  {
    field: 'code',
    label: '规则',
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
        change: async (v) => {
          if (v == 'FIXED') {
            schema.splice(4, 1)
            schema.splice(4, 1)
            schema.splice(4, 0, valueSchema[1])
          }
          if (v == 'RANDOM') {
            schema.splice(4, 1)
            schema.splice(4, 0, valueSchema[2])
            schema.splice(5, 0, valueSchema[3])
          }
          emit('update:modelValue', {
            ...props.modelValue,
            ...{ code: v }
          })
        }
      }
    },
    optionApi: async () => {
      const values = await getRuleValue()
      if (values.result.length > 0) {
        if (props.modelValue.code == undefined) {
          emit('update:modelValue', {
            ...props.modelValue,
            ...{ code: values.result[0].code }
          })
        }
      }
      return values.result
    }
  },
  {
    field: 'value',
    label: '固定值',
    component: 'Input',
    componentProps: { type: 'number' }
  },
  {
    field: 'min',
    label: '最小值',
    component: 'Input',
    componentProps: { type: 'number' }
  },
  {
    field: 'max',
    label: '最大值',
    component: 'Input',
    componentProps: { type: 'number' }
  }
])

const schema = reactive<FormSchema[]>([
  {
    field: 'aid',
    label: '应用',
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
        change: async (v) => {
          const scenes = await getScenePage({
            aid: v,
            page_size: 1000,
            page_num: 1
          })
          emit('update:modelValue', {
            ...props.modelValue,
            ...{
              aid: v,
              sid: scenes.result.items.length > 0 ? scenes.result.items[0].id : undefined
            }
          })
        }
      }
    },
    optionApi: async () => {
      const app = await getApplicationPage({
        page_size: 1000,
        page_num: 1
      })
      if (app.result.items.length > 0) {
        if (props.modelValue.aid == undefined) {
          emit('update:modelValue', { ...props.modelValue, ...{ aid: app.result.items[0].id } })
        }
      }
      return app.result.items
    }
  },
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
        change: async (v) => {
          emit('update:modelValue', {
            ...props.modelValue,
            ...{ sid: v }
          })
        }
      }
    },
    optionApi: async () => {
      const scenes = await getScenePage({ aid: props.modelValue.aid, page_size: 1000, page_num: 1 })
      if (scenes.result.items.length > 0) {
        if (props.modelValue.sid == undefined) {
          emit('update:modelValue', {
            ...props.modelValue,
            ...{ sid: scenes.result.items[0].id }
          })
        }
      }
      return scenes.result.items
    }
  },
  {
    field: 'type',
    label: '分类',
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
        change: async (v) => {
          dateSchema.forEach((f) => {
            schema.forEach((x, idx) => {
              if (x.field == f.field) {
                schema.splice(idx, 1)
              }
            })
          })
          countSchema.forEach((f) => {
            schema.forEach((x, idx) => {
              if (x.field == f.field) {
                schema.splice(idx, 1)
              }
            })
          })
          valueSchema.forEach((f) => {
            schema.forEach((x, idx) => {
              if (x.field == f.field) {
                schema.splice(idx, 1)
              }
            })
          })
          if (v == 'COUNT') {
            schema.splice(3, 0, countSchema[0])
            schema.splice(4, 0, countSchema[1])
          }
          if (v == 'DATE') {
            schema.splice(3, 0, dateSchema[0])
            schema.splice(4, 0, dateSchema[1])
          }
          if (v == 'VALUE') {
            schema.splice(3, 0, valueSchema[0])
            schema.splice(4, 0, valueSchema[1])
          }
          emit('update:modelValue', {
            ...props.modelValue,
            ...{ type: v, code: undefined }
          })
        }
      }
    },
    optionApi: async () => {
      const types = await getRuleTypes()
      if (types.result.length > 0) {
        if (props.modelValue.type == undefined) {
          emit('update:modelValue', {
            ...props.modelValue,
            ...{ type: types.result[0].code }
          })
          if (types.result[0].code == 'COUNT') {
            schema.splice(3, 0, countSchema[0])
            schema.splice(4, 0, countSchema[1])
          }
          if (types.result[0].code == 'DATE') {
            schema.splice(3, 0, dateSchema[0])
            schema.splice(4, 0, dateSchema[1])
          }
          if (types.result[0].code == 'VALUE') {
            schema.splice(3, 0, valueSchema[0])
            schema.splice(4, 0, valueSchema[1])
          }
        }
      }
      return types.result
    }
  },
  {
    field: 'sort',
    label: '排序',
    component: 'Input',
    componentProps: { type: 'number' }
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
  console.log(props.modelValue)
  if (props.modelValue.type == 'COUNT') {
    schema.splice(3, 0, countSchema[0])
    schema.splice(4, 0, countSchema[1])
  }
  if (props.modelValue.type == 'DATE') {
    schema.splice(3, 0, dateSchema[0])
    schema.splice(4, 0, dateSchema[1])
  }
  if (props.modelValue.type == 'VALUE') {
    schema.splice(3, 0, valueSchema[0])
    schema.splice(4, 0, valueSchema[1])
    if (props.modelValue.code == 'FIXED') {
      schema.splice(4, 1)
      schema.splice(4, 1)
      schema.splice(4, 0, valueSchema[1])
    }
    if (props.modelValue.code == 'RANDOM') {
      schema.splice(4, 1)
      schema.splice(4, 0, valueSchema[2])
      schema.splice(5, 0, valueSchema[3])
    }
  }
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
