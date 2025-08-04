import { MockMethod } from 'vite-plugin-mock'
import { SUCCESS_CODE } from '@/constants'
const PREFIX = '/system'
const timeout = 1000

const result = {
  code: SUCCESS_CODE,
  data: {}
}

const page = {
  code: SUCCESS_CODE,
  data: {
    items: [
      {
        id: '1',
        device_brand: 'huawei',
        device_type: 'phone',
        device_model: 'PGT-AN10',
        push_clientid: '1000100101001',
        os_name: 'android',
        os_version: '13',
        rom_name: 'HarmonyOS',
        rom_version: '2.0.0'
      },
      {
        id: '2',
        device_brand: 'huawei',
        device_type: 'phone',
        device_model: 'PAN-AN10',
        push_clientid: '1000100101002',
        os_name: 'android',
        os_version: '13',
        rom_name: 'HarmonyOS',
        rom_version: '2.0.0'
      },
      {
        id: '3',
        device_brand: 'huawei',
        device_type: 'phone',
        device_model: 'PGN-AN10',
        push_clientid: '1000100101003',
        os_name: 'android',
        os_version: '13',
        rom_name: 'HarmonyOS',
        rom_version: '2.0.0'
      }
    ],
    total: 20
  }
}
export default [
  // 列表接口
  {
    url: PREFIX + '/device/get',
    method: 'get',
    timeout,
    response: ({ query }) => {
      const { id } = query
      result.data = page.data.items.filter((r) => {
        return r.id == id
      })[0]
      return result
    }
  },
  {
    url: PREFIX + '/device/page',
    method: 'get',
    timeout,
    response: ({}) => {
      page.data.total = page.data.items.length
      return page
    }
  },
  {
    url: PREFIX + '/device/create',
    method: 'post',
    timeout,
    response: ({ body }) => {
      body.id = page.data.items.length + 1
      page.data.items.push(body)
      result.data = body
      return result
    }
  },
  {
    url: PREFIX + '/device/update',
    method: 'put',
    timeout,
    response: ({ body }) => {
      page.data.items.forEach((e) => {
        if (e.id == body.id) {
          e.name = body.name
          e.code = body.code
          e.remark = body.remark
        }
      })
      result.data = body
      return result
    }
  },
  {
    url: PREFIX + '/device/delete',
    method: 'delete',
    timeout,
    response: ({ query }) => {
      console.log(query)

      page.data.items.forEach((e, i) => {
        if (e.id == query.id) {
          page.data.items.splice(i, 1)
        }
      })
      return result
    }
  },
  {
    url: PREFIX + '/device/batch/delete',
    method: 'post',
    timeout,
    response: ({ body }) => {
      body.forEach((e) => {
        const index = page.data.items.findIndex((item) => {
          if (item.id == e) {
            return true
          }
        })
        page.data.items.splice(index, 1)
      })
      return result
    }
  }
] as MockMethod[]
