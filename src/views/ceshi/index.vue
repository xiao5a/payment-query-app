<script setup lang="ts">
import { ref } from 'vue'
import { sm4Util  } from '../../utils/sm4.js';
import { base64ToBytes } from '../../utils/base64ToBytes1.js';
import { getReqInfo } from '../../utils/common.js';
import httpRequest from '../../utils/http'

defineProps<{ msg: string }>()
const name = ref('')
const pwd = ref('')

const obj = {
  "dllx": "1",
  "zjlx":"201",
  "zjhm": name.value,
  "sjhm": "",
  "password": pwd.value,
  "usertype":"1",
	"sbid":"221212121221",
	"sjxh":"212112212112211212"
}

const data = getReqInfo("com.neusoft.login.usrlogin",obj)

function dl(){
  console.log(data)
  const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));
  const dataval = {
    json:decryptedData,
    a:"138589469db65ee29e1acb7a8c43087f"
  }
  httpRequest.post('',dataval).then((res)=>{
    var resData = sm4Util.decryptData_ECB(res);
    console.log(resData)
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
