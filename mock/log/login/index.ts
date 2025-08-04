import { MockMethod } from 'vite-plugin-mock'
const timeout = 300
const PREFIX = '/log'
const result = {
  code: '000000',
  data: {}
}

const page = {
  code: '000000',
  data: {
    items: [
      {
        id: '1',
        account_name: '花落似雨',
        device_brand: 'huawei',
        device_type: 'phone',
        device_model: 'PGT-AN10',
        push_clientid: '1000100101001',
        os_name: 'android',
        os_version: '13',
        rom_name: 'HarmonyOS',
        creation_time: '2020-12-21 13:00:00',
        rom_version: '2.0.0'
      },
      {
        id: '2',
        account_name: '花落似雨',
        device_brand: 'huawei',
        device_type: 'phone',
        device_model: 'PAN-AN10',
        push_clientid: '1000100101002',
        os_name: 'android',
        os_version: '13',
        rom_name: 'HarmonyOS',
        creation_time: '2020-12-21 13:00:00',
        rom_version: '2.0.0'
      },
      {
        id: '3',
        account_name: '花落似雨',
        device_brand: 'huawei',
        device_type: 'phone',
        device_model: 'PGN-AN10',
        push_clientid: '1000100101003',
        os_name: 'android',
        os_version: '13',
        rom_name: 'HarmonyOS',
        creation_time: '2020-12-21 13:00:00',
        rom_version: '2.0.0'
      }
    ],
    total: 20
  }
}

export default [
  // 列表接口
  {
    url: PREFIX + '/loginlog/page',
    method: 'get',
    timeout,
    response: ({}) => {
      page.data.total = page.data.items.length
      return page
    }
  }
] as MockMethod[]
