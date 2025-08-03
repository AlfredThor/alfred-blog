<template>
  <el-row :gutter="24">
    <el-col :span="2"></el-col>
    <el-col :span="20">
      <el-row :gutter="24" style="align-items: center; margin-top: 10px">
        <el-col :span="16">
          <el-form :inline="true" :model="searchParams">
            <el-row :gutter="20">
              <el-col :span="10" style="display: flex; align-items: center; line-height: 100%">
                <el-form-item label="客服名字：" style="margin: 5px; flex: 10; margin-left: 10px">
                  <el-input v-model="searchParams.auth_name" placeholder="请输入客服名字" style="width: 200px"/>
                </el-form-item>
              </el-col>
              <el-col :span="10" style="display: flex; align-items: center; line-height: 100%">
                <el-form-item label="客户名：" style="margin: 5px; flex: 10; margin-left: 10px">
                  <el-input v-model="searchParams.user_name" placeholder="请输入客户名" style="width: 200px"/>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </el-col>
        <el-col :span="8" style="display: flex; align-items: center; gap: 8px">
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button type="info" @click="handleReset">重置</el-button>
        </el-col>
      </el-row>
      <el-descriptions direction="vertical" :column="10" size="large" border style="margin-top: 10px;">
        <el-descriptions-item label="银行余额">66582</el-descriptions-item>
        <el-descriptions-item label="余额汇率">4582</el-descriptions-item>
        <el-descriptions-item label="奈拉汇率" :span="2">3.5</el-descriptions-item>
        <el-descriptions-item label="账单总金额" :span="2">{{result.sum_card_balance}}</el-descriptions-item>
        <el-descriptions-item label="平均汇率" :span="2">{{result.sum_card_balance}}</el-descriptions-item>
      </el-descriptions>
      <el-table :data="list" border style="margin-top: 10px;">
        <el-table-column v-for="item in missionTableLabel" :key="item.prop" :label="item.label" :prop="item.prop" :width="item.width" :min-width="item.minWidth" show-overflow-tooltip/>
      </el-table>

      <div class="pagination-wrapper">
        <el-pagination v-model:current-page="pagination.current" layout="total, sizes, prev, pager, next, jumper" :page-size="pagination.page_size" :page-sizes="[10, 20, 50, 100]" :total="pagination.total" @current-change="handlePageChange" @size-change="handleSizeChange"/>
      </div>
    </el-col>
    <el-col :span="2"></el-col>
  </el-row>
</template>

<script setup>
import {ref, reactive, nextTick, watch, watchEffect, onMounted, getCurrentInstance} from 'vue'
import {ApiOptions} from '/src/api/api'

const {proxy} = getCurrentInstance()
const list = ref([])
const missionTableLabel = reactive([
  {prop: "work_type", label: "班次", width: 60},
  {prop: "serial", label: "当日流水号", width: 100},
  {prop: "equipment", label: "客服设备", width: 100},
  {prop: "user_name", label: "客户名", width: 130},
  {prop: "card_type", label: "卡种", width: 80},
  {prop: "card_country", label: "卡国家", width: 80},
  {prop: "card_code", label: "卡代码", width: 80},
  {prop: "card_balance", label: "卡金额", width: 80},
  {prop: "rate", label: "汇率", width: 80},
  {prop: "money", label: "利润", width: 80},
  {prop: "channel", label: "出卡渠道", width: 100},
  {prop: "acquisition", label: "收购成本", width: 100},
  {prop: "create_time", label: "添加时间", width: 180},
]);
const pagination = reactive({
  total: 0,
  current: 1,
  page_size: 20,
  total_pages: 1,
});
const result = ref({})
// 搜索参数
const searchParams = reactive({
  user_name: null, // 产品编号
  auth_name: null,   // 站点
})
// 搜索
const handleSearch = () => {
  pagination.current = 1
  terminus_lists()
}

// 重置搜索
const handleReset = () => {
  Object.keys(searchParams).forEach(key => {
    searchParams[key] = ''
  })
  pagination.current = 1
  terminus_lists()
}

// 分页大小改变
const handleSizeChange = (val) => {
  pagination.page_size = val
  pagination.current = 1
  terminus_lists()
}

// 页码改变
const handlePageChange = (val) => {
  pagination.current = val
  terminus_lists()
}

// 获取需求列表
const terminus_lists = async () => {

  try {
    const apiUrl = new URL(ApiOptions.terminus.terminus_list)
    const params = new URLSearchParams()

    Object.entries(searchParams).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, value)
      }
    })
    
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
    result.value = response.aggregates

    lastUpdateTime.value = new Date().toLocaleString('zh-CN')
  } catch (error) {
    // console.error('获取需求列表失败:', error)
    // ElMessage.error('获取需求列表失败')
  }
}
// 生命周期
onMounted(() => {
  terminus_lists()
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