import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
    {
        path: '/',
        name: 'Home',
        component: () => import('../components/HelloWorld.vue')
    },
    {
        path: '/ceshi',
        name: 'ceshi',
        component: () => import('../views/ceshi/index.vue')
    },
    {
        path: '/hbsb/cxjmyl',
        name: 'cxjmyl',
        component: () => import('../views/cxjmyl/index.vue')
    },
    {
        path: '/hbsb/lhjy',
        name: 'lhjy',
        component: () => import('../views/lhjy/index.vue')
    },
    {
        path: '/hbsb/sbftf',
        name: 'sbftf',
        component: () => import('../views/sbftf/index.vue')
    },
    {
        path: '/hbsb/cxylxxcx',
        name: 'cxylxxcx',
        component: () => import('../views/cxylxxcx/index.vue')
    },
    {
        path: '/hbsb/cxybxxcx',
        name: 'cxybxxcx',
        component: () => import('../views/cxybxxcx/index.vue')
    },
    {
        path: '/hbsb/lhjyxxcx',
        name: 'lhjyxxcx',
        component: () => import('../views/lhjyxxcx/index.vue')
    },
    {
        path: '/hbsb/cxljclfsb',
        name: 'cxljclfsb',
        component: () => import('../views/cxljclfsb/index.vue')
    },
    {
        path: '/hbsb/cxljclfcx',
        name: 'cxljclfcx',
        component: () => import('../views/cxljclfcx/index.vue')
    },
    {
        path: '/hbsb/glqlsb',
        name: 'glqlsb',
        component: () => import('../views/glqlsb/index.vue')
    },
    {
        path: '/hbsb/glqlcx',
        name: 'glqlcx',
        component: () => import('../views/glqlcx/index.vue')
    },
    // 可以添加更多路由
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;