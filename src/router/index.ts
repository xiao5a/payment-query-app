import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
    //城乡居民养老入口
    {
        path: '/hbsw/hbsb/cxjmyl',
        name: 'cxjmyl',
        component: () => import('../views/cxjmyl/rukou/index.vue')
    },
    //城乡居民养老
    {
        path: '/hbsw/hbsb/cxjmyljf/:data',
        name: 'cxjmyljf',
        component: () => import('../views/cxjmyl/index.vue')
    },
     //城乡居民医疗入口
     {
        path: '/hbsw/hbsb/cxjmyb',
        name: 'cxjmyb',
        component: () => import('../views/cxjmyb/rukou/index.vue')
    },
    //城乡居民医疗
    {
        path: '/hbsw/hbsb/cxjmybjf/:data',
        name: 'cxjmybjf',
        component: () => import('../views/cxjmyb/index.vue')
    },
    //灵活就业
    {
        path: '/hbsw/hbsb/lhjy',
        name: 'lhjy',
        component: () => import('../views/lhjy/rukou/index.vue')
    },
    //灵活就业
    {
        path: '/hbsw/hbsb/lhjydj/:data',
        name: 'lhjydj',
        component: () => import('../views/lhjy/index.vue')
    },
    //灵活就业缴费
    {
        path: '/hbsw/hbsb/lhjyjf/:data',
        name: 'lhjyjf',
        component: () => import('../views/lhjy/next/index.vue')
    },
    //查询社保代缴人员信息
    {
        path: '/hbsw/hbsb/sbfdj/:data',
        name: 'sbfdj',
        component: () => import('../views/sbfdj/index.vue')
    },
    //新增代缴人
    {
        path: '/hbsw/hbsb/adddjr/:data',
        name: 'adddjr',
        component: () => import('../views/sbfdj/add/index.vue')
    },
    //社保费退费
    {
        path: '/hbsw/hbsb/sbftf',
        name: 'sbftf',
        component: () => import('../views/sbftf/index.vue')
    },
    //可退费信息查询
    {
        path: '/hbsw/hbsb/tfxxcx/:data',
        name: 'tfxxcx',
        component: () => import('../views/sbftf/tfxxcx/index.vue')
    },
    //可退费信息详情
    {
        path: '/hbsw/hbsb/tfxxxq/:data',
        name: 'tfxxxq',
        component: () => import('../views/sbftf/tfxxxq/index.vue')
    },
    //存款账户报告
    {
        path: '/hbsw/hbsb/sbckzhbg/:data',
        name: 'sbckzhbg',
        component: () => import('../views/sbftf/ckzhbg/index.vue')
    },
    //退费信息填写
    {
        path: '/hbsw/hbsb/tfxxtx/:data',
        name: 'tfxxtx',
        component: () => import('../views/sbftf/tfxxtx/index.vue')
    },
    //验证码进行退费
    {
        path: '/hbsw/hbsb/jym/:data',
        name: 'jym',
        component: () => import('../views/sbftf/jym/index.vue')
    },
    //登记信息查询（医保，灵活）
    {
        path: '/hbsw/hbsb/cxdjxx/:data',
        name: 'cxdjxx',
        component: () => import('../views/sbftf/cxdjxx/index.vue')
    },
    //灵活重复退费
    {
        path: '/hbsw/hbsb/lhjycfjf/:data',
        name: 'lhjycfjf',
        component: () => import('../views/sbftf/lhjycfjf/index.vue')
    },
    //退费进度
    {
        path: '/hbsw/hbsb/tfjd/:data',
        name: 'tfjd',
        component: () => import('../views/sbftf/tfjd/index.vue')
    },
    {
        path: '/hbsw/hbsb/cxylxxcx',
        name: 'cxylxxcx',
        component: () => import('../views/cxylxxcx/index.vue')
    },
    {
        path: '/hbsw/hbsb/cxybxxcx',
        name: 'cxybxxcx',
        component: () => import('../views/cxybxxcx/index.vue')
    },
    {
        path: '/hbsw/hbsb/lhjyxxcx',
        name: 'lhjyxxcx',
        component: () => import('../views/lhjyxxcx/index.vue')
    },
    //垃圾处理费申报
    {
        path: '/hbsw/hbfs/cxljclfsb',
        name: 'cxljclfsb',
        component: () => import('../views/cxljclfsb/index.vue')
    },
    //垃圾处理费缴款
    {
        path: '/hbsw/hbfs/cxljclfjk/:data',
        name: 'cxljclfjk',
        component: () => import('../views/cxljclfsb/ljclfjk/index.vue')
    },
    //垃圾处理费信息查询
    {
        path: '/hbsw/hbfs/cxljclfcx',
        name: 'cxljclfcx',
        component: () => import('../views/cxljclfcx/index.vue')
    },
    {
        path: '/hbsw/hbfs/kjzyfssrtypj',
        name: 'kjzyfssrtypj',
        component: () => import('../views/kjzyfssrtypj/index.vue')
    },
    {
        path: '/hbsw/hbfs/glqlsb',
        name: 'glqlsb',
        component: () => import('../views/glqlsb/index.vue')
    },
    {
        path: '/hbsw/hbfs/glqlsbjk/:data',
        name: 'glqlsbjk',
        component: () => import('../views/glqlsb/glqlsbjk/index.vue')
    },
    {
        path: '/hbsw/hbfs/glqlcx',
        name: 'glqlcx',
        component: () => import('../views/glqlcx/index.vue')
    },
    {
        path: '/hbsw/ssyw/cztdsys',
        name: 'cztdsys',
        component: () => import('../views/cztds/index.vue')
    },
    {
        path: '/hbsw/ssyw/fcs',
        name: 'fcs',
        component: () => import('../views/fcs/index.vue')
    },
    {
        path: '/hbsw/hbsb/yybs',
        name: 'yybs',
        component: () => import('../views/yybs/index.vue')
    },
    //选择预约办税
    {
        path: '/hbsw/hbsb/yybss',
        name: 'yybss',
        component: () => import('../views/yybs/yybs/index.vue')
    },
    //选择业务类型
    {
        path: '/hbsw/hbsb/xzywlx/:data',
        name: 'xzywlx',
        component: () => import('../views/yybs/xzywlx/index.vue')
    },
    //选择预约时间
    {
        path: '/hbsw/hbsb/xzyysj/:data',
        name: 'xzyysj',
        component: () => import('../views/yybs/xzyysj/index.vue')
    },
    //预约提交
    {
        path: '/hbsw/hbsb/yytj/:data',
        name: 'yytj',
        component: () => import('../views/yybs/yytj/index.vue')
    },
    //预约成功
    {
        path: '/hbsw/hbsb/yytj/success/:data',
        name: 'success',
        component: () => import('../views/yybs/yytj/success/index.vue')
    },
    //我的预约
    {
        path: '/hbsw/hbsb/wdyy',
        name: 'wdyy',
        component: () => import('../views/yybs/wdyy/index.vue')
    },
    {
        path: '/hbsw/hbsb/detail/:data',
        name: 'detail',
        component: () => import('../views/yybs/wdyy/detail/index.vue')
    },
    //一键预约
    {
        path: '/hbsw/hbsb/yjyy/:data',
        name: 'yjyy',
        component: () => import('../views/yybs/yjyy/index.vue')
    },
    {
        path: '/hbsw/hbsb/picture/:data',
        name: 'picture',
        component: () => import('../views/picture/index.vue')
    },
    //支付成功
    {
        path: '/hbsw/hbsb/zfcg/:data',
        name: 'zfcg',
        component: () => import('../views/zfcg/index.vue')
    },
    {
        path: '/hbsw/hbsb/ckzhbg',
        name: 'sbfckzhbg',
        component: () => import('../views/sbfckzhbg/ckzhbg.vue')
    },
    {
        path: '/hbsw/hbfs/yshd',
        name: 'yshd',
        component: () => import('../views/yshd/index.vue')
    },
    {
        path: '/hbsw/hbfs/hbxz/msdb/jdgzd',
        name: 'jdgzd',
        component: () => import('../views/glqlsb/glqlsbjk/jdgzd/index.vue')
    },
    {
        path: '/hbsw/hbsb/yltfxxtx/:data',
        name: 'yltfxxtx',
        component: () => import('../views/sbftf/yltfxxtx/index.vue')
    },
    {
        path: '/hbsw/hbsb/hdd/:data',
        name: 'hdd',
        component: () => import('../views/cxjmyl/hdd.vue')
    },
    {
        path: '/hbsw/hbsb/ceshi',
        name: 'ceshi',
        component: () => import('../views/ceshi/index.vue')
    },
    {
        path: '/hbsw/hbsb/sbcx',
        name: 'sbcx',
        component: () => import('../views/sbcx/index.vue')
    },
    // 可以添加更多路由
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;