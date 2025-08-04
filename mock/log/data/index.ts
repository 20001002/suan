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
        method_type: 'AccountMapper.updateById',
        account_name: '花落似雨',
        table_name: 't_sys_account',
        old_data: "{keywords:'',pageSize:10,currentPage:1}",
        new_data: "{'code': '000000','data': {},'total': 3}}",
        creation_time: '2020-12-21 13:00:00'
      },
      {
        id: '2',
        account_name: '花落似雨',
        path: '',
        headers: '',
        request_body: 'huawei',
        response_body: 'phone',
        creation_time: '2020-12-21 13:00:00'
      },
      {
        id: '3',
        account_name: '花落似雨',
        path: '',
        headers: '',
        request_body: 'huawei',
        response_body: 'phone',
        creation_time: '2020-12-21 13:00:00'
      }
    ],
    total: 20
  }
}

export default [
  // 列表接口
  {
    url: PREFIX + '/datalog/page',
    method: 'get',
    timeout,
    response: ({}) => {
      page.data.total = page.data.items.length
      return page
    }
  }
] as MockMethod[]
