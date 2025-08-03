<template>
  <el-row :gutter="20">
    <el-col :span="4">
      <div class="grid-content ep-bg-purple"/>
    </el-col>
    <el-col :span="13">
      <el-card :body-style="{ padding: '10px', marginBottom: '1px' }">
    <div style="display: flex; gap: 14px; align-items: flex-start;">
      <img
        src="https://shadow.elemecdn.com/app/element/hamburger.9cf7b091-55e9-11e9-a976-7f4d0b07eef6.png"
        style="width: 120px; height: auto; object-fit: cover; border-radius: 4px;"
      />

      <div style="flex: 1;">
        <span style="font-weight: bold;">文章标题</span>
        <div class="bottom card-header" style="margin-top: 10px;">
          <div class="time">发表时间：2025-03-25 15:65:20</div>
          <span class="title">
            我来帮你将这个 Django 模博客首页的样子博客首页的样子，适配 Vue3 + Vite 的项目。
          </span>
        </div>
      </div>
    </div>
  </el-card>
    </el-col>
    <el-col :span="3">
      dfbhkt7lk,ioulfudktgdshgdfshfgh
    </el-col>
  </el-row>
</template>

<script setup>
import {ref, computed, onMounted} from 'vue'
import {useStore} from 'vuex'
import {useRouter} from 'vue-router'
import {ElMessage} from 'element-plus'
import {
  Eleme,
  UserFilled,
  ArrowDown,
  User,
  Setting,
  SwitchButton,
  DocumentCopy,
  DataAnalysis,
  Wallet,
  Tools,
  Calendar,
  Bell,
  ArrowRight,
  TrendCharts,
  Files,
  Management
} from '@element-plus/icons-vue'

const store = useStore()
const router = useRouter()
// const loading = ref(true)
// const currentDate = new Date().toDateString()
</script>

<style>
.article-card {
  display: flex;
  gap: 14px;

  img {
    width: 120px;
    object-fit: cover;
    border-radius: 4px;
  }

  .content {
    flex: 1;

    .button {
      white-space: normal;
      word-break: break-word;
      padding: 0;
    }
  }
}
.title {
  display: inline-block;
  max-width: 100%;
  font-weight: bold;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}


</style>