import Cookie from 'js-cookie'
import {createStore} from "vuex"
import createPersistedState from 'vuex-persistedstate'


export default createStore({
    state: {
        isCollapse: true,
        token: '',
        userInfo: {
            id: '',
            uuid: '',
            name: '',
            picture: '',
            company_name: '',
            email: '',
            status: '',
            auth_status: '',
            role_name: '',
            nickname: '',
        },
    },
    mutations: {
        // 侧边栏缩小放大
        updateIsCollapse(state, payload) {
            state.isCollapse = !state.isCollapse
        },
        // 设置token
        setToken(state, val) {
            state.token = val
            Cookie.set('token', val)
        },
        // 清除token
        clearToken(state) {
            state.token = ''
            Cookie.remove('token')
        },
        // 获取token
        getToken(state) {
            state.token = state.token || Cookie.get('token')
        },

        // 设置用户信息
        setUserInfo(state, userInfo) {
            state.userInfo = userInfo;
        },

        // 二级面包屑
        selectMenu(state, val) {
            val.name === 'home' ? (state.currentMenu = null) : (state.currentMenu = val)
        },
        nickname(state, payload) {
            state.userInfo.nickname = payload
        }
    },
    // 持久化插件
    plugins: [createPersistedState()],
})