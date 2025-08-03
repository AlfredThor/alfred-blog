<template>
  <div class="common-layout">
    <el-container>
      <el-header class="header-top">
        <common-header />
      </el-header>
      <el-main class="main">
        <router-view />
      </el-main>
      <common-botton />
    </el-container>
  </div>
</template>


<script>
import {defineComponent} from "vue";
import CommonHeader from "../components/header.vue";
import CommonBotton from "../components/botton.vue";

export default defineComponent({
  components: {
    CommonHeader,
    CommonBotton,
  }
})
</script>

<style lang="less" scoped>
.common-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh; /* 保证整个视口高度 */
}

.el-container {
  flex: 1; /* 让容器撑满剩余高度 */
  display: flex;
  flex-direction: column;
}

.el-header {
  flex-shrink: 0; /* 头部固定大小 */
}

.el-main {
  flex: 1 0 auto; /* 主体部分可增长占满剩余空间 */
  overflow: auto; /* 内容超长时允许滚动 */
}

.common-botton {
  flex-shrink: 0; /* 底部不缩小 */
  /* 不要写 fixed 定位 */
}
</style>