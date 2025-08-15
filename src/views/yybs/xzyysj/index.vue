<template>
  <div>
    <div class="steps-horizontal-demo-block">
      <t-steps :current="options.value" readonly @change="onFirstChange">
        <t-step-item v-for="(item,index) in count" :key="index" :title="item.title" />
      </t-steps>
    </div>
    <div>
      <t-form
        ref="form"
        reset-type="empty"
        show-error-message
        label-align="top"
        scroll-to-first-error="auto"
      >
        <t-form-item label="预约时间" arrow name="yysj" @click="yysjvisible = true">
          <t-input v-model="yysj" borderless placeholder="请选择您的预约时间" readonly></t-input>
          <t-popup v-model="yysjvisible" placement="bottom">
             <t-tabs :value="currentValue" :list="list" :space-evenly="false" @change="onChange">
                <div class="ridio">
                  <t-radio-group class="horizontal-box" :value="radio1" @change="onChange1">
                    <view v-for="(item, index) in sjArr" :key="index" :class="`card ${radio1 == item.yysjd ? 'card--active' : ''}`">
                      <icon v-if="radio1 == item.yysjd" name="check" class="card__icon" />
                      <t-radio :value="item.yysjd" :label="item.yysjd" icon="none" borderless :disabled="(item.sy && item.sy > 0) ? false : true"/>
                    </view>
                  </t-radio-group>
                </div>
                <div class="row">
                  <t-button size="large" theme="primary" block @click="choose">确定选择</t-button>
                </div>
             </t-tabs>
          </t-popup>
        </t-form-item>
        <t-form-item label="身份证号" arrow name="sfzh" @click="sfzhvisible = true">
          <t-input v-model="sfzh" borderless placeholder="请选择您的身份证号" readonly></t-input>
          <t-popup v-model="sfzhvisible" placement="bottom">
            <t-picker
              :columns="sfzhArr"
              @confirm="sfzhConfirm"
              @cancel="sfzhvisible = false"
            >
              <template #option="item">{{ item.label }}</template></t-picker
            >
          </t-popup>
        </t-form-item>
        <t-form-item label="手机号" name="yddh">
          <t-input v-model="yddh" borderless  placeholder="请输入您的手机号码"></t-input>
        </t-form-item>
        <t-form-item label="验证码" name="yzm">
          <t-input v-model="yzm" borderless placeholder="请输入短信验证码"></t-input><a id="_getVerifyCode_" @click="sendyzm"> {{countdownText}}</a>
        </t-form-item>
      </t-form>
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
    <div class="row">
      <t-button class="tbtn" size="large" shape="round" block @click="next">下一步</t-button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, onMounted } from 'vue';
import { useRouter,useRoute } from 'vue-router';
import { sm4Util  } from '../../../utils/sm4.js';
import { getReqInfo,getToken } from '../../../utils/common.js';
import { default as SMGNativeJS } from '../../../utils/gt4native.js'
import httpRequestb from '../../../utils/byshttp';
import { Icon } from 'tdesign-icons-vue-next';
import { Toast } from 'tdesign-mobile-vue';

const router = useRouter();
const route = useRoute();
const propData = JSON.parse(route.params.data);
const options = reactive({
  value: 2
});
const countdownText = ref('获取验证码');
const sfzhvisible = ref(false);
const yysjvisible = ref(false);
const sfzh = ref(null);
const yysj = ref(null);
const yddh = ref(null);
const yzm = ref(null);
const djxh = ref(null);
const nsrsbh = ref(null);
const countdown = ref(60);
const isCountingDown = ref(false);
const sfzhValue = ref(null);
const sfzhArr : any = ref([]);
const list : any = ref([]);
const currentValue = ref(null);
const sjArr : any = ref([]);
const radio1 = ref(null);
const groupedArr : any = ref([]);
const showjkmsg = ref(false);
const jktext = ref("");
const yzcsvisibel = ref(false);
const yzcstext = ref("");
const count = [
    {title:"选择办税大厅",value:"1"},
    {title:"选择业务类型",value:"2"},
    {title:"选择预约时间",value:"3"},
    {title:"预约提交",value:"4"},
];
const onFirstChange = (current: number) => {
  options.value = current;
};

