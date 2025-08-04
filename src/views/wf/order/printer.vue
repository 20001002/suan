<script setup lang="tsx">
import { ref, watch, reactive, onMounted } from 'vue'
import { Descriptions, DescriptionsSchema } from '@/components/Descriptions'
import { ElText, ElButton } from 'element-plus'
import { codeToText } from 'element-china-area-data'
const props = defineProps<{
  modelValue: any
}>()
const customerInfo = reactive<DescriptionsSchema[]>([
  {
    field: 'name',
    label: '客户'
  },
  {
    field: 'phone',
    label: '联系方式'
  },
  {
    field: 'total_price',
    label: '合计',
    slots: {
      default: (v) => {
        return <ElText style="color: red;">{'￥' + v.total_price.toFixed(2)}</ElText>
      }
    }
  },
  {
    field: 'detailed_address',
    label: '详细地址',
    slots: {
      default: (v) => {
        return (
          <ElText>
            {(codeToText[v.province_code] ? codeToText[v.province_code] : '') +
              (codeToText[v.city_code] ? ',' + codeToText[v.city_code] : '') +
              (codeToText[v.county_code] ? ',' + codeToText[v.county_code] : '') +
              (v.address ? ',' + v.address : '')}
          </ElText>
        )
      }
    }
  }
])
const proudctInfo = reactive<DescriptionsSchema[]>([
  {
    field: 'product_name',
    label: '产品'
  },
  {
    field: 'specification',
    label: '规格'
  },
  {
    field: 'standard_name',
    label: '标准'
  },
  {
    field: 'pricing_method',
    label: '计价方式',
    slots: {
      default: (v) => {
        return <ElText class="mx-1">{v.pricing_method === 1 ? '固定报价' : '浮动报价'}</ElText>
      }
    }
  },
  {
    field: 'quantity',
    label: '需求数量',
    slots: {
      default: (v) => {
        return <ElText style="color: blue;">{v.quantity.toFixed(2) + '米'}</ElText>
      }
    }
  },
  {
    field: 'ton_price',
    label: '吨价(元)',
    slots: {
      default: (v) => {
        return <ElText style="color: red;">{'￥' + v.ton_price.toFixed(2)}</ElText>
      }
    }
  },
  {
    field: 'unit_price',
    label: '单价(元)',
    slots: {
      default: (v) => {
        return <ElText style="color: red;">{'￥' + v.unit_price.toFixed(2)}</ElText>
      }
    }
  },
  {
    field: 'total_product_price',
    label: '产品总价(元)',
    slots: {
      default: (v) => {
        return <ElText style="color: red;">{'￥' + v.total_product_price.toFixed(2)}</ElText>
      }
    }
  },
  {
    field: 'kilometer',
    label: '公里数',
    slots: {
      default: (v) => {
        return <ElText style="color: blue;">{v.kilometer.toFixed(2) + '公里'}</ElText>
      }
    }
  },
  {
    field: 'logistics_cost',
    label: '物流总价(元)',
    slots: {
      default: (v) => {
        return <ElText style="color: red;">{'￥' + v.logistics_cost.toFixed(2)}</ElText>
      }
    }
  },
  {
    field: 'factory_name',
    label: '生产厂家'
  }
])

const vehicleInfo = reactive<DescriptionsSchema[]>([
  {
    field: 'vehicle_model_name',
    label: '车型'
  },
  {
    field: 'kilometer',
    label: '公里数(公里)',
    slots: {
      default: (v) => {
        return <ElText style="color: blue;">{v.kilometer.toFixed(2)}</ElText>
      }
    }
  },
  {
    field: 'vehicle_model_price',
    label: '单价(元)',
    slots: {
      default: (v) => {
        return <ElText style="color: red;">{'￥' + v.vehicle_model_price.toFixed(2)}</ElText>
      }
    }
  },
  {
    field: 'logistics_cost',
    label: '物流费用(元)',
    slots: {
      default: (v) => {
        return <ElText style="color: red;">{'￥' + v.logistics_cost.toFixed(2)}</ElText>
      }
    }
  },
  {
    field: 'max',
    label: '最大装载量(米)',
    slots: {
      default: (v) => {
        return <ElText style="color: red;">{'￥' + v.max.toFixed(2)}</ElText>
      }
    }
  },
  {
    field: 'quantity',
    label: '实际装载量(米)',
    slots: {
      default: (v) => {
        return <ElText style="color: red;">{'￥' + v.quantity.toFixed(2)}</ElText>
      }
    }
  }
])
</script>
<template>
  <div style="text-align: center"
    ><el-button type="primary" v-print="'#printer'">打印</el-button></div
  >
  <div id="printer">
    <Descriptions
      title="客户信息"
      :data="props.modelValue"
      :collapse="false"
      :schema="customerInfo"
    />

    <div
      style="page-break-after: always"
      :key="product.id"
      v-for="product in props.modelValue.products"
    >
      <Descriptions
        :title="'产品信息-' + product.product_name"
        :data="product"
        :collapse="false"
        :schema="proudctInfo"
      />
      <Descriptions
        :key="vehicle.id"
        v-for="vehicle in product.vehicles"
        :title="
          product.product_name +
          '-车辆信息-' +
          vehicle.vehicle_model_name +
          (vehicle.car_number ? '-' + vehicle.car_number : '')
        "
        :data="vehicle"
        :collapse="false"
        :schema="vehicleInfo"
      />
    </div>
  </div>
  <div style="text-align: center"
    ><el-button type="primary" v-print="'#printer'">打印</el-button></div
  >
</template>
<style lang="less">
@media print {
  @page {
    margin-top: 13mm; // 设置内容边距为 10mm
    margin-bottom: 13mm; // 设置内容边距为 10mm
    size: auto;
  }
  body,
  html {
    height: auto !important;
  }
}
</style>
