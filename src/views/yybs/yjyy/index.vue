<template>
  <div>
    <div>
      <t-form
        ref="form"
        reset-type="empty"
        show-error-message
        label-align="top"
        scroll-to-first-error="auto"
      >
        <t-form-item label="服务厅名称" name="fwtmc">
          <t-input v-model="fwtmc" borderless  readonly></t-input>
        </t-form-item>
        <t-form-item label="服务厅地址" name="fwtdz">
          <t-input v-model="fwtdz" borderless  readonly></t-input>
        </t-form-item>
        <t-form-item label="业务类型" arrow name="yylx" @click="ywlxvisible = true">
          <t-input v-model="yylx" borderless placeholder="请选择业务类型" readonly></t-input>
          <t-popup v-model="ywlxvisible" placement="bottom">
            <t-picker
              :columns="taxML_YYXX.ywlxlist"
              @confirm="ywlxConfirm"
              @cancel="ywlxvisible = false"
            >
              <template #option="item">{{ item.label }}</template></t-picker
            >
          </t-popup>
        </t-form-item>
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
        <t-form-item label="证件号码" arrow name="zjhm" @click="sfzhvisible = true">
          <t-input v-model="sfzh" borderless placeholder="请选择您的身份证号" readonly></t-input>
          <t-popup v-model="sfzhvisible" placement="bottom">
            <t-picker
              :columns="taxML_YYXX.smrzrlist"
              @confirm="sfzhConfirm"
              @cancel="sfzhvisible = false"
            >
              <template #option="item">{{ item.label }}</template></t-picker
            >
          </t-popup>
        </t-form-item>
        <t-form-item label="联系电话" name="yddh">
          <t-input v-model="yddh" borderless  placeholder="请输入短信验证码"></t-input>
        </t-form-item>
        <t-form-item label="验证码" name="yzm">
          <t-input v-model="yzm" borderless placeholder="请输入短信验证码"></t-input><a id="_getVerifyCode_" @click="sendyzm"> {{countdownText}}</a>
        </t-form-item>
      </t-form>
    </div>
    <div class="row">
      <t-button size="large" shape="round" block @click="toYY">预约</t-button>
    </div>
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
    <t-dialog
      v-model:visible="yycgvisibel"
      content="预约成功"
      confirm-btn="确定"
      @confirm="yycgConfirm"
      :close-on-overlay-click="false"
    >
    </t-dialog>
</template>

<script lang="ts" setup>
import { reactive, ref, onMounted } from 'vue';
import { useRouter,useRoute } from 'vue-router';
import { sm4Util  } from '../../../utils/sm4.js';
import { getReqInfo,getToken } from '../../../utils/common.js';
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
const countdown = ref(60);
const sfzhvisible = ref(false);
const yysjvisible = ref(false);
const ywlxvisible = ref(false);
const isCountingDown = ref(false);
const yycgvisibel = ref(false);
const sfzh = ref(null);
const sfzhValue = ref(null);
const yylx = ref(null);
const yylxValue = ref(null);
const yddh = ref(null);
const yysj = ref(null);
const yzm = ref(null);
const fwtmc = ref(null);
const fwtdz = ref(null);
const sfzhArr = ref([]);
const yyinfoa : any = ref(null);
const taxML_YYXX : any = ref({});
const currentValue = ref(null);
const list : any = ref([]);
const sjArr : any = ref([]);
const radio1 = ref(null);
const groupedArr : any = ref([]);
const showjkmsg = ref(false);
const jktext = ref("");
const yzcsvisibel = ref(false);
const yzcstext = ref("");
const djxh = ref(null);
const nsrsbh = ref(null);
const count = [
    {title:"选择办税大厅",value:"1"},
    {title:"选择业务类型",value:"2"},
    {title:"选择预约时间",value:"3"},
    {title:"预约提交",value:"4"},
];

const choose = () => {
  if(!radio1.value){
    Toast("请选择预约时间！");
    return;
  }
  yysj.value = currentValue.value + " " + radio1.value;
  yysjvisible.value = false;
}

const sfzhConfirm = (val: string[], context: number[]) => {
  sfzh.value = context.label[0];
  sfzhValue.value = val[0];
  sfzhvisible.value = false;
}

const ywlxConfirm = (val: string[], context: number[]) => {
  yylx.value = context.label[0];
  yylxValue.value = val[0];
  ywlxvisible.value = false;
}

const yycgConfirm = () =>{
  router.back();
}

