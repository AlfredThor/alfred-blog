<template>
  <el-row :gutter="24">
    <el-col :span="2"></el-col>
    <el-col :span="20">
      <el-row :gutter="10" style="align-items: center; margin-top: 10px">
        <el-col :span="5">
          <el-form :inline="true" :model="searchParams">
<!--            <el-row :gutter="5">-->
              <el-col :span="5" style="display: flex; align-items: center; line-height: 100%">
                <el-form-item label="客服名字：" style="margin: 5px; flex: 10; margin-left: 10px">
                  <el-input v-model="searchParams.auth_name" placeholder="请输入客服名字" style="width: 200px"/>
                </el-form-item>
              </el-col>
<!--            </el-row>-->
          </el-form>
        </el-col>
        <el-col :span="5" style="display: flex; align-items: center; gap: 8px; margin-left: 200px;">
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button type="primary" @click="handleReset">重置</el-button>
          <el-button type="primary" @click="Calculation">弹出式计算器</el-button>
<!--          <el-button type="success" @click="handleopen">费率相关</el-button>-->
          <el-button type="primary" @click="handleAdd">添加</el-button>
        </el-col>
      </el-row>
      <el-descriptions direction="vertical" :column="4" size="large" border style="margin-top: 10px;">
        <el-descriptions-item label="银行余额">66582</el-descriptions-item>
        <el-descriptions-item label="余额汇率">4582</el-descriptions-item>
        <el-descriptions-item label="奈拉汇率" :span="2">3.5</el-descriptions-item>
      </el-descriptions>
      <el-table :data="list" border style="margin-top: 10px;">
        <el-table-column v-for="item in missionTableLabel" :key="item.prop" :label="item.label" :prop="item.prop" :width="item.width" :min-width="item.minWidth" show-overflow-tooltip/>
        <el-table-column fixed="right" label="操作" align="center" min-width="80">
          <template #default="scope">
            <el-dropdown trigger="click">
              <el-button type="primary" link size="small">
                点击操作
              </el-button>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item v-if="scope.row.status===0" @click="successTerminate(scope.row)">修改</el-dropdown-item>
                  <el-dropdown-item @click="viewNodes(scope.row)">详情</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-wrapper">
        <el-pagination v-model:current-page="pagination.current" layout="total, sizes, prev, pager, next, jumper" :page-size="pagination.page_size" :page-sizes="[10, 20, 50, 100]" :total="pagination.total" @current-change="handlePageChange" @size-change="handleSizeChange"/>
      </div>
    </el-col>
    <el-col :span="2"></el-col>
  </el-row>

  <el-dialog v-model="dialogchangemon" :before-close="handleAmountCancel" :close-on-click-modal="false" title="修改客服参数">
    <el-form ref="amountformRef" class="dialog-form" label-width="100px" :model="department_model">
      <el-tabs type="border-card">
        <el-row :gutter="20">

          <el-col :span="12">
            <el-form-item label="客服：" prop="equipment">
              <el-input v-model="department_model.auth_name" placeholder="请输入客服名字"/>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="客服设备：" prop="equipment">
              <el-input v-model="department_model.equipment" placeholder="请输入客服设备"/>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="客户备注：" prop="card_country">
              <el-input v-model="department_model.card_country" placeholder="请输入客户备注"/>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="手续费：" prop="card_type">
              <el-input v-model="department_model.card_type" placeholder="请输入手续费"/>
            </el-form-item>
          </el-col>

          <el-col :span="20">
            <el-form-item label="客户信息：" prop="card_info">
              <el-input v-model="department_model.card_info" placeholder="请粘贴卡片和客户信息"/>
            </el-form-item>
          </el-col>

        </el-row>
      </el-tabs>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="handleAmountCancel">取消</el-button>
        <el-button type="primary" @click="AmountSubmit">提交</el-button>
      </div>
    </template>
  </el-dialog>

  <el-dialog v-model="dialogchangedetail" :before-close="handledetail" :close-on-click-modal="false" title="客服详情">
    <el-form ref="detailformRef" class="dialog-form" label-width="100px" :model="department_model">
      <el-tabs type="border-card">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="客服设备：" prop="equipment">
              <el-input v-model="department_model.equipment" readonly/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="卡种：" prop="card_type">
              <el-input v-model="department_model.card_type" readonly/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="卡国家：" prop="card_country">
              <el-input v-model="department_model.card_country" readonly/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="卡代码：" prop="card_code">
              <el-input v-model="department_model.card_code" readonly/>
            </el-form-item>
          </el-col>
        </el-row>
      </el-tabs>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="handledetail">取消</el-button>
<!--        <el-button type="primary" @click="AmountSubmit">提交</el-button>-->
      </div>
    </template>
  </el-dialog>

  <el-dialog v-model="dialogopen" :before-close="handopen" :close-on-click-modal="false" title="计算器">
    <el-form ref="openformRef" class="dialog-form" label-width="100px" :model="department_model">
      <el-tabs type="border-card">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="奈拉：" prop="equipment">
              <el-input v-model="department_model.equipment" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="手续费：" prop="card_type">
              <el-input v-model="department_model.card_type" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="面额：" prop="card_country">
              <el-input v-model="department_model.card_country" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="出卡价：" prop="card_country">
              <el-input v-model="department_model.card_country" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="利润率：" prop="card_country">
              <el-input v-model="department_model.card_country" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="汇率：" prop="card_country">
              <el-input v-model="department_model.card_country" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="收卡价：" prop="card_country">
              <el-input v-model="department_model.card_country" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="利润：" prop="card_country">
              <el-input v-model="department_model.card_country" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-tabs>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="handopen">取消</el-button>
