<script setup lang="ts">
import { onMounted, ref, reactive } from 'vue'
import { sm4Util  } from '../../../utils/sm4.js';
import { getReqInfo,getToken } from '../../../utils/common.js'
import { default as SMGNativeJS } from '../../../utils/gt4native.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequest from '../../../utils/http';
import { useRouter,useRoute } from 'vue-router';

    const getZsxmlist = () => {
        var data = getReqInfo("TEST.HB.TF.MDZSWJ.DZSWJ1CZ.GRSBFTFCSH",{'csdm':"SBFTF_ZSXMCSH"}); 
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
            cxztArr.value = resData.body.rscldmList;
            tfxz.value = resData.body.zsxmList[0].label;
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

    const getJfnd = () => {
	  	let today = new Date();
	  	let intYear = today.getFullYear();
      if(propData.type == 'yb'){
        if((today.getMonth() + 1) > 8){
          intYear = intYear + 1
        }
      }
	  	let yearData = [];
	  	let data = {};
	  	let num  = 7;
	  	for(var i = 0;i<=num;i++){
	  		data = {
	  			"label" : intYear - i,
	  			"value" : intYear - i
	  		}
	  		yearData.push(data)
	  	}
      jfndArr.value = yearData;
	  }

    const gettfxx = () => {
      if(propData.type == 'yl'){
        let obj = {
          type:propData.type,
          jfnd:jfndValue.value,
          shzt:cxztValue.value
        }
        router.push({ name: 'tfxxxq' , params: {data : JSON.stringify(obj)}});
      }else if(propData.type == 'yb'){
        let obj = {
          type:propData.type,
          djxx:propData.djxx,
          jfnd:jfndValue.value
        }
        router.push({ name: 'tfxxxq' , params: {data : JSON.stringify(obj)}});
      }else if(propData.type == 'lh'){
        let obj = {
          type:propData.type,
          djxx:propData.djxx,
          SkStartDate:ssqq.value,
          SkFinishDate:ssqz.value
        }
        router.push({ name: 'tfxxxq' , params: {data : JSON.stringify(obj)}});
      }
    }

    const tfjd = () => {
      if(propData.type == 'yl'){
        let obj = {
          type:propData.type
        }
        router.push({ name: 'tfjd' , params: {data : JSON.stringify(obj)}});
      }else{
        let obj = {
          type:propData.type,
          djxx:propData.djxx
        }
        router.push({ name: 'tfjd' , params: {data : JSON.stringify(obj)}});
      }
    }

    const router = useRouter();
    const route = useRoute();
    const propData = JSON.parse(route.params.data);
    const xm : any = ref(null);
    const zjhm : any = ref(null);
    const sbjbjg : any = ref(null);
    const sbbm : any = ref(null);
    const ssqq : any = ref(new Date().getFullYear() + '-' + String(new Date().getMonth() + 1).padStart(2, '0') + '-' + String(new Date().getDate()).padStart(2, '0'));
    const ssqz : any = ref(new Date().getFullYear() + '-' + String(new Date().getMonth() + 1).padStart(2, '0') + '-' + String(new Date().getDate()).padStart(2, '0'));
    const tfxz : any = ref(null);
    const jfndvisible : any = ref(false);
    const szvisible : any = ref(false);
    const sqvisible : any = ref(false);
    const jfnd : any = ref(new Date().getFullYear());
    const jfndValue : any = ref(new Date().getFullYear());
    const cxzt : any = ref("请选择查询状态");
    const cxztValue : any = ref(null);
    const jfndData : any = ref([]);
    const cxztData : any = ref([]);
    const jfndArr : any = ref([]);
    const cxztArr : any = ref([]);
    const visible : any = ref(false);
    const showjkmsg = ref(false);
    const jktext = ref("");
    const yzcsvisibel = ref(false);
    const yzcstext = ref("");

    const yzcsConfirm = () => {
    let params = "gt4://taxapp/home/open"
    SMGNativeJS.commonuseTypes.nativeRouter(params,(type:any, result:any, error:any) => {})
  }

    const cxztConfirm = (val: string[], context: number[]) => {
        visible.value = false;
        cxzt.value = context.label[0];
        cxztValue.value = val[0];
    }

    const jfndConfirm = (val: string[], context: number[]) => {
      jfndvisible.value = false;
      jfnd.value = context.label[0];
      jfndValue.value = val[0];
    }

    const sqConfirm = (value: string) => {
      sqvisible.value = false;
      ssqq.value = value;
    }

    const szConfirm = (value: string) => {
      szvisible.value = false;
      ssqz.value = value;
    }

  onMounted(async ()=>{
    if(propData.type == 'yl'){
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
          }
        } catch (error) {
          console.error('获取 token 出错：', error);
        }
    }else if(propData.type == 'yb'){
      xm.value = propData.djxx.xm;
      zjhm.value = propData.djxx.zjhm;
      sbjbjg.value = propData.djxx.sbjgMc;
      sbbm.value = propData.djxx.cxjmsbbm;
      if((new Date().getMonth() + 1) > 8){
          jfnd.value = new Date().getFullYear() + 1;
          jfndValue.value = new Date().getFullYear() + 1;
        }
    }else if(propData.type == 'lh'){
      xm.value = propData.djxx.xm;
      zjhm.value = propData.djxx.zjhm;
      sbjbjg.value = propData.djxx.sbjbjgMc;
      sbbm.value = propData.djxx.dwsbbm;
    }
    getZsxmlist();
    getJfnd();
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
        <div class="lxTitle">
        <b></b>社保费退费人员信息
      </div>
        <t-form-item label="姓名" name="xm">
          <t-input v-model="xm" borderless readonly></t-input>
        </t-form-item>
        <t-form-item label="证件号码" name="zjhm">
          <t-input v-model="zjhm" borderless readonly></t-input>
        </t-form-item>
        <t-form-item label="社保经办机构" name="sbjbjg" v-show="propData.type == 'lh' || propData.type == 'yb'">
          <t-input v-model="sbjbjg" borderless readonly></t-input>
        </t-form-item>
        <t-form-item label="社保编码" name="sbbm" v-show="propData.type == 'lh' || propData.type == 'yb'">
          <t-input v-model="sbbm" borderless readonly></t-input>
        </t-form-item>
        <t-form-item label="费款所属期起" arrow name="ssqq" @click="sqvisible = true" v-show="propData.type == 'lh'">
          <t-input v-model="ssqq" borderless placeholder="请选择费款所属期起" readonly></t-input>
          <t-popup v-model="sqvisible" placement="bottom">
            <t-date-time-picker
              :value="ssqq"
              :mode="['date']"
              title="选择日期"
              start="2019-1-1"
              format="YYYY-MM-DD"
              @confirm="sqConfirm"
              @cancel="sqvisible = false"
            />
          </t-popup>
        </t-form-item>
        <t-form-item label="费款所属期止" arrow name="ssqz" @click="szvisible = true" v-show="propData.type == 'lh'">
          <t-input v-model="ssqz" borderless placeholder="请选择费款所属期止" readonly></t-input>
          <t-popup v-model="szvisible" placement="bottom">
            <t-date-time-picker
              :value="ssqz"
              :mode="['date']"
              title="选择日期"
              start="2019-1-1"
              format="YYYY-MM-DD"
              @confirm="szConfirm"
              @cancel="szvisible = false"
            />
          </t-popup>
        </t-form-item>
        <t-form-item label="退费险种" name="tfxz" v-show="propData.type == 'yl'">
          <t-input v-model="tfxz" borderless readonly></t-input>
        </t-form-item>
        <t-form-item label="缴费年度" arrow name="jfnd" @click="jfndvisible = true" v-show="propData.type == 'yl' || propData.type == 'yb'">
          <t-input v-model="jfnd" borderless placeholder="请选择缴费年度" readonly></t-input>
          <t-popup v-model="jfndvisible" placement="bottom">
            <t-picker
              v-model="jfndData"
              :columns="jfndArr"
              @confirm="jfndConfirm"
              @cancel="jfndvisible = false"
            >
              <template #option="item">{{ item.label }}</template></t-picker
            >
          </t-popup>
        </t-form-item>
        <t-form-item label="查询状态" arrow name="cxzt" @click="visible = true" v-show="propData.type == 'yl'">
          <t-input v-model="cxzt" borderless placeholder="请选择查询状态" readonly></t-input>
          <t-popup v-model="visible" placement="bottom">
            <t-picker
              v-model="cxztData"
              :columns="cxztArr"
              @confirm="cxztConfirm"
              @cancel="visible = false"
            >
              <template #option="item">{{ item.label }}</template></t-picker
            >
          </t-popup>
        </t-form-item>
        <div class="button-group">
          <t-button class="tbtn" shape="round" type="submit" size="large" @click="gettfxx">可退费信息查询</t-button>
          <t-button class="tbtn" shape="round" type="submit" size="large" @click="tfjd">已退费进度查询</t-button>
        </div>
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
</style>