const onChange = (value: string) => {
  currentValue.value = value;
  const matchedArrays = getSameYyrqArrays(value, groupedArr.value);
  console.log(JSON.stringify(matchedArrays))
  sjArr.value = matchedArrays[0];
  radio1.value = null;
};

const onChange1 = (value: any, context: { e: Event }) => {
  console.log(value)
  radio1.value = value;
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

const getYjyy = () => {
  var taxML = {"actionName":"Yhs","methodName":"sjfw_wsyy_yjyy","jgdm": "14201030000","djxh":djxh.value,"nsrsbh": nsrsbh.value}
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
          if(resData.count>0){
            var data = resData.data;
            if(data && data.dtyyxx && data.dtyyxx.DTBM){	
					taxML_YYXX.value = data;
					//console.log("cq>>>"+JSON.stringify(taxML_YYXX))
					var dtyyxx = taxML_YYXX.value.dtyyxx;
					var lsyyxx = taxML_YYXX.value.lsyyxx;
					if(lsyyxx == ""){
						lsyyxx = {
							"YYDTBM": "",
							"YWLXBM": "",
							"YWLXMC": "",
							"ZJHM": "",
						}
					}
          if(propData.type == "rukou"){
              var yyinfo = {
					  	SWJGBM: dtyyxx.SWJGBM,//获取纳税人 zgjg_dm
					  	DTBM: dtyyxx.DTBM,
					  	DTMC: (dtyyxx.DTMC).replace("国家税务总局",""),
					  	DTDZ: dtyyxx.DTDZ,
					  	YWLXBM: lsyyxx.YWLXBM || '',
					  	YWLXMC: lsyyxx.YWLXMC || '',
					  	ZJHM: lsyyxx.ZJHM || '',
					  	ZJHM_JM: '',
					  	YYRQ_YYSJ:'',
					  	YYRQ:'',
					  	YYSJD:'',
					  	YZM:'',
					  	SJHM:''
					  };
            fwtmc.value = dtyyxx.DTMC.replace("国家税务总局","");
            fwtdz.value = dtyyxx.DTDZ;
            yylx.value = dtyyxx.YWLXMC;
            yylxValue.value = dtyyxx.YWLXBM;
					  yysj.value = dtyyxx.YYRQ_YYSJ;
            sfzh.value = dtyyxx.ZJHM_JM;
            yddh.value = dtyyxx.SJHM;
          }else{
            var yyinfo = {
						SWJGBM: propData.C_YYJG_BM || dtyyxx.SWJGBM,//获取纳税人 zgjg_dm
						DTBM: propData.C_YYDT_BM || dtyyxx.DTBM,
						DTMC: (propData.C_YYDT_MC || dtyyxx.DTMC).replace("国家税务总局",""),
						DTDZ: propData.C_DIZ || dtyyxx.DTDZ,
						YWLXBM: propData.C_YWLX_BM || lsyyxx.YWLXBM || '',
						YWLXMC: propData.C_YWLX_MC || lsyyxx.YWLXMC || '',
						ZJHM: propData.C_ZJHM || lsyyxx.ZJHM || '',
						ZJHM_JM: '',
						YYRQ_YYSJ:'',
						YYRQ:'',
						YYSJD:'',
						YZM:'',
						SJHM:''
					};
          fwtmc.value = propData.C_YYDT_MC.replace("国家税务总局","");
          fwtdz.value = propData.C_DIZ;
          yylx.value = dtyyxx.YWLXMC;
          yylxValue.value = propData.C_YWLX_BM;
					yysj.value = dtyyxx.YYRQ_YYSJ;
          sfzh.value = propData.C_ZJHM || lsyyxx.ZJHM || '';
          yddh.value = dtyyxx.SJHM;
          }							
					yyinfoa.value = yyinfo;

					setYwlx();
					setZjhm();
				}else{
					Toast("暂无可预约时间！");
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

//设置业务类型		
	function setYwlx(){
		var ywlxXlk = taxML_YYXX.value.ywlxlist;				
		if(ywlxXlk && ywlxXlk.length > 0){
			for(var indx in ywlxXlk){
				var record = ywlxXlk[indx]; 
				record.value = ywlxXlk[indx].YWLXBM;
				record.label = ywlxXlk[indx].YWLXMC;
				//console.log(vm.yyinfo.YWLXBM+"*****"+record.value)
				if(yyinfoa.value.YWLXBM == record.value){
					yyinfoa.value.YWLXMC = record.text;
					getYysj();
				}				
			}	
			// ywlxXlk.unshift({value: '0',text: "请选择业务类型"})		
			// vm.ywlxPicker.setData(ywlxXlk);
			//获取预约时间
		}else{
			// dialog.toast("暂无可预约业务！");
		}
	}

  //获取办税预约时间		
	function getYysj(){
		var taxML = {"actionName":"wsyy","methodName":"mobile_YYSJ","dtbm": yyinfoa.value.DTBM,"ywbm": yyinfoa.value.YWLXBM};
    var data = getReqInfo("com.nsfw.itbys",{taxML : taxML}); 
    const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        } 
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
              // router.back();
              // dialog.toast("暂无可预约时间！");
              yylx.value = null;
              yylxValue.value = null;
						  // yyinfoa.value.YWLXMC = '请选择业务类型';
						  // yyinfoa.value.YWLXBM = '0';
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

  //设置实名认证信息		
	function setZjhm(){
		var zjhmXlk = taxML_YYXX.value.smrzrlist;
		if(zjhmXlk && zjhmXlk.length > 0){
			for(var indx in zjhmXlk){
				var record = zjhmXlk[indx]; 
				record.value = zjhmXlk[indx].YHSFZJHM;
				record.label = zjhmXlk[indx].YHXM + "【"+blockZjhm(zjhmXlk[indx].YHSFZJHM)+"】";
				record.sjhm = zjhmXlk[indx].YHSJHM;
				if(yyinfoa.value.ZJHM == record.value){
					yyinfoa.value.ZJHM_JM = record.text;
					yyinfoa.value.SJHM = record.sjhm;
				}
			}
			// zjhmXlk.unshift({value: '0',text: "请选择您的身份证号"})			
			// vm.zjhmPicker.setData(zjhmXlk);
		}else{
			// dialog.toast("无实名认证，请到大厅做实名认证采集。");
		}
	}

  const toYY = () => {
    checkParam();
  }

  const checkParam = () => {
    if(!yysj){
			Toast("请选择预约日期");
			return;
		}
		if(!sfzhValue){
			Toast("请选择证件号码");
			return;
		}
		if(!yzm){
			Toast("请填写验证吗");
			return;
		}	
    checkyzm();
  }

  const checkyzm = () => {
    var taxML = {"actionName":"wsyy","methodName":"checkYZM","yzm":yzm.value}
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
				    	//console.log("+++++++++++ taxML +++++++++++++ "+JSON.stringify(res.body.taxML));
				    	var body = {"taxML":{"flag":"Y","info":""}}
				    	var data : any = body.taxML;
				    	if(data.flag=="Y"){
				    		//dialog.toast("验证通过，可以提交预约信息！");	
				    		save_yy();						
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
          }else{
            jktext.value = "数据异常！";
            showjkmsg.value = true;
          }
        })
  }

  const save_yy = () => {
    var taxML = {"actionName": "wsyy","methodName": "saveYyInfo",
						"swjgj_dm": yyinfoa.value.SWJGBM,
						"swjg_dm": yyinfoa.value.DTBM,
						"dtmc": fwtmc.value,
						"ywcklx_dm": yylxValue.value,
						"ywmc": yylx.value,
						"yyrq": currentValue.value,
						"yysj": radio1.value,
						"zjhm": sfzhValue.value,
						"nsrsbh": nsrsbh.value,
						"sjh": yddh.value,
						"areaid": "",
						"areamc": "",
						"yzm": yzm.value,
						"tz_h": "",
						"jy_h": ""
					}
    var data = getReqInfo("com.nsfw.itbys",{taxML : taxML}); 
    console.log(JSON.stringify(data))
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
				    	if(data.flag=="Y"){
				    					//预约成功，返回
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
          }else{
           jktext.value = "数据异常！";
            showjkmsg.value = true;
          }
        })
  }

  const blockZjhm = (sfzjhm) => {
	    if (sfzjhm != undefined && sfzjhm.length >= 18) {
	        return sfzjhm.slice(0, sfzjhm.length - (8 + 4)) + "********" + sfzjhm.slice(sfzjhm.length - 4);
	    }
	    return sfzjhm;
	}

onMounted(async ()=>{
  try {
      let token = await getToken();
      if(token.ok == "N"){
        if(token.code == "999"){
          yzcstext.value = token.msg;
          yzcsvisibel.value = true;
        }else{
          jktext.value = token.msg;
          showjkmsg.value = true;
        }
      }else{
        let exinfo = JSON.parse(token.extInfo)
        nsrsbh.value = exinfo.nsrsbh;
        djxh.value = exinfo.djxh;
      }
    } catch (error) {
      console.error('获取 token 出错：', error);
    }
    getYjyy();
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
</style>
