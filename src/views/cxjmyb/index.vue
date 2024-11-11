<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { sm4Util  } from '../../utils/sm4.js';
import { getReqInfo, getToken } from '../../utils/common.js'
import { default as SMGNativeJS } from '../../utils/gt4native.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequest from '../../utils/http';
import { useRoute } from 'vue-router';
  const getCxjmHd = () => {
    loading.value = true;
    var data = getReqInfo("HB.CX.GRSBZS.DZSWJ1CZ.CXYL2DJCB",{"xh":xh.value});
  
    const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));
  
    const dataval = {
      json:decryptedData,
      a:"138589469db65ee29e1acb7a8c43087f"
    }
    httpRequest.post('',dataval).then((res)=>{
      loading.value = false;
      var resData = JSON.parse(sm4Util.decryptData_ECB(res));
      console.log(resData)
      if(resData.head.rtn_msg.code == "000"){
        let arr = [];
        arr.push(resData.body)
        ybxxList.value = arr;
      }else{
        Toast(resData.head.rtn_msg.message);
      }
    })
  }

  //缴款
  const jk = () => {
    loading.value = true;
    let bussinessid = ybxxList.value[0].bussinessid;
    var data = getReqInfo("HB.QT.GRSBZS.DZSWJ1CZ.CXYL2TDBC",{"bussinessid":bussinessid});

    const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));

    const dataval = {
      json:decryptedData,
      a:"138589469db65ee29e1acb7a8c43087f"
    }
    httpRequest.post('',dataval).then((res)=>{
      loading.value = false;
      var resData = JSON.parse(sm4Util.decryptData_ECB(res));
      if(resData.head.rtn_msg.code == "000"){
        let params = { URL: resData.body.payurl };
        window.location.href = params.URL;
      }else{
        Toast(resData.head.rtn_msg.message);
      }
      // window.location.href = resData.body.payurl;
    })
  }

  const route = useRoute();
  const propData = JSON.parse(route.params.data);
  const ybxxList : any = ref(null);
  const xh : any = ref(null);
  const loading = ref(false);

  onMounted(()=>{
    if(propData.type == "dj"){
      xh.value = propData.item.xh;
    }
    getCxjmHd();
    // getToken();
  })
</script>

<template>
  <div>
    <t-list v-for="(item,index) in ybxxList" :key="index">
      <t-cell align="middle">
        <span class="cell">证件号码：</span>
        <span class="cell">{{ item.sbh }}</span>
      </t-cell>
      <t-cell align="middle">
        <span class="cell">经办机构：</span>
        <span class="cell">{{ item.jbjgmc }}</span>
      </t-cell>
      <t-list v-for="(element,idx) in item.hdxx" :key="idx">
        <t-cell align="middle">
          <span class="cell">缴费名称：</span>
          <span class="cell">{{ element.zspmmc }}</span>
        </t-cell>
        <t-cell align="middle">
          <span class="cell">所属期起：</span>
          <span class="cell">{{ element.ssqq }}</span>
        </t-cell>
        <t-cell align="middle">
          <span class="cell">所属期止：</span>
          <span class="cell">{{ element.ssqz }}</span>
        </t-cell>
        <t-cell align="middle">
          <span class="cell">缴费金额：</span>
          <span class="cell">{{ element.jfje }}</span>
        </t-cell>
      </t-list>
    </t-list>
    <div class="row">
      <t-button size="large" theme="primary" block @click="jk">缴款</t-button>
    </div>
    <t-loading text="加载中" :loading="loading" layout="vertical" fullscreen />
  </div>
</template>

<style scoped>
  .row{
    margin-top: 20px;
  }
</style>
