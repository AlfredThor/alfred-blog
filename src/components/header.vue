<template>
  <div class="tops">
    <el-row :gutter="20">
      <el-col :span="4"><div class="grid-content ep-bg-purple" /></el-col>
      <el-col :span="16"><div class="grid-content ep-bg-purple" />
        <el-menu class="el-menu-demo" mode="horizontal" background-color="#545c64" text-color="#fff" active-text-color="#ffd04b">
          <el-menu-item index="1" >
            <router-link class="nav-link active" aria-current="page" to="/index">Alfred的博客</router-link>
          </el-menu-item>

<!--          <el-menu-item index="2">-->
<!--            <el-menu-item index="2-1">-->
<!--              <router-link class="nav-link active" aria-current="page" to="/index">文章列表</router-link>-->
<!--            </el-menu-item>-->
<!--          </el-menu-item>-->

<!--          <el-menu-item index="3">-->
<!--            <el-menu-item index="3-1">-->
<!--              <router-link class="nav-link active" aria-current="page" to="/index">时间轴</router-link>-->
<!--            </el-menu-item>-->
<!--          </el-menu-item>-->

<!--          <el-menu-item index="4">-->
<!--            <el-menu-item index="4-1">-->
<!--              <router-link class="nav-link active" aria-current="page" to="/index">搜索</router-link>-->
<!--            </el-menu-item>-->
<!--          </el-menu-item>-->

<!--          <el-menu-item index="5">-->
<!--            <el-menu-item index="5-1">-->
<!--              <router-link class="nav-link active" aria-current="page" to="/index">新闻</router-link>-->
<!--            </el-menu-item>-->
<!--          </el-menu-item>-->

<!--          <el-menu-item index="6">-->
<!--            <el-menu-item index="6-1">-->
<!--              <router-link class="nav-link active" aria-current="page" to="/chat">聊天室</router-link>-->
<!--            </el-menu-item>-->
<!--          </el-menu-item>-->

          <el-menu-item index="2">
            <el-menu-item index="2-1">
              <router-link class="nav-link active" aria-current="page" to="/auth">客服</router-link>
            </el-menu-item>
          </el-menu-item>

          <el-menu-item index="3">
            <el-menu-item index="3-1">
              <router-link class="nav-link active" aria-current="page" to="/finance">财务</router-link>
            </el-menu-item>
          </el-menu-item>

          <el-menu-item index="4">
            <el-menu-item index="4-1">
              <router-link class="nav-link active" aria-current="page" to="/terminus">终端</router-link>
            </el-menu-item>
          </el-menu-item>


        </el-menu>
      </el-col>
    </el-row>
  </div>
<!--          <el-menu-item index="3">-->
<!--            <el-menu-item index="3-1">-->
<!--              <router-link class="nav-link active" aria-current="page" to="/information/list">任务信息列表</router-link>-->
<!--            </el-menu-item>-->
<!--          </el-menu-item>-->

<!--          <el-sub-menu index="4">-->
<!--            <template #title>导入导出</template>-->
<!--            <el-menu-item index="4-1"><router-link class="nav-link active" aria-current="page" to="/channel/list">导入列表</router-link></el-menu-item>-->
<!--            <el-menu-item index="4-2"><router-link class="nav-link active" aria-current="page" to="/approve/list">导出列表</router-link></el-menu-item>-->
<!--          </el-sub-menu>-->

<!--          <el-sub-menu index="rightMenu" class="right-menu">-->
<!--            <template #title>{{user_info.name}}</template>-->
<!--            <el-menu-item index="5-1"><router-link class="nav-link active" aria-current="page" to="/auth/info">用户信息</router-link></el-menu-item>-->
<!--            <el-menu-item index="5-1" @click="handleLoginOut">退出登录</el-menu-item>-->
<!--          </el-sub-menu>-->

<!--        </el-menu>-->

<!--      </el-col>-->
<!--      <el-col :span="4"><div class="grid-content ep-bg-purple" /></el-col>-->
<!--    </el-row>-->

<!--  </div>-->
</template>

<script setup>
import {Auth_info} from "/src/tool/auths_info.js";

const { user_info, router, store } = Auth_info();

const handleLoginOut = () => {
  store.commit("clearToken");
  router.push({name: 'login'})
};
</script>

<style lang="scss" scoped>
.tops{
  position: fixed;
  width: 100%;
  height: 60px;
  left: 0;
  right: 0;
  background: #2B3035;
  z-index: 1000;
  margin-top: 0;
}
.el-menu-demo{
  border-bottom: none !important;
  background: #2B3035;
}
.right-menu {
  position: absolute;
  right: 0;
  top: 0;
}
</style>