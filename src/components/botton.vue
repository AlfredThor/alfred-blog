<template>
  <el-footer class="botton-info">
    <p class="content">Alfred - 版权所有
      <a href="https://cyx.thornasa.com/">Alfred的博客</a>
      <span>&nbsp&nbsp备案号：</span>
      <a href="https://beian.miit.gov.cn/" target="_blank">粤ICP备2023002639号-1</a>&nbsp&nbsp
      <a href="https://www.cyxtech.com/" class="links">Alfred的博客</a>
    </p>
  </el-footer>
</template>

<script>
export default {
  name: "CommonBotton"
}
</script>

<style lang="less" scoped>
.botton-info{
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100vw;
  background: #333;
  color: white;
  height: 60px;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}
.content{
  height: 60px;
  width: 80%;
  line-height: 60px;
}
.content a{
  text-decoration: none;
  color: #ffffff;
}
</style>