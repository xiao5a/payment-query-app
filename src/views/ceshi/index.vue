<script setup lang="ts">
import { ref } from 'vue'
import { sm4Util } from '../../utils/sm4.js';
// import { getReqInfo } from '../../utils/common.js';
import httpRequest from '../../utils/http'

defineProps<{ msg: string }>()
const name = ref('')
const pwd = ref('')


function dl(){

const data = {"head":{"tran_id":"com.neusoft.login.usrlogin","channel_id":"HBSW.NFWB.DZSWJWB","tran_seq":"4F4A70E2139AF295BD37974F8C90F54E","tran_date":"20241012","tran_time":172871448,"expand":[{"name":"identityType","value":"Hbswwb#476"},{"name":"sjry","value":"mobile2021"},{"name":"sjjg","value":"14200000000"}]},"body":{"taxML":{"dllx":"1","zjlx":"201","zjhm":"420104199603242413","sjhm":"15927209818","password":"Qwer1234","usertype":"1","sbid":"","sjxh":"BLA-AL00,HUAWEI,10"}}}
  const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));
  const dataval = {
    json:decryptedData,
    a:"138589469db65ee29e1acb7a8c43087f"
  }
  httpRequest.post('',dataval).then((res)=>{
    var resData = JSON.parse(sm4Util.decryptData_ECB(res));
    if(resData.head.rtn_msg.Code == "000"){
      let dlxx = resData.body.taxML.dlxx;
      let extInfo = JSON.parse(dlxx.extInfo);
      extInfo.token = dlxx.token;
      localStorage.setItem('userInfo', JSON.stringify(extInfo))
    }
  })
}

</script>

<template>
  <t-input label="用户名" v-model="name" placeholder="请输入文字(选填)" />
  <t-input label="密码" v-model="pwd" placeholder="请输入文字(选填)" />
  <t-button size="large" theme="primary" @click="dl">登录</t-button>
</template>

<style scoped>

</style>
