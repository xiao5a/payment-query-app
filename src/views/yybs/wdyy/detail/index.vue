<template>
  <t-form
    ref="form"
    reset-type="empty"
    show-error-message
    label-align="top"
    scroll-to-first-error="auto"
  >
  <div class="lxTitle">
    <b></b>详情
  </div>
    <t-form-item label="办税服务厅名称" name="C_YYDT_MC">
      <t-input v-model="propData.C_YYDT_MC" borderless readonly></t-input>
    </t-form-item>
    <t-form-item label="办税服务厅地址" name="C_DIZ">
      <t-input v-model="propData.C_DIZ" borderless readonly></t-input>
    </t-form-item>
    <t-form-item label="业务类型" name="C_YWLX_MC">
      <t-input v-model="propData.C_YWLX_MC" borderless readonly></t-input>
    </t-form-item>
    <t-form-item label="预约日期" name="C_YYRQ">
      <t-input v-model="propData.C_YYRQ" borderless readonly></t-input>
    </t-form-item>
    <t-form-item label="预约时间" name="C_YYSJ">
      <t-input v-model="propData.C_YYSJ" borderless readonly></t-input>
    </t-form-item>
    <t-form-item label="预约状态" name="C_BLZT">
      <t-input v-model="propData.C_BLZT" borderless readonly></t-input>
    </t-form-item>
    <t-form-item label="预约人证件号码" name="C_ZJHMstar">
      <t-input v-model="propData.C_ZJHMstar" borderless readonly></t-input>
    </t-form-item>
    <t-form-item label="预约人联系电话" name="C_SJHM">
      <t-input v-model="propData.C_SJHM" borderless readonly></t-input>
    </t-form-item>
    <div class="row" v-if="propData.C_BLZT=='未办理'">
      <t-button class="tbtn" size="large" theme="primary" block @click="quyy(propData.C_UUID)">取消预约</t-button>
    </div>
  </t-form>
   <t-dialog
      v-model:visible="qxvisibel"
      :content="取消成功"
      confirm-btn="确定"
      @conform="qxconfirm"
      :close-on-overlay-click="false"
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
</template>
<script lang="ts" setup>
import { onMounted, ref, reactive } from 'vue'
import { sm4Util  } from '../../../../utils/sm4.js';
import { getReqInfo,getToken } from '../../../../utils/common.js'
import { default as SMGNativeJS } from '../../../../utils/gt4native.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequestb from '../../../../utils/byshttp';
import { useRouter,useRoute } from 'vue-router';

  const route = useRoute();
  const propData = JSON.parse(route.params.data);
  const router = useRouter();
  const showjkmsg = ref(false);
  const qxvisibel = ref(false);
  const jktext = ref("");
  const yzcsvisibel = ref(false);
  const yzcstext = ref("");

  const quyy = (gloabID : any) => {
    var taxML = {"actionName":"wsyy","methodName":"cancelYyInfo","uuid": gloabID};
    var data = getReqInfo("com.nsfw.itbys",{taxML : taxML}); 
    const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        } 
    httpRequestb.post('',dataval).then((res)=>{
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(resData)
          if(resData != null && resData != ''){
            var data = resData.body.taxML;				
			var code_head = resData.head.rtn_code;
            if(code_head == '0'){		
				console.log("+++++++++++ taxML +++++++++++++ "+JSON.stringify(res.body.taxML));
				if(data.flag == 'Y'){
                    qxvisibel.value = true;				
				}else{
					Toast(data.msg);
				}
			}else{
                jktext.value = resData.head.rtn_msg.Message;
                showjkmsg.value = true;
			}
          }else if(resData.head.rtn_msg.code == "999" || resData.head.rtn_msg.Code == "999"){
            //如果超时,提示超时，弹框关闭页面回首页
            yzcstext.value = resData.head.rtn_msg.message || resData.head.rtn_msg.Message;
            yzcsvisibel.value = true;
        }else{
            jktext.value = "数据异常！";
            showjkmsg.value = true;
          }
        })
  }

  const qxconfirm = () => {
    router.back();
  }

  const yzcsConfirm = () => {
    let params = "gt4://taxapp/home/open"
    SMGNativeJS.commonuseTypes.nativeRouter(params,(type:any, result:any, error:any) => {})
  }

  onMounted( ()=>{
    var reg = /^(\d{6})\d*(\d{4})$/;
	propData.C_ZJHMstar=propData.C_ZJHM.replace(reg, "$1****$2")
  })

</script>

<style lang="less" scoped>
.box {
  width: 100%;
  display: flex;
  justify-content: space-between;
}
.textarea {
  height: 100px;
  width: 100%;
}
.button-group {
  background-color: var(--bg-color-demo, #fff);
  box-sizing: border-box;
  padding: 16px;
  display: flex;
  justify-content: space-between;
  position: relative;
  border-bottom: 0.5px solid #e7e7e7;

  .t-button {
    height: 32px;
    flex: 1;

    &:not(:last-child) {
      flex: 1;
      margin-right: 16px;
    }
  }
}
.t-form .t-form__item{
  padding: 8px 16px;
}
.row{
  padding: 10px 0;
  display: flex;
  justify-content: center;
}
.tbtn{
  width: 90%;
}
</style>