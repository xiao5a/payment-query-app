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
          var data = getReqInfo("TEST.HB.HP.MDZSWJ.DZSWJ1CZ.FSYZM",obj);
          console.log(data)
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
              Toast("短信已发送成功，请查收");
            }else{
              jktext.value = resData.head.rtn_msg.Message;
              showjkmsg.value = true;
            }
          })
        }else if(propData.type == "yb"){
          let obj = {
			  		"mbid": "SMS_271910127"
			  	}
          var data = getReqInfo("TEST.HB.HP.MDZSWJ.DZSWJ1CZ.FSYZM",obj);
          console.log(data)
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
              Toast("短信已发送成功，请查收");
            }else if(resData.head.rtn_msg.code == "9999" || resData.head.rtn_msg.Code == "9999"){
            //如果超时,提示超时，弹框关闭页面回首页
            yzcstext.value = resData.head.rtn_msg.message || resData.head.rtn_msg.Message;
            yzcsvisibel.value = true;
        }else{
              jktext.value = resData.head.rtn_msg.Message;
              showjkmsg.value = true;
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
        jktext.value = "请输入验证码";
              showjkmsg.value = true;
        return;
      }
      sftf.value = true;
      tval.value = 'tbtna';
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
				  zhmc:propData.item.zhmc,
				  yzpzxh:propData.ybktfxq[0].yzpzxh,
				  tfList:tflist
        }
        var data = getReqInfo("TEST.HB.CX.MDZSWJ.DZSWJ1CZ.BCKTFXX",obj);
        console.log(data)
        const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        }  
         httpRequest.post('',dataval).then((res)=>{
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(resData)
          if(resData.head.rtn_msg.code == "000"){
              //退费成功
              tfvisible.value = true;
          }else if(resData.head.rtn_msg.code == "9999" || resData.head.rtn_msg.Code == "9999"){
            //如果超时,提示超时，弹框关闭页面回首页
            yzcstext.value = resData.head.rtn_msg.message || resData.head.rtn_msg.Message;
            yzcsvisibel.value = true;
        }else{
            jktext.value = resData.head.rtn_msg.message;
              showjkmsg.value = true;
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
        var data = getReqInfo("TEST.HB.QT.MDZSWJ.DZSWJ1CZ.CXJMTFSQ",obj);
        console.log(data)
        const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        }  
         httpRequest.post('',dataval).then((res)=>{
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(resData)
          if(resData.head.rtn_msg.code == "000"){
              //退费成功
              tfvisible.value = true;
          }else if(resData.head.rtn_msg.code == "9999" || resData.head.rtn_msg.Code == "9999"){
            //如果超时,提示超时，弹框关闭页面回首页
            yzcstext.value = resData.head.rtn_msg.message || resData.head.rtn_msg.Message;
            yzcsvisibel.value = true;
        }else{
            jktext.value = resData.head.rtn_msg.message;
              showjkmsg.value = true;
          }
        })
      }
    }

    const tfConfirm = () => {
      router.go(-4)
    }

    const yzcsConfirm = () => {
    let params = "gt4://taxapp/home/open"
    SMGNativeJS.commonuseTypes.nativeRouter(params,(type:any, result:any, error:any) => {})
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
    const showjkmsg = ref(false);
    const jktext = ref("");
    const yzcsvisibel = ref(false);
    const yzcstext = ref("");
    const yddh = ref("13207137787");
    const sftf = ref(false);
    const tval = ref('tbtn')

  onMounted(()=>{
      // console.log(propData)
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
    <t-dialog
      v-model:visible="showjkmsg"
      :content="jktext"
      confirm-btn="确定"
      :close-on-overlay-click="false"
    >
    </t-dialog>
    <t-dialog
      v-model:visible="yzcsvisibel"
      :content="yzcstext"
      confirm-btn="确定"
      @confirm="yzcsConfirm"
      :close-on-overlay-click="false"
    >
    </t-dialog>
    <div class="row">
      <t-button  :class="tval" shape="round" size="large" :disabled="sftf" block @click="gotf">退费</t-button>
    </div>
  </div>
</template>

<style scoped>
  .row{
    margin-top: 20px;
    display: flex;
    justify-content: center;
  }
  .tbtn{
    width: 90%;
  }
  .tbtna{
    width: 90%;
    background-color: #aaa!important;
  }
</style>
