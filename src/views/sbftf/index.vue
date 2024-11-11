<script setup lang="ts">
import { Toast } from 'tdesign-mobile-vue';
import { useRouter } from 'vue-router';

  const router = useRouter();

  const next = (id : any) => {
    if(id == 'yb'){
      let obj = {
            type:'yb'
        }
        router.push({ name: 'cxdjxx' ,  params: {data : JSON.stringify(obj)} });
    }else if(id == 'yl'){
      let obj = {
            type:'yl'
        }
        router.push({ name: 'tfxxcx' ,  params: {data : JSON.stringify(obj)} });
    }else if(id == 'lh'){
      let obj = {
            type:'lh'
        }
        router.push({ name: 'cxdjxx' ,  params: {data : JSON.stringify(obj)} });
    }
  } 
</script>

<template>
  <div>
    <t-list >
      <t-cell align="middle" arrow @click="next('yb')">
        <span class="cell">城乡居民医疗社保费退费</span>
      </t-cell>
      <t-cell align="middle" arrow @click="next('yl')">
        <span class="cell">城乡居民养老社保费退费</span>
      </t-cell>
      <t-cell align="middle" arrow @click="next('lh')">
        <span class="cell">灵活就业社保费退费</span>
      </t-cell>
    </t-list>
  </div>
</template>

<style scoped>
  .row{
    margin-top: 20px;
  }
</style>
