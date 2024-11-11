<script setup lang="ts">
import { onMounted, ref, reactive } from 'vue'
import { sm4Util  } from '../../../utils/sm4.js';
import { getReqInfo } from '../../../utils/common.js'
import { default as SMGNativeJS } from '../../../utils/gt4native.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequest from '../../../utils/http';
import { useRouter,useRoute } from 'vue-router';

    const getVerifyCode = () => {
      if (!isCountingDown.value) {
        // 开始倒计时
        isCountingDown.value = true;
        countdown.value = 60;
        startCountdown();
        if(propData.type == "lh"){
           let obj = {
			  		"mbid": "SMS_271910127",
			  		"xzlx":propData.djxx.zsxmDm
			  	}
          var data = getReqInfo("HB.HP.MDZSWJ.DZSWJ1CZ.FSYZM",obj);
           const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
          const dataval = {
            json:decryptedData,
            a:"138589469db65ee29e1acb7a8c43087f"
          }  
           httpRequest.post('',dataval).then((res)=>{
            var resData = JSON.parse(sm4Util.decryptData_ECB(res));
            console.log(resData)
            if(resData.head.rtn_msg.Code == "000"){
              key.value = resData.body.yzm
            }else{
              Toast(resData.head.rtn_msg.Message);
            }
          })
        }else if(propData.type == "yb"){
          let obj = {
			  		"mbid": "SMS_271910127"
			  	}
          var data = getReqInfo("HB.HP.MDZSWJ.DZSWJ1CZ.FSYZM",obj);
           const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
          const dataval = {
            json:decryptedData,
            a:"138589469db65ee29e1acb7a8c43087f"
          }  
           httpRequest.post('',dataval).then((res)=>{
            var resData = JSON.parse(sm4Util.decryptData_ECB(res));
            console.log(resData)
            if(resData.head.rtn_msg.Code == "000"){
              key.value = resData.body.yzm
            }else{
              Toast(resData.head.rtn_msg.Message);
            }
          })
        }
      }
    }

    const startCountdown = () => {
      const interval = setInterval(() => {
        if (countdown.value > 0) {
          countdownText.value = `${countdown.value}秒`;
          countdown.value--;
        } else {
          clearInterval(interval);
          countdownText.value = '获取验证码';
          isCountingDown.value = false;
        }
      }, 1000);
    }

    const gotf = () => {
      
      if(!yzm.value){
        Toast("请输入验证码");
        return;
      }
      if(yzm.value != key.value){
        Toast("输入验证码不正确");
        return;
      }
      if(propData.type == "lh"){
        let tflist = propData.ybktfxq.map((item)=>({
		    	skssqq:item.skssqq,
		    	skssqz:item.skssqz,
		    	yzpzxh:item.yzpzxh
		    }))
        let obj = {
          yhzh:propData.item.yhzh,
				  type:"1",
				  yhyywdDm:propData.item.yhyywdDm,
				  sqly:propData.tfly,
				  sbjbjgDm:propData.ybktfxq[0].sbjbjgDm,
				  zhmc:propData.item.yhyywdMc,
				  yzpzxh:propData.ybktfxq[0].yzpzxh,
				  tfList:tflist
        }
        var data = getReqInfo("HB.CX.MDZSWJ.DZSWJ1CZ.BCKTFXX",obj);
        console.log(JSON.stringify(data))
        const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        }  
         httpRequest.post('',dataval).then((res)=>{
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(resData)
          if(resData.head.rtn_msg.Code == "000"){
              //退费成功
              tfvisible.value = true;
              router.go(-4)
          }else{
            Toast(resData.head.rtn_msg.message);
          }
        })
      }else if(propData.type == "yb"){
        let obj = {
          cxjmSbtfxx:{
						fkssqq:propData.ybktfxq.fkssqq,
					  fkssqz:propData.ybktfxq.fkssqz,
					  jfje:propData.ybktfxq.jfje,
					  jkrq:propData.ybktfxq.jkrq,
					  pzhm:propData.ybktfxq.pzhm,
					  zsxm:propData.ybktfxq.zsxm,
					  yhzh:propData.item.yhzh,
					  yhyywdDm:propData.item.yhyywdDm,
					  sqly:propData.tfly,
					  jbrlxdh:propData.yddh,
					  grsbbm:propData.ybktfxq.grsbbm,
					  djxh:propData.djxx.djxh,
					  zjhm:propData.djxx.zjhm,
					  xm:propData.djxx.xm,
					  zjlx:propData.djxx.zjlx
					},
          key:key.value,
					yzm:yzm.value
        }
        var data = getReqInfo("HB.QT.MDZSWJ.DZSWJ1CZ.CXJMTFSQ",obj);
        console.log(JSON.stringify(data))
        const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        }  
         httpRequest.post('',dataval).then((res)=>{
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(resData)
          if(resData.head.rtn_msg.Code == "000"){
              //退费成功
              tfvisible.value = true;
          }else{
            Toast(resData.head.rtn_msg.message);
          }
        })
      }
    }

    const tfConfirm = () => {
      router.go(-4)
    }

    const router = useRouter();
    const route = useRoute();
    const propData = JSON.parse(route.params.data);
    const key : any = ref(null);
    const countdown = ref(60);
    const countdownText = ref('获取验证码');
    const isCountingDown = ref(false);
    const yzm = ref(null);
    const tfvisible = ref(false);

  onMounted(()=>{
      console.log(propData)
  })
</script>

<template>
  <div>
    <t-form
      ref="form"
      reset-type="empty"
      show-error-message
      label-align="top"
      scroll-to-first-error="auto"
    >
        <t-form-item label="手机号" name="yddh">
          <t-input v-model="propData.yddh" borderless readonly></t-input>
        </t-form-item>
        <t-form-item label="验证码" name="yzm">
          <t-input v-model="yzm" borderless placeholder="请输入短信验证码"></t-input><a id="_getVerifyCode_" @click="getVerifyCode">{{countdownText}}</a>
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
    <!-- <t-loading text="加载中" :loading="loading" layout="vertical" /> -->
    <div class="row">
      <t-button size="large" theme="primary" block @click="gotf">退费</t-button>
    </div>
  </div>
</template>

<style scoped>
  .row{
    margin-top: 20px;
  }
</style>
