<script setup lang="tsx">
import { ref, watch, reactive, onMounted } from 'vue'
import { Form, FormSchema, SelectOption } from '@/components/Form'
import { useForm } from '@/hooks/web/useForm'
import { ElOption } from 'element-plus'
import { getCategoryPageApi } from '@/api/wf/category/index'
import { getStandardPageApi } from '@/api/wf/standard/index'
import { getFormulaPageApi } from '@/api/wf/formula/index'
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

const formulas = ref([])
const { formRegister, formMethods } = useForm()
const emit = defineEmits(['update:modelValue'])
const change = async () => {
  emit('update:modelValue', await formMethods.getFormData())
}
const baiseSchema = reactive<FormSchema[]>([
  {
    field: 'diameter',
    label: '直径',
    component: 'Input',
    componentProps: { type: 'number' }
  },
  {
    field: 'outer_diameter',
    label: '外径',
    component: 'Input',
    componentProps: { type: 'number' }
  },
  {
    field: 'inner_diameter',
    label: '外径',
    component: 'Input',
    componentProps: { type: 'number' }
  },
  {
    field: 'thickness',
    label: '厚度',
    component: 'Input',
    componentProps: { type: 'number' }
  },
  {
    field: 'long_side',
    label: '长边',
    component: 'Input',
    componentProps: { type: 'number' }
  },
  {
    field: 'short_side',
    label: '短边',
    component: 'Input',
    componentProps: { type: 'number' }
  },
  {
    field: 'edge_length',
    label: '边长',
    component: 'Input',
    componentProps: { type: 'number' }
  },
  {
    field: 'weight',
    label: '重量',
    component: 'Input',
    componentProps: { type: 'number' }
  }
])

const schema = reactive<FormSchema[]>([
  {
    field: 'name',
    label: '名称',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'specification',
    label: '规格',
    component: 'Input',
    componentProps: {}
  },
  {
    field: 'standard_id',
    label: '标准',
    component: 'Select',
    componentProps: {
      multiple: false,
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
      const res = await getStandardPageApi({
        page_size: 100,
        current_page: 1
      })
      return res.result.items
    }
  },
  {
    field: 'category_id',
    label: '分类',
    component: 'Select',
    componentProps: {
      multiple: false,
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
      const res = await getCategoryPageApi({
        page_size: 100,
        current_page: 1
      })
      return res.result.items
    }
  },
  {
    field: 'unit_price',
    label: '单价',
    hidden: props.modelValue.factory_id ? false : true,
    component: 'Input',
    componentProps: { type: 'number' }
  },
  {
    field: 'unit',
    label: '单位',
    component: 'RadioButton',
    componentProps: {
      options: [
        {
          label: '米',
          value: '米'
        },
        {
          label: '吨',
          value: '吨'
        }
      ]
    }
  },
  {
    field: 'pricing_method',
    label: '计价方式',
    component: 'RadioButton',
    componentProps: {
      options: [
        {
          label: '固定报价',
          value: 1
        },
        {
          label: '浮动报价',
          value: 2
        }
      ],
      on: {
        change: async (v) => {
          if (v === 2) {
            schema.push({
              field: 'formula',
              label: '计算公式',
              component: 'Select',
              componentProps: {
                multiple: false,
                filterable: true,
                valueKey: 'id',
                slots: {
                  default: (options: SelectOption[]) => {
                    return options?.map((v) => (
                      <ElOption key={v.id} label={v.name} value={v}></ElOption>
                    ))
                  }
                },
                on: {
                  change: async (f) => {
                    baiseSchema.forEach((f) => {
                      schema.forEach((x, idx) => {
                        if (x.field == f.field) {
                          schema.splice(idx, 1)
                        }
                      })
                    })

                    baiseSchema.forEach((x) => {
                      if (
                        f.code.indexOf(
                          x.field.replace(/(_\w)/g, (match) => match[1].toUpperCase())
                        ) > -1
                      ) {
                        schema.push(x)
                      }
                    })
                    emit('update:modelValue', { formula_id: f.id })
                  }
                }
              },
              optionApi: async () => {
                const res = await getFormulaPageApi({
                  page_size: 100,
                  current_page: 1
                })
                return res.result.items
              }
            })
          } else {
            baiseSchema.forEach((f) => {
              schema.forEach((x, idx) => {
                if (x.field == f.field) {
                  schema.splice(idx, 1)
                }
              })
            })
            schema.forEach((x, idx) => {
              if (x.field == 'formula_id') {
                schema.splice(idx, 1)
              }
            })
          }
        }
      }
    }
  }
  // {
  //   field: 'vehicle_model',
  //   label: '车型',
  //   component: 'Select',
  //   componentProps: {
  //     multiple: false,
  //     valueKey: 'id',
  //     slots: {
  //       default: (options: SelectOption[]) => {
  //         return options?.map((v) => <ElOption key={v.id} label={v.name} value={v.id}></ElOption>)
  //       }
  //     },
  //     on: {
  //       change: async () => {
  //         emit('update:modelValue', await formMethods.getFormData())
  //       }
  //     }
  //   },
  //   optionApi: async () => {}
  // }
])
onMounted(async () => {
  if (props.modelValue.pricing_method === 2) {
    const res = await getFormulaPageApi({
      page_size: 1000,
      current_page: 1
    })
    formulas.value = res.result.items
    schema.push({
      field: 'formula',
      label: '计算公式',
      component: 'Select',
      componentProps: {
        multiple: false,
        filterable: true,
        valueKey: 'id',
        slots: {
          default: (options: SelectOption[]) => {
            return options?.map((v) => <ElOption key={v.id} label={v.name} value={v}></ElOption>)
          }
        },
        on: {
          change: async (f) => {
            baiseSchema.forEach((f) => {
              schema.forEach((x, idx) => {
                if (x.field == f.field) {
                  schema.splice(idx, 1)
                }
              })
            })
            baiseSchema.forEach((x) => {
              if (
                f.code.indexOf(x.field.replace(/(_\w)/g, (match) => match[1].toUpperCase())) > -1
              ) {
                schema.push(x)
              }
            })
            emit('update:modelValue', { formula: f, formula_id: f.id })
          }
        }
      },
      optionApi: async () => {
        return formulas.value
      }
    })
    formulas.value.forEach((f) => {
      if (f.id == props.modelValue.formula_id) {
        baiseSchema.forEach((x) => {
          console.log(f.code)
          console.log(x.field)
          if (f.code.indexOf(x.field) > -1) {
            schema.push(x)
          }
        })
      }
    })
  }
  emit('update:modelValue', { formula: { id: props.modelValue.formula_id } })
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
