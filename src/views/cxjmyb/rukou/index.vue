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
    if(id == 'zj'){
        let obj = {
            type:id
        };
        router.push({ name: 'cxjmybjf', params: { data: JSON.stringify(obj) }});
    }else if(id == 'dj'){
        let obj = {
            djlj:'1'
        };
        router.push({ name: 'sbfdj', params: { data: JSON.stringify(obj) }});
    }else if(id == 'ck'){
        router.push({ name: 'cxybxxcx'});
    }
  } 
</script>

<template>
  <div>
    <t-list >
      <t-cell align="middle" arrow @click="next('zj')">
        <span class="cell">城乡居民医保自缴</span>
      </t-cell>
      <t-cell align="middle" arrow @click="next('dj')">
        <span class="cell">城乡居民医保代缴</span>
      </t-cell>
      <t-cell align="middle" arrow @click="next('ck')">
        <span class="cell">城乡医保缴费及证明查询</span>
      </t-cell>
    </t-list>
  </div>
</template>

<style scoped>
  .row{
    margin-top: 20px;
  }
</style>