const onChange1 = (value: any, context: { e: Event }) => {
  console.log(value)
  radio1.value = value;
};

const yzcsConfirm = () => {
    let params = "gt4://taxapp/home/open"
    SMGNativeJS.commonuseTypes.nativeRouter(params,(type:any, result:any, error:any) => {})
  }

const sfzhConfirm = (val: string[], context: number[]) => {
  sfzh.value = context.label[0];
  sfzhValue.value = val[0];
  sfzhvisible.value = false;
}

const getSmrzxx = () => {
  var taxML = {"actionName":"wsyy","methodName":"zjhmXlk","nsrsbh":nsrsbh.value,"djxh":djxh.value};
  var data = getReqInfo("com.nsfw.itbys",{taxML : taxML}); 
  const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        } 
        console.log(JSON.stringify(data))
        httpRequestb.post('',dataval).then((res)=>{
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(resData)
          var code_head = resData.head.rtn_code;
          if(code_head == '0'){
            var taxML = resData.body.taxML;
            if(taxML.zjhmXlk && taxML.zjhmXlk.length > 0){
              var zjhmXlk = taxML.zjhmXlk;
						  for(var indx in zjhmXlk){
						  	var record = zjhmXlk[indx]; 
						  	record.value = zjhmXlk[indx].YHSFZJHM;
						  	record.label = zjhmXlk[indx].YHXM + "【"+blockZjhm(zjhmXlk[indx].YHSFZJHM)+"】";
						  	record.sjhm = zjhmXlk[indx].YHSJHM;
						  }
              sfzhArr.value = zjhmXlk;
              getYysj()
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

const getYysj = () => {
  var taxML = {"actionName":"wsyy","methodName":"mobile_YYSJ","dtbm": propData.objlist.dtbm,"ywbm": propData.yysxdm};
  var data = getReqInfo("com.nsfw.itbys",{taxML : taxML}); 
  const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        } 
        console.log(JSON.stringify(data))
        httpRequestb.post('',dataval).then((res)=>{
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(resData)
          var code_head = resData.head.rtn_code;
          var data = resData.body.taxML.data;
          if(code_head == '0'){
            if(data.length>0){
              const uniqueYyrqArray = [];
              const seen = {};
              for (let i = 0; i < data.length; i++) {
                  const currentYyrq = data[i].yyrq;
                  if (!seen[currentYyrq]) {
                      seen[currentYyrq] = true;
                      uniqueYyrqArray.push(currentYyrq);
                  }
              }
              const resultArray = uniqueYyrqArray.map(date => {
                  const parts = date.split('-');
                  const month = parts[1];
                  const day = parts[2];
                  return {
                      label: `${month}月${day}日`,
                      value: date  // 获取年份后两位，这里假设你想要这样处理，可按需调整
                  };
              });
              currentValue.value = resultArray[0].value;
              list.value = resultArray;
              const groupedArray = Object.values(data.reduce((acc, current) => {
                  const date = current.yyrq;
                  if (!acc[date]) {
                      acc[date] = [];
                  }
                  acc[date].push(current);
                  return acc;
              }, {}));
              groupedArr.value = groupedArray;
              sjArr.value = groupedArray[0];
            }else{
              //暂无可预约时间,返回
              router.back();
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

const choose = () => {
  if(!radio1.value){
    Toast("请选择预约时间！");
    return;
  }
  yysj.value = currentValue.value + " " + radio1.value;
  yysjvisible.value = false;
}

const sendyzm = () => {
  if(!currentValue.value){
    Toast("请选择预约日期");
    return;
  }
  if(!radio1.value){
    Toast("请选择预约时间");
    return;
  }
  if(!yddh.value){
    Toast("手机号码不能为空");
    return;
  }else if(!isPoneAvailable(yddh.value)){
		Toast("请您先填写正确的手机号");
		return;
	}
  if (!isCountingDown.value){
    isCountingDown.value = true;
    countdown.value = 60;
    startCountdown();
    var taxML = {"actionName":"wsyy","methodName":"sendDxYZM","sjh":yddh.value};
    var data = getReqInfo("com.nsfw.itbys",{taxML : taxML}); 
  const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        } 
        console.log(JSON.stringify(data))
        httpRequestb.post('',dataval).then((res)=>{
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(resData)
          var code_head = resData.head.rtn_code;
          var data = resData.body.taxML;	
          if(code_head == '0'){
            if(data.flag=='Y'){
              Toast("验证码已发送到您的手机，请查收！")
            }else{
              Toast(data.info)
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
}

const isPoneAvailable = (pone) => {
		let myreg = /^[1][3,4,5,6,7,8,9][0-9]{9}$/;
		if (!myreg.test(pone)) {
			return false;
		} else {
			return true;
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

const onChange = (value: string) => {
  currentValue.value = value;
  const matchedArrays = getSameYyrqArrays(value, groupedArr.value);
  console.log(JSON.stringify(matchedArrays))
  sjArr.value = matchedArrays[0];
  radio1.value = null;
};

const getSameYyrqArrays = (targetYyrq, nestedArray) => {
    const result = [];
    for (let i = 0; i < nestedArray.length; i++) {
        const innerArray = nestedArray[i];
        const firstObjYyrq = innerArray[0].yyrq;
        if (firstObjYyrq === targetYyrq) {
            result.push(innerArray);
        }
    }
    return result;
}

const blockZjhm = (sfzjhm) => {
	    if (sfzjhm != undefined && sfzjhm.length >= 18) {
	        return sfzjhm.slice(0, sfzjhm.length - (8 + 4)) + "********" + sfzjhm.slice(sfzjhm.length - 4);
	    }
	    return sfzjhm;
	}

const next = () => {
  if(!currentValue.value){
    Toast("请选择预约日期");
    return;
  }
  if(!radio1.value){
    Toast("请选择预约时间");
    return;
  }
  if(!yddh.value){
    Toast("手机号码不能为空");
    return;
  }else if(!isPoneAvailable(yddh.value)){
		Toast("请您先填写正确的手机号");
		return;
	}
  if(!yzm.value){
    Toast("请输入验证码");
    return;
  }
  var taxML = {"actionName":"wsyy","methodName":"checkYZM","yzm":yzm.value}
  var data = getReqInfo("com.nsfw.itbys",{taxML : taxML}); 
  const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        } 
        console.log(JSON.stringify(data))
        httpRequestb.post('',dataval).then((res)=>{
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(resData)
          var code_head = resData.head.rtn_code;
          var data = resData.body.taxML;	
          if(code_head == '0'){
            if(data.flag=='Y'){
              let obj = {yyrq: currentValue.value,yysjd: radio1.value,zjhm: sfzhValue.value,yhxm: sfzh.value,sjh: yddh.value,yzm: yzm.value, listobj: propData}
              router.push({ name: 'yytj' , params:{ data : JSON.stringify(obj)} });
            }else{
              Toast(data.info)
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
        djxh.value = exinfo.djxh;
        nsrsbh.value = exinfo.nsrsbh;
      }
    getSmrzxx();
  })
</script>

<style scoped>
    .card {
  display: block;
  position: relative;
  margin: 16px;
  border-radius: 6px;
  overflow: hidden;
  box-sizing: border-box;
  border: 1.5px solid #eee;
}

.card--active {
  border-color: #0052d9;
}

.card--active::after {
  content: '';
  display: block;
  position: absolute;
  left: 0;
  top: 0;
  width: 0;
  border: 14px solid #0052d9;
  border-bottom-color: transparent;
  border-right-color: transparent;
}

.card__icon {
  display: block;
  color: #fff;
  position: absolute;
  left: 1.5px;
  top: 1.5px;
  z-index: 1;
  font-size: 14px;
}

/* 横向布局 */
.horizontal-box {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
}

.horizontal-box .card {
  width: 25%;
  margin: 0;
}

.ridio{
  margin: 10px;
}
.steps-horizontal-demo-block{
    background-color: #fff;
    padding: 10px 0;
  }
.row{
  margin-top: 20px;
  display: flex;
  justify-content: center;
}
.tbtn{
  width: 90%;
}
</style>
