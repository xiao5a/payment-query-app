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
        router.push({ name: 'cxjmyljf', params: { data: JSON.stringify(obj) }});
    }else if(id == 'dj'){
        let obj = {
            djlj:'2'
        };
        router.push({ name: 'sbfdj', params: { data: JSON.stringify(obj) }});
    }else if(id == 'ck'){
        router.push({ name: 'cxylxxcx'});
    }
  } 
</script>

<template>
  <div>
    <t-list >
      <t-cell align="middle" arrow @click="next('zj')">
        <div class="cell"><img src="../../../assets/icon_ip8@2x.png" alt=""><span>城乡居民养老保险自缴</span></div>
      </t-cell>
      <t-cell align="middle" arrow @click="next('dj')">
        <div class="cell"><img src="../../../assets/icon_ip9@2x.png" alt=""><span>城乡居民养老保险代缴</span></div>
      </t-cell>
      <t-cell align="middle" arrow @click="next('ck')">
        <div class="cell"><img src="../../../assets/icon_ip10@2x.png" alt=""><span>城乡居民养老缴费记录查询</span></div>
      </t-cell>
    </t-list>
  </div>
</template>

<style scoped>
  .row{
    margin-top: 20px;
  }
  .cell{
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .cell img{
    width: 3rem;
    height: 3rem;
    margin-right: 1rem;
  }
</style>
