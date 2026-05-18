<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { default as SMGNativeJS } from '../../utils/gt4native.js'
import { useRouter,useRoute } from 'vue-router';
import { sm4Util  } from '../../utils/sm4.js';
import { getReqInfo, getToken } from '../../utils/common.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequest from '../../utils/http';

  const router = useRouter();
  const route = useRoute();
  const propData = JSON.parse(route.params.data);
  const showjkmsg = ref(false);
  const yzcsvisibel = ref(false);
  const yzcstext = ref("");
  const jktext = ref("");
  

  const wszmPicture : any = ref("");

  const dyWszm = () => {
    let obj = {
				"zsxmDm":propData.zsxmdm,
				"dzsphms":[propData.dzsphm],
				"pdfZhbj":"1"
			}
    
    var data = getReqInfo("HB.HP.MDZSWJ.DZSWJ1CZ.WSZMWSSDY",obj);
    const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));

    const dataval = {
      json:decryptedData,
      a:"138589469db65ee29e1acb7a8c43087f"
    }
    httpRequest.post('',dataval).then((res)=>{
      var resData = JSON.parse(sm4Util.decryptData_ECB(res));
      console.log(resData)
      if(resData.head.rtn_msg.code == "000"){
        let obj = {
              url:resData.body.wssHpResponseBeans[0].base64Grid,
              fileName:"",
              fileType:"jpg"
            }
            router.push({ name: 'picture', params: { data: JSON.stringify(obj) }});
      }else{
       if(resData.head.rtn_msg.code == "999" || resData.head.rtn_msg.Code == "999"){
            //如果超时,提示超时，弹框关闭页面回首页
            yzcstext.value = resData.head.rtn_msg.message || resData.head.rtn_msg.Message;
            yzcsvisibel.value = true;
        }else{
          jktext.value = resData.head.rtn_msg.message;
          showjkmsg.value = true;
        }
      }
    })
  }

  const goback = () => {
    if(propData.type == "lh"){
        router.go(-2);
    }else if(propData.type == "ylhdd"){
      router.go(-2);
    }else{
        router.go(-1);
    }
  }

   const yzcsConfirm = () => {
    let params = "gt4://taxapp/home/open"
    SMGNativeJS.commonuseTypes.nativeRouter(params,(type:any, result:any, error:any) => {})
  }

  onMounted(()=>{
   
  })
</script>

<template>
  <div class="head">
    <img src="../../assets/paysuccess.png" id="pictureUrl" data-preview-src="" data-preview-group="1" alt="加载失败"/>
    <p>支付成功</p>
  </div>
  <div class="body">
    <b>￥</b>
	<span>{{propData.jfzje}}</span>
  </div>
  <div class="button-group">
    <t-button class="tbtn" theme="primary" type="submit" size="large" @click="dyWszm">打印完税凭证</t-button>
    <t-button class="tbtn" theme="primary" type="submit" size="large" @click="goback">返回</t-button>
  </div>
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
</template>

<style scoped>
    .head{
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 20px 0 0 0;
    }
    .body{
        display: flex;
        justify-content: center;
        padding: 20px 0;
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
</style>
