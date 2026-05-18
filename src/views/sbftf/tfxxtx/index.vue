<script setup lang="ts">
import { onMounted, ref, reactive } from 'vue'
import { sm4Util  } from '../../../utils/sm4.js';
import { getReqInfo,getToken } from '../../../utils/common.js'
import { default as SMGNativeJS } from '../../../utils/gt4native.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequest from '../../../utils/http';
import { useRouter,useRoute } from 'vue-router';

    const gotf = () => {
      if(!tfly.value){
        jktext.value = "请输入退费理由";
              showjkmsg.value = true;
        return;
      }
      if(propData.type == "yl"){
        let obj = {
					"yhzh": propData.item.yhzh,				
					"lxrmc": xm.value,								
					"yhlb": propData.item.yhhbDm,									
					"zhlx": "1",										
					"ryzt": propData.ybktfxq.ryzt,	
					"mxlsh": propData.ybktfxq.mxlsh,
					"yhzhmc": propData.item.yhyywdMc,						
					"lxrdh": yddh.value
				}
        var data = getReqInfo("TEST.HB.TF.MDZSWJ.DZSWJ1CZ.GRSBFTFSQ",obj); 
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
      }else{
        let obj = {
          tfly:tfly.value,
          djxx:propData.djxx,
          type:propData.type,
          item:propData.item,
          ybktfxq:propData.ybktfxq,
          yddh:yddh.value,
        }
        router.push({ name: 'jym' , params: {data : JSON.stringify(obj)}})
      }
    }

    const tfConfirm = () => {
      router.go(-3)
    }

    const yzcsConfirm = () => {
    let params = "gt4://taxapp/home/open"
    SMGNativeJS.commonuseTypes.nativeRouter(params,(type:any, result:any, error:any) => {})
  }

    const router = useRouter();
    const cxList : any = ref([]);
    const route = useRoute();
    const propData = JSON.parse(route.params.data);
    const tfly : any = ref(null);
    const xm : any = ref(null);
    const zjhm : any = ref(null);
    const yddh : any = ref(null);
    const tfvisible : any = ref(false);
    const showjkmsg = ref(false);
    const jktext = ref("");
    const yzcsvisibel = ref(false);
    const yzcstext = ref("");

  onMounted(async ()=>{
    try {
      let token = await getToken();
      if(token.ok == "N"){
        if(token.code == "9999"){
          yzcstext.value = token.msg;
          yzcsvisibel.value = true;
        }else{
          jktext.value = token.msg;
          showjkmsg.value = true;
        }
      }else{
        xm.value = token.nsrmc;
        zjhm.value = token.nsrsbh;
        yddh.value = token.yddh;
      }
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
   <div class="button-group">
    <t-button class="tbtn" shape="round" type="submit" size="large" @click="gotf">退费</t-button>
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
  .newDiv{
    padding: 10px 0;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .newcenter{
    width: 90%;
    background-color: #fff;
  	padding:10px;
    margin-bottom: 8px;
  	/* border: 1px solid #999; */
    box-shadow: 2px 2px 5px 3px #eee;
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
