<script setup lang="ts">
import { onMounted, ref, reactive } from 'vue'
import { sm4Util  } from '../../../utils/sm4.js';
import { getReqInfo,getToken } from '../../../utils/common.js'
import { default as SMGNativeJS } from '../../../utils/gt4native.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequest from '../../../utils/http';
import { useRouter,useRoute } from 'vue-router';

    //养老退费进度
    const queryYltfjd = () => {
        loading.value = true;
        var data = getReqInfo("HB.TF.MDZSWJ.DZSWJ1CZ.GRSBFTFLISHICX",{"page_req": {"current_page": 1,"page_size": 99}}); 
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
            cxList.value = resData.body.page_info.items;
          }else{
            Toast(resData.head.rtn_msg.message);
          }
        })
    }

    //医保退费进度
    const queryYbtfjd = () => {
        loading.value = true;
        var data = getReqInfo("HB.QT.MDZSWJ.DZSWJ1CZ.GETCXJMTFSQINFO",{"cxjmSbtfxx": {"zsxm": "10212","grsbbm":propData.djxx.cxjmsbbm}}); 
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
            cxList.value = resData.body.cxjmSbtfxxList;
          }else{
            Toast(resData.head.rtn_msg.message);
          }
        })
    }

    //灵活退费进度
    const queryLhtfjd = () => {
         loading.value = true;
        var data = getReqInfo("TEST.HB.CX.MDZSWJ.DZSWJ1CZ.QYJGBLHTFJDXX",{"page_req": {"current_page": "1","page_size": "99"},"type":"1","grsbbm":propData.djxx.dwsbbm}); 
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
            cxList.value = resData.body.cxjmSbtfxxList;
          }else{
            Toast(resData.head.rtn_msg.message);
          }
        })
    }

    const gotf = () => {
      if(propData.type == "yl"){
        let obj = {
					"yhzh": propData.item.yhzh,				
					"lxrmc": xm.value,								
					"yhlb": propData.item.yhyywdDm,									
					"zhlx": "1",										
					"ryzt": propData.ybktfxq.ryzt,	
					"mxlsh": propData.ybktfxq.mxlsh,
					"yhzhmc": propData.item.yhyywdMc,						
					"lxrdh": yddh.value
				}
        var data = getReqInfo("HB.TF.MDZSWJ.DZSWJ1CZ.GRSBFTFSQ",obj); 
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
            //退费成功
            tfvisible.value = true;
          }else{
            Toast(resData.head.rtn_msg.message);
          }
        })
      }else{
        let obj = {
          tfly:tfly.value,
          djxx:propData.djxx,
          type:propData.type,
          item:propData.item,
          ybktfxq:propData.ybktfxq,
          yddh:yddh.value
        }
        router.push({ name: 'jym' , params: {data : JSON.stringify(obj)}})
      }
    }

    const tfConfirm = () => {
      router.go(-3)
    }

    const router = useRouter();
    const cxList : any = ref([]);
    const loading = ref(false);
    const route = useRoute();
    const propData = JSON.parse(route.params.data);
    const tfly : any = ref(null);
    const xm : any = ref(null);
    const zjhm : any = ref(null);
    const yddh : any = ref(null);
    const tfvisible : any = ref(false);

  onMounted(async ()=>{
    console.log(propData)
    try {
      let token = await getToken();
      xm.value = token.fullName;
      zjhm.value = token.idCard;
      yddh.value = token.mobile;
      // 这里可以使用 dlinfo 的值
    } catch (error) {
      console.error('获取 token 出错：', error);
    }
  })
</script>

<template>
  <t-form
    ref="form"
    reset-type="empty"
    show-error-message
    label-align="top"
    scroll-to-first-error="auto"
  >
    <t-form-item label="姓名" name="name">
      <t-input v-model="xm" borderless readonly></t-input>
    </t-form-item>
    <t-form-item label="证件号码" name="zjhm">
      <t-input v-model="zjhm" borderless readonly></t-input>
    </t-form-item>
    <t-form-item label="开户行所在地" name="xzqhMc">
      <t-input v-model="propData.item.xzqhMc" borderless readonly></t-input>
    </t-form-item>
    <t-form-item label="银行行别" name="yhhbMc">
      <t-input v-model="propData.item.yhhbMc" borderless readonly></t-input>
    </t-form-item>
    <t-form-item label="开户银行" name="yhyywdMc">
      <t-input v-model="propData.item.yhyywdMc" borderless readonly></t-input>
    </t-form-item>
    <t-form-item label="银行账号" name="yhzh">
      <t-input v-model="propData.item.yhzh" borderless readonly></t-input>
    </t-form-item>
    <t-form-item label="办理人电话" name="yddh">
      <t-input v-model="yddh" borderless readonly></t-input>
    </t-form-item>
    <t-form-item label="退费理由" name="tfly">
      <t-textarea
        v-model="tfly"
        class="textarea"
        indicator
        :maxlength="50"
        placeholder="请输入退费理由"
      ></t-textarea>
    </t-form-item>
  </t-form>
  <t-dialog
      v-model:visible="tfvisible"
      content="退费成功"
      confirm-btn="确定"
      :close-on-overlay-click="false"
      @confirm="tfConfirm"
    >
    </t-dialog>
   <div class="button-group">
    <t-button class="tbtn" theme="primary" type="submit" size="large" @click="gotf">退费</t-button>
  </div>
</template>

<style scoped>
  .row{
    margin-top: 20px;
  }
  .button-group {
    box-sizing: border-box;
    padding: 8px;
    display: flex;
    justify-content: space-around;
    position: relative;
  }
  .tbtn{
    width: 45%;
  }
  .newcenter{
  	padding:10px;
    margin-bottom: 8px;
  	border: 1px solid #999;
  	border-top-right-radius:8px ;
  	border-top-left-radius:8px ;
  	border-bottom-right-radius:8px ;
  	border-bottom-left-radius:8px ;
  }
  .newcenter p{
	display: flex;
  align-content: center;
  justify-content: space-between;
	margin: 0;
  }
  .newcenter span {
  	color: #000;
  	font-size: 14px;
  	line-height: 25px;
  }
  .newcenter span:first-child {
  	width: 35%;
  	margin-right: 2%;
  }
  .newli{
    padding: 6px;
  }
</style>
