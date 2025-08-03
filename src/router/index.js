import {createRouter, createWebHashHistory} from "vue-router";

const routes = [
    {
        path: '/',
        component: () => import('@/views/main.vue'),
        redirect: '/index',
        children: [
            {
                path: '/index',
                name: 'index',
                label: '主页',
                component: () => import('@/views/index.vue'),
                meta: {'title': '主页'},
            },
            {
                path: '/chat',
                name: 'chat',
                label: '聊天室',
                component: () => import('@/views/chats.vue'),
                meta: {'title': '聊天室'},
            },
            {
                path: '/auth',
                name: 'auth',
                label: '客服',
                component: () => import('@/views/auth.vue'),
                meta: {'title': '客服'},
            },
            {
                path: '/finance',
                name: 'finance',
                label: '财务',
                component: () => import('@/views/finance.vue'),
                meta: {'title': '财务'},
            },
            {
                path: '/terminus',
                name: 'terminus',
                label: '终端',
                component: () => import('@/views/terminus.vue'),
                meta: {'title': '终端'},
            },
        ],
    },

]

const router = createRouter({
    history: createWebHashHistory(),
    routes,
})

export default router