<template>

  <el-row :gutter="24">
    <el-col :span="2"></el-col>
    <el-col :span="20">
      <el-row :gutter="24" style="align-items: center; margin-top: 10px">
        <el-col :span="16">
          <el-form :inline="true" :model="searchParams">
            <el-row :gutter="20">
              <el-col :span="8" style="display: flex; align-items: center; line-height: 100%">
                <el-form-item label="客服名字：" style="margin: 5px; flex: 10; margin-left: 10px">
                  <el-input v-model="searchParams.auth_name" placeholder="请输入客服名字" style="width: 200px"/>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </el-col>
        <el-col :span="8" style="display: flex; align-items: center; gap: 8px">
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button type="info" @click="handleReset">重置</el-button>
          <el-button type="info" @click="handleAdd">添加</el-button>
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
                  <el-dropdown-item v-if="scope.row.status===0" @click="successTerminate(scope.row)">付款</el-dropdown-item>
                  <el-dropdown-item @click="viewNodes(scope.row)">详情</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination-wrapper">
      <el-pagination v-model:current-page="pagination.current" layout="total, sizes, prev, pager, next, jumper"
                     :page-size="pagination.page_size" :page-sizes="[10, 20, 50, 100]" :total="pagination.total"
                     @current-change="handlePageChange" @size-change="handleSizeChange"/>
      </div>
    </el-col>
    <el-col :span="2"></el-col>
  </el-row>

  <el-dialog v-model="dialogfinance" :before-close="handleAmountCancel" :close-on-click-modal="false" title="修改客服参数">
    <el-form ref="financeformRef" class="dialog-form" label-width="100px" :model="department_model">
      <el-tabs type="border-card">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="卡金额：" prop="card_balance">
              <el-input v-model="department_model.card_balance" placeholder="请输入卡金额"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="卡汇率：" prop="card_rate">
              <el-input v-model="department_model.card_rate" placeholder="请输入卡汇率"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="收购金额：" prop="acquisition">
              <el-input v-model="department_model.acquisition" placeholder="请输入收购金额"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="出售金额：" prop="selling">
              <el-input v-model="department_model.selling" placeholder="请输入出售金额"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="汇率：" prop="rate">
              <el-input v-model="department_model.rate" placeholder="请输入汇率"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="手续费：" prop="handling">
              <el-input v-model="department_model.handling" placeholder="请输入手续费"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="泰拉余额：" prop="naila_balance">
              <el-input v-model="department_model.naila_balance" placeholder="请输入泰拉余额"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="出卡渠道：" prop="channel">
              <el-input v-model="department_model.channel" placeholder="请输入出卡渠道"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="付款截图：" prop="channel">
              <el-upload :http-request="customUpload" :show-file-list="true" list-type="picture-card" multiple>
                <el-icon><Plus /></el-icon>
                <template #tip>
                  <div class="upload-tip">支持jpg/png格式</div>
                </template>
              </el-upload>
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
    <el-form ref="financedetailformRef" class="dialog-form" label-width="100px" :model="department_model">
      <el-tabs type="border-card">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="卡金额：" prop="card_balance">
              <el-input v-model="department_model.card_balance" placeholder="请输入卡金额"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="卡汇率：" prop="card_rate">
              <el-input v-model="department_model.card_rate" placeholder="请输入卡汇率"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="收购金额：" prop="acquisition">
              <el-input v-model="department_model.acquisition" placeholder="请输入收购金额"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="出售金额：" prop="selling">
              <el-input v-model="department_model.selling" placeholder="请输入出售金额"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="汇率：" prop="rate">
              <el-input v-model="department_model.rate" placeholder="请输入汇率"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="手续费：" prop="handling">
              <el-input v-model="department_model.handling" placeholder="请输入手续费"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="泰拉余额：" prop="naila_balance">
              <el-input v-model="department_model.naila_balance" placeholder="请输入泰拉余额"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="出卡渠道：" prop="channel">
              <el-input v-model="department_model.channel" placeholder="请输入出卡渠道"/>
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

</template>

<script setup>
import {ref, reactive, nextTick, watch, watchEffect, onMounted, getCurrentInstance} from 'vue'
import {ApiOptions} from '/src/api/api'

const {proxy} = getCurrentInstance()
const list = ref([])
const missionTableLabel = reactive([
  {prop: "work_type", label: "班次", width: 60},
  {prop: "serial", label: "当日流水号", width: 100},
  {prop: "auth_name", label: "客服名字", width: 100},
  {prop: "equipment", label: "客服设备", width: 100},
  {prop: "user_name", label: "客户名", width: 130},
  {prop: "card_type", label: "卡种", width: 80},
  {prop: "card_country", label: "卡国家", width: 80},
  {prop: "card_code", label: "卡代码", width: 80},
  {prop: "card_balance", label: "卡金额", width: 80},
  {prop: "card_rate", label: "卡汇率", width: 80},
  {prop: "acquisition", label: "收购金额", width: 100},
  {prop: "rate", label: "汇率", width: 80},
  {prop: "handling", label: "手续费", width: 100},
  {prop: "status", label: "状态", width: 100},
]);
const department_model = ref({
  id: '',
  uuid: '',
  card_balance: '',
  card_rate: '',
  acquisition: '',
  selling: '',
  rate: '',
  handling: '',
  naila_balance: '',
  money: '',
  channel: '',
})
const dialogfinance = ref(false)
const financeformRef = ref(false)
const financedetailformRef = ref(false)
const dialogchangedetail = ref(false)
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
  fubabce_list()
}

// 重置搜索
const handleReset = () => {
  Object.keys(searchParams).forEach(key => {
    searchParams[key] = ''
  })
  pagination.current = 1
  fubabce_list()
}

// 分页大小改变
const handleSizeChange = (val) => {
  pagination.page_size = val
  pagination.current = 1
  fubabce_list()
}

// 页码改变
const handlePageChange = (val) => {
  pagination.current = val
  fubabce_list()
}
// 弹出框关闭
const handleAmountCancel = () => {
  dialogfinance.value = false
  financeformRef.value?.resetFields()
}
//弹出框关闭
const handledetail = () => {
  dialogchangedetail.value = false
  financedetailformRef.value?.resetFields()
}

const successTerminate = async (row) => {
  dialogfinance.value = true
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

// 提交修改
const AmountSubmit = async () => {

}

// 添加
const handleAdd = async () => {
  dialogfinance.value = true
}

// 自定义上传
const customUpload = async (options) => {
  try {
    const formData = new FormData()
    formData.append('file', options.file)

    const res = await proxy.$api.post(ApiOptions.file.img_location, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        token: `${token}`
      }
    })
    // 更新文件列表
    if (!Array.isArray(missionModel.img_location)) {
      missionModel.img_location = [];
    }
    res.info.forEach((url) => {
      fileList.value.push(url)
      missionModel.img_location.push(url)
    })
    options.onSuccess(res)
    ElMessage.success('上传成功')
  } catch (error) {
    options.onError(error)
    ElMessage.error('上传失败')
  }
}

// 获取列表
const fubabce_list = async () => {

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
  fubabce_list()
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