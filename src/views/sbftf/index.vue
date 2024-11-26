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
      router.push({ name: 'lhjycfjf' ,  params: {data : JSON.stringify(obj)} });
    }
  } 
</script>

<template>
  <div>
    <t-list >
      <t-cell align="middle" arrow @click="next('yb')">
        <div class="cell"><img src="../../assets/yltf.png" alt=""><span>城乡居民医疗社保费退费</span></div>
      </t-cell>
      <t-cell align="middle" arrow @click="next('yl')">
        <div class="cell"><img src="../../assets/ybtf.png" alt=""><span>城乡居民养老社保费退费</span></div>
      </t-cell>
      <t-cell align="middle" arrow @click="next('lh')">
        <div class="cell"><img src="../../assets/lhtf.png" alt=""><span>灵活就业社保费退费</span></div>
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
