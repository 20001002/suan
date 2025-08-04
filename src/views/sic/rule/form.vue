<script setup lang="tsx">
import { Form, FormSchema, SelectOption } from '@/components/Form'
import { watch, reactive, onMounted } from 'vue'
import { useForm } from '@/hooks/web/useForm'
import { ElOption } from 'element-plus'
import { getRuleStatus, getRuleType, getRewardType } from '@/api/sic/rule/index'
import { getScenePage } from '@/api/sic/scene/index'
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
      const scenes = await getScenePage({
        page_size: 1000,
        page_num: 1
      })
      if (scenes.result.items.length > 0) {
        if (props.modelValue.status == undefined) {
          emit('update:modelValue', { sid: scenes.result.items[0].id })
        }
      }
      return scenes.result.items
    }
  },
  {
    field: 'name',
    label: '名称',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'start_time',
    label: '开始时间',
    component: 'DatePicker',
    componentProps: {
      valueFormat: 'x'
    }
  },
  {
    field: 'end_time',
    label: '结束时间',
    component: 'DatePicker',
    componentProps: {
      valueFormat: 'x'
    }
  },
  {
    field: 'ext_info',
    label: '数据',
    component: 'JsonEditor',
    componentProps: {}
  },
  {
    field: 'rule_type',
    label: '规则类型',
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
      const rules = await getRuleType()
      if (rules.result.length > 0) {
        if (props.modelValue.status == undefined) {
          emit('update:modelValue', { rule_type: rules.result[0].code })
        }
      }
      return rules.result
    }
  },
  {
    field: 'reward_type',
    label: '奖励类型',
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
      const rewards = await getRewardType()
      if (rewards.result.length > 0) {
        if (props.modelValue.status == undefined) {
          emit('update:modelValue', { reward_type: rewards.result[0].code })
        }
      }
      return rewards.result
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
      const status = await getRuleStatus()
      if (status.result.length > 0) {
        if (props.modelValue.status == undefined) {
          emit('update:modelValue', { status: status.result[0].code })
        }
      }
      return status.result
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
