<template>
  <div>
    <div class="steps-horizontal-demo-block">
      <t-steps :current="options.value" readonly @change="onFirstChange">
        <t-step-item v-for="(item,index) in count" :key="index" :title="item.title" />
      </t-steps>
    </div>
  </div>
  <t-form
    ref="form"
    reset-type="empty"
    show-error-message
    label-align="top"
    scroll-to-first-error="auto"
  >
    <t-form-item label="办税服务厅名称" name="mc">
      <t-input v-model="mc" borderless readonly></t-input>
    </t-form-item>
    <t-form-item label="办税服务厅地址" name="dz">
      <t-input v-model="dz" borderless readonly></t-input>
    </t-form-item>
    <t-form-item label="预约业务" name="yyyw">
      <t-input v-model="yyyw" borderless readonly></t-input>
    </t-form-item>
    <t-form-item label="预约日期" name="yyrq">
      <t-input v-model="yyrq" borderless readonly></t-input>
    </t-form-item>
    <t-form-item label="预约时间" name="yysj">
      <t-input v-model="yysj" borderless readonly></t-input>
    </t-form-item>
    <t-form-item label="预约人证件号码" name="yyrzjhm">
      <t-input v-model="yyrzjhm" borderless readonly></t-input>
    </t-form-item>
    <t-form-item label="预约人联系电话" name="yddh">
      <t-input v-model="yddh" borderless readonly></t-input>
    </t-form-item>
  </t-form>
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
    <t-button class="tbtn" shape="round" type="submit" size="large" @click="tj">提交</t-button>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, onMounted } from 'vue';
import { useRouter,useRoute } from 'vue-router';
import { sm4Util  } from '../../../utils/sm4.js';
import { getReqInfo,getToken } from '../../../utils/common.js'
import { default as SMGNativeJS } from '../../../utils/gt4native.js'
import httpRequestb from '../../../utils/byshttp';
import { Toast } from 'tdesign-mobile-vue';

const router = useRouter();
const route = useRoute();
const propData = JSON.parse(route.params.data);

const mc = ref(null);
const dz = ref(null);
const yyyw = ref(null);
const yyrq = ref(null);
const yysj = ref(null);
const yyrzjhm = ref(null);
const yddh = ref(null);
const nsrsbh = ref(null);
const showjkmsg = ref(false);
const jktext = ref("");
const yzcsvisibel = ref(false);
const yzcstext = ref("");
const options = reactive({
  value: 3
});
const count = [
    {title:"选择办税大厅",value:"1"},
    {title:"选择业务类型",value:"2"},
    {title:"选择预约时间",value:"3"},
    {title:"预约提交",value:"4"},
];
const onFirstChange = (current: number) => {
  options.value = current;
};

const yzcsConfirm = () => {
    let params = "gt4://taxapp/home/open"
    SMGNativeJS.commonuseTypes.nativeRouter(params,(type:any, result:any, error:any) => {})
  }

const tj = () => {
  let taxML = {
						"actionName": "wsyy",
						"methodName": "saveYyInfo",
						"swjgj_dm": propData.listobj.objlist.jgbm,
						"swjg_dm": propData.listobj.objlist.dtbm,
						"dtmc": propData.listobj.objlist.dtmc,
						"ywcklx_dm": propData.listobj.yysxdm,
						"ywmc": propData.listobj.yysxmc,
						"yyrq": propData.yyrq,
						"yysj": propData.yysjd,
						"zjhm": propData.zjhm,
						"nsrsbh":  nsrsbh.value,
						"sjh": propData.sjh,
						"areaid": "",
						"areamc": "",
						"yzm": propData.yzm,
						"tz_h": "",
						"jy_h": ""
					}
  var data = getReqInfo("com.nsfw.itbys",{taxML : taxML}); 
  const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        } 
        console.log(JSON.stringify(data))
        httpRequestb.post('',dataval).then((res)=>{
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(JSON.stringify(resData))
          var code_head = resData.head.rtn_code;
          var data = resData.body.taxML;
          if(code_head == '0'){
              if(data.flag=='Y'){//预约成功
					    	//alert成功，点击确定回到预约办税页面
                let obj = {
                  datainfo : (data.info).replace(/<\/?.+?>/g,"").replace(/ /g,"")
                }
                router.push({name:"success" , params : { data : JSON.stringify(obj)}});
					    }else{
					    	Toast(data.info);
					    }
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

onMounted(async ()=>{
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
        let exinfo = JSON.parse(token.extInfo)
        nsrsbh.value = exinfo.nsrsbh;
      }
    mc.value = propData.listobj.objlist.dtmc;
    dz.value = propData.listobj.objlist.dtdz;
    if(propData.listobj.objlist.ssqydz && propData.listobj.objlist.ssqydz.length > 0){
      yyyw.value = propData.listobj.yysxmc+"【"+propData.listobj.objlist.ssqydz+"】";
		}else{
      yyyw.value = propData.listobj.yysxmc;
		}	
    yyrq.value = propData.yyrq;
    yysj.value = propData.yysjd;
    yyrzjhm.value = propData.yhxm;
    yddh.value = propData.sjh;
  })
</script>

<style scoped>
  .button-group {
    box-sizing: border-box;
    padding: 20px;
    display: flex;
    justify-content: space-around;
    position: relative;
  }
  .tbtn{
    width: 90%;
  }
  .steps-horizontal-demo-block{
    background-color: #fff;
    padding: 10px 0;
  }
</style>
