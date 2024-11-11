<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { sm4Util  } from '../../../utils/sm4.js';
import { getReqInfo } from '../../../utils/common.js'
import { default as SMGNativeJS } from '../../../utils/gt4native.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequest from '../../../utils/http';
import { useRouter } from 'vue-router';

  const router = useRouter();

  const next = (id : any) => {
    if(id == 'yybs'){
        let obj = {
            type:id
        };
        router.push({ name: 'lhjydj', params: { data: JSON.stringify(obj) }});
    }else if(id == 'wdyy'){
        let obj = {
            djlj:'3'
        };
        router.push({ name: 'sbfdj', params: { data: JSON.stringify(obj) }});
    }else if(id == 'yjyy'){
       router.push({ name: 'lhjyxxcx' });
    }
  } 
</script>

<template>
  <div>
    <t-list >
      <t-cell align="middle" arrow @click="next('yybs')">
        <span class="cell">预约办税</span>
      </t-cell>
      <t-cell align="middle" arrow @click="next('wdyy')">
        <span class="cell">我的预约</span>
      </t-cell>
      <t-cell align="middle" arrow @click="next('yjyy')">
        <span class="cell">一键预约</span>
      </t-cell>
    </t-list>
  </div>
</template>

<style scoped>
  .row{
    margin-top: 20px;
  }
</style>