<!--        <el-button type="primary" @click="AmountSubmit">提交</el-button>-->
      </div>
    </template>
  </el-dialog>

</template>

<script setup>
import {ref, reactive, nextTick, watch, watchEffect, onMounted, getCurrentInstance} from 'vue'
import {ApiOptions} from '/src/api/api'
import {parseCardInfo, getShift} from '/src/tool/option.js'
import { ElMessage, ElMessageBox } from 'element-plus'

const {proxy} = getCurrentInstance()
const list = ref([])
const missionTableLabel = reactive([
  {prop: "work_type", label: "班次", width: 70},
  {prop: "serial", label: "当日流水号", width: 120},
  {prop: "auth_name", label: "客服名字", width: 90},
  {prop: "equipment", label: "客服设备", width: 90},
  {prop: "user_name", label: "客户名", width: 180},
  {prop: "card_type", label: "卡种", width: 80},
  // {prop: "rate", label: "汇率", width: 80},
  {prop: "handling", label: "手续费", width: 80},// 手续费可手动设置
  // {prop: "rate", label: "付款金额", width: 100},
  // {prop: "rate", label: "卡片面额", width: 100},
  {prop: "card_country", label: "卡国家", width: 80},
  {prop: "card_code", label: "卡代码", width: 160},
  {prop: "channel", label: "出卡渠道", width: 90},
  {prop: "status", label: "状态", width: 80},
]);
  const department_model = ref({
    id: '',
    uuid: '',
    work_type: '',
    serial: '',
    auth_name: '',
    equipment: '',
    user_name: '',
    card_type: '',
    card_country: '',
    card_code: '',
    handling: '',
    status: '',
    card_info: '',
  })
const dialogchangemon = ref(false)
const dialogopen = ref(false)
const dialogchangedetail = ref(false)
const amountformRef = ref(false)
const openformRef = ref(false)
const detailformRef = ref(false)
const pagination = reactive({
  total: 0,
  current: 1,
  page_size: 20,
  total_pages: 1,
});
// 搜索参数
const searchParams = reactive({
  user_name: null, // 产品编号
  auth_name: null,   // 站点
})
// 搜索
const handleSearch = () => {
  pagination.current = 1
  customer_list()
}

// 重置搜索
const handleReset = () => {
  Object.keys(searchParams).forEach(key => {
    searchParams[key] = ''
  })
  pagination.current = 1
  customer_list()
}

// 分页大小改变
const handleSizeChange = (val) => {
  pagination.page_size = val
  pagination.current = 1
  customer_list()
}

// 页码改变
const handlePageChange = (val) => {
  pagination.current = val
  customer_list()
}
// 弹出框关闭
const handleAmountCancel = () => {
  dialogchangemon.value = false
  amountformRef.value?.resetFields()
}
//弹出框关闭
const handledetail = () => {
  dialogchangedetail.value = false
  detailformRef.value?.resetFields()
}

const handopen = () => {
  dialogopen.value = false
  openformRef.value?.resetFields()
}

const successTerminate = async (row) => {
  dialogchangemon.value = true
  nextTick(() => {
    Object.assign(department_model.value, row)
  })
}

const viewNodes = async (row) => {
  dialogchangedetail.value = true
    nextTick(() => {
    Object.assign(department_model.value, row)
  })
}

// const handleopen = async () => {
//   dialogopen.value = true
// }

// 提交修改
const AmountSubmit = async () => {
  const model = parseCardInfo(department_model.value.card_info)
  model.work_type = getShift()
  model.equipment = department_model.value.equipment
  model.auth_name = department_model.value.auth_name
  console.log(model)
  const response = await proxy.$api.post(ApiOptions.auth.auth_add, model)
  console.log(response)
  if (response.code === 200) {
    ElMessage.success('新增完成！')
    dialogchangemon.value = false
    amountformRef.value?.resetFields()
    customer_list()
  } else if (response.code === 406) {
    // router.push({ name: 'login' })
  } else {
    ElMessage.error(response.message)
  }
}

// 添加
const handleAdd = async ()=> {
  dialogchangemon.value = true
}

// 弹出式计算器
const Calculation = async () => {
  dialogopen.value = true
}

// 获取列表
const customer_list = async () => {

  try {
    const apiUrl = new URL(ApiOptions.auth.auth_list)
    const params = new URLSearchParams()

    Object.entries(searchParams).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, value)
      }
    })
    // if (user_info.auth_status===1) {
    //   params.append('user_auth_name', user_info.name)
    //   params.append('user_auth_uuid', user_info.uuid)
    // }

    if (pagination.current) params.append('current', pagination.current)
    params.append('page_size', pagination.page_size)
    params.append('type_', 1)
    // console.log(user_info.company_name)
    apiUrl.search = params.toString()

    const response = await proxy.$api.get(apiUrl, {
      // headers: {token: `${token}`}
    })
    console.log(111, response)
    pagination.total = response.pagination.total
    pagination.current = response.pagination.current
    pagination.total_pages = response.pagination.total_pages
    list.value = response.list

    lastUpdateTime.value = new Date().toLocaleString('zh-CN')
  } catch (error) {
    // console.error('获取需求列表失败:', error)
    // ElMessage.error('获取需求列表失败')
  }
}
// 生命周期
onMounted(() => {
  customer_list()
})
</script>

<style scoped lang="less">
.pagination-wrapper {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;

  :deep(.el-pagination) {
    .el-pagination__total {
      font-weight: 500;
      color: #606266;
    }

    .el-pager li {
      border-radius: 8px;
      margin: 0 4px;

      &.is-active {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
      }
    }
  }
}
</style>