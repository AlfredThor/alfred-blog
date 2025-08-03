import './assets/main.css'

// import 'bootstrap'
import '@popperjs/core'
import App from './App.vue'
import { createApp } from 'vue'
import Cookie from "js-cookie"
import router from "/src/router"
import 'element-plus/dist/index.css'
import ElementPlus from 'element-plus'
import store from "/src/store/index.js"
import apiClient from "/src/api/request.js"
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
// import '/src/assets/style.scss'

const app = createApp(App)

// 全局属性挂载
app.config.globalProperties.$api = apiClient

// 插件注入
app.use(router)
app.use(store)
app.use(ElementPlus,{
    locale: zhCn,
})

// 3. 路由守卫（放在 use(router) 之后）
// router.beforeEach((to, from, next) => {
//     const token = store.state.token || Cookie.get('token')
//
//     if (!token && to.path !== '/login') {
//         next('/login') // 如果未登录并试图访问非登录页，跳转到登录页
//     } else {
//         next() // 放行
//     }
// })

// 4. 注册图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}

// 5. 挂载应用
app.mount('#app')
