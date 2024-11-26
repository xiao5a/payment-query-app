<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { sm4Util  } from '../../../../utils/sm4.js';
import { getReqInfo } from '../../../../utils/common.js'
import { default as SMGNativeJS } from '../../../../utils/gt4native.js'
import { Toast } from 'tdesign-mobile-vue';
import { useRouter,useRoute } from 'vue-router';

  const router = useRouter();
  const route = useRoute();
  const propData = JSON.parse(route.params.data);
  const showjkmsg = ref(false);

  const know = () => {
     router.replace({ name: 'wdyy'});
  }

  onMounted(()=>{
    showjkmsg.value = true;
  })
</script>

<template>
  <div class="row">
    <img src="../../../../assets/successicon.png" alt="">
    <div class="button-group">
      <t-button class="tbtn" theme="primary" type="submit" size="large" @click="know">我知道了</t-button>
    </div>
  </div>
  <t-dialog
      v-model:visible="showjkmsg"
      :content="propData.datainfo"
      confirm-btn="确定"
      :close-on-overlay-click="false"
    >
    </t-dialog>
</template>

<style scoped>
  .row{
    height: 100vh;
    background-color: #fff;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
  .button-group {
   width: 100%;
   display: flex;
   justify-content: center;
   margin: 50px 0;
  }
  .tbtn{
    width: 50%;
  }
</style>
