<template>
  <t-list>
      <div class="newDiv">
		<div class="newcenter" v-for="(item,idx) in propData.msg" :key="idx">
          <p class="newli"><span>缴款状态:</span><span>{{item.jkzt}}</span></p>
          <p class="newli"><span>纳税人名称:</span><span>{{item.NSRMC}}</span></p>
		  <p class="newli"><span>纳税人识别号:</span><span>{{item.ZJHM}}</span></p>
          <p class="newli"><span>执收单位名称:</span><span>{{item.SPD_SWJGMC}}</span></p>
          <p class="newli"><span>申报时间:</span><span>{{item.sbsj}}</span></p>
          <p class="newli"><span>申报金额:</span><span>{{item.SB_JE}}元</span></p>
          <p class="newli"><span>应征凭证序号:</span><span>{{item.yzpzlsh}}</span></p>
          <p class="newli"><span>税款所属期:</span><span>{{item.SKSSQQ}} 至 {{item.SKSSQZ}}</span></p>
          <div class="button-group">
            <t-button class="tbtn" theme="primary" type="submit" size="large" v-if="zszt == false" @click="jk(item)">缴款</t-button>
            <t-button class="tbtn" theme="primary" type="submit" size="large" v-if="zszt == false" @click="zf(item)">作废</t-button>
            <t-button class="tbtn" theme="primary" type="submit" size="large" v-if="zszt == true" @click="gosbxx">查询申报信息</t-button>
          </div>
	    </div>
	  </div>
    </t-list>
  <t-dialog
      v-model:visible="zuofvisible"
      title="提示"
      content="是否作废此条记录"
      cancel-btn="取消"
      confirm-btn="确认"
      @confirm="zuofConfirm"
      @cancel="zuofvisible = false"
      :close-on-overlay-click="false"
    >
    </t-dialog>
    <t-dialog
      v-model:visible="pubvisible"
      :content="msg"
      confirm-btn="确定"
      @confirm="sure"
      :close-on-overlay-click="false"
    >
    </t-dialog>
    <t-popup v-model="zfvisible" :placement="currentPlacement" destroy-on-close>
      <div class="header">
        请选择付款方式
      </div>
      <div class="body">
        <t-radio-group v-model="radio" class="theme-card">
            <div class="bodyli">
              <t-radio name="jffs" value="dsfunion" icon="dot">
                <img class="img" src="../../../assets/ysf.png" alt="">
                <span class="zffs">云闪付</span>
				    	  <span class="rkfs">快捷支付</span>
              </t-radio>
            </div>
            <div class="bodyli">
              <t-radio name="jffs" value="dsfali" icon="dot">
                <img class="img" src="../../../assets/ali.png" alt="">
                <span class="zffs">支付宝</span>
				    	  <span class="rkfs">直达国库</span>
              </t-radio>
            </div>
            <div class="bodyli">
              <t-radio name="jffs" value="dsfwx" icon="dot">
                <img class="img" src="../../../assets/wx.png" alt="">
                <span class="zffs">微信</span>
				    	  <span class="rkfs">直达国库</span>
              </t-radio>
            </div>
        </t-radio-group>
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
      <div class="button-group">
        <t-button class="tbtn" theme="primary" type="submit" size="large" @click="gotoJk">确认缴款</t-button>
      </div>
    </t-popup>
</template>
<script lang="ts" setup>
import { onMounted, ref, reactive } from 'vue'
import { sm4Util  } from '../../../utils/sm4.js';
import { getReqInfo } from '../../../utils/common.js'
import { default as SMGNativeJS } from '../../../utils/gt4native.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequest from '../../../utils/http';
import { useRouter,useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();
const propData = JSON.parse(route.params.data);
const ssqq : any = ref(new Date().getFullYear() + '-' + String(new Date().getMonth() + 1).padStart(2, '0') + '-' + String(new Date().getDate()).padStart(2, '0'));
const ssqz : any = ref(new Date().getFullYear() + '-' + String(new Date().getMonth() + 1).padStart(2, '0') + '-' + String(new Date().getDate()).padStart(2, '0'));
const qvisible : any = ref(false);
const zvisible : any = ref(false);
const zfvisible : any = ref(false);
const zuofvisible : any = ref(false);
const pubvisible : any = ref(false);
const cyvisible : any = ref(false);
const currentPlacement = ref('bottom');
const cxList : any = ref([]);
const radio : any = ref("dsfunion");
const grljclfjk : any = ref(null);
const msg : any = ref("");
const showjkmsg = ref(false);
const jktext = ref("");
const zszt = ref(false);
const yzcsvisibel = ref(false);
    const yzcstext = ref("");

const jk = () => {
  zfvisible.value = true;
} 

const sure = () => {
  router.back()
}

const yzcsConfirm = () => {
    let params = "gt4://taxapp/home/open"
    SMGNativeJS.commonuseTypes.nativeRouter(params,(type:any, result:any, error:any) => {})
  }

const gotoJk = () => {
  zfvisible.value = false;
 let obj = {
          "nsrsbh": propData.msg[0].ZJHM,
		  "yzpzxh": propData.msg[0].yzpzlsh,
		  "djxh": propData.msg[0].DJXH,
		  "SPD_SWJG": propData.msg[0].SPD_SWJG,
		  "zblsh": propData.msg[0].zblsh,
		  "kkfs":radio.value
		};
  var data = getReqInfo("com.neusoft.fs.fsunionPay",obj); 
  console.log(JSON.stringify(data))
  const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        }  
         httpRequest.post('',dataval).then((res)=>{
          console.log(res)
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(resData)
          if(resData.head.rtn_msg.Code == "000"){
            zszt.value = true;
            jktext.value = "如已经缴款，请两分钟后前往公路桥梁赔偿费查询页面查询缴款结果";
            showjkmsg.value = true;
            if(radio.value == "dsfali"){
              const params = {
                  PackageScheme: '',
                  APPURL: resData.body.taxinfo,
              };
              SMGNativeJS.commonuseTypes.openApp(params, (type, result, error) => {});
            }else if(radio.value == "dsfwx"){
              // let routPath = "gt4://taxapp/share/wxsdk/openMini"; //APP拉起微信小程序路由
              // let data = {
              //      userName: "gh_8495e258ddff",//固定值，政务缴费助手小程序id
              //      path: "pages/index/index?code=" + resData.body.taxML.taxinfo, //code值需进行uriencode处理
              //      miniProgramType: 0 //小程序类型 
              // }
              // SMGNativeJS.commonuseTypes.nativeRouter(routPath,data,(type,result,error)=>{})
              const params = {
                PackageScheme: '',
                APPURL: resData.body.taxinfo
                };
              SMGNativeJS.commonuseTypes.openApp(params, (type, result, error) => {});
            }else if(radio.value == "dsfunion"){
              const routePath = 'gt4://taxapp/pay/uppay';
            	const data = {
                 tn: resData.body.taxinfo
                };
                 SMGNativeJS.commonuseTypes.nativeRouter(routePath, data, (type, result, error) => {
                     // 返回状态 result:  success-成功 fail-失败 cancel-取消
                });
            }
          }else if(resData.head.rtn_msg.code == "999" || resData.head.rtn_msg.Code == "999"){
            //如果超时,提示超时，弹框关闭页面回首页
            yzcstext.value = resData.head.rtn_msg.message || resData.head.rtn_msg.Message;
            yzcsvisibel.value = true;
        }else{
            jktext.value = resData.head.rtn_msg.Message;
            showjkmsg.value = true;
          }
        })
}

const zf = () => {
  zuofvisible.value = true;
}

const gosbxx = () => {
  router.push({ name:"glqlcx" });
}

const zuofConfirm = () => {
  let obj = {
     "DLRDJXH":propData.msg[0].DJXH,
		"YZPZXH":propData.msg[0].yzpzlsh
  }
  var data = getReqInfo("com.neusoft.fs.fssbxxzf",obj); 
  const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        }  
         httpRequest.post('',dataval).then((res)=>{
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(resData)
          if(resData.head.rtn_msg.Code == "000"){
            msg.value = resData.body.message;
            pubvisible.value = true;
          }else if(resData.head.rtn_msg.code == "999" || resData.head.rtn_msg.Code == "999"){
            //如果超时,提示超时，弹框关闭页面回首页
            yzcstext.value = resData.head.rtn_msg.message || resData.head.rtn_msg.Message;
            yzcsvisibel.value = true;
        }else{
            jktext.value = resData.head.rtn_msg.Message;
            showjkmsg.value = true;
          }
        })
} 

const zonConfirm = (value: string) => {
  zvisible.value = false;
  ssqz.value = value;
}

const qonConfirm = (value: string) => {
  qvisible.value = false;
  ssqq.value = value;
}

 onMounted(()=>{
    console.log(propData)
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

  .t-button {
    height: 2.5rem;
    flex: 1;

    &:not(:last-child) {
      flex: 1;
      margin-right: 16px;
    }
  }
}
.newDiv{
  display: flex;
  flex-direction: column;
  align-items: center;
}
.newcenter{
  margin-top: 10px;
  width: 90%;
  	padding:10px;
    margin-bottom: 8px;
  	// border: 1px solid #999;
    box-shadow: 2px 2px 5px 3px #eee;
    background-color: #fff;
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
  .header{
    padding: 10px;
  }
  .bodyli{
    padding: 10px;
  }
  .zffs{
    padding: 0 10px;
  }
  .img{
    widows: 1.5rem;
    height: 1.5rem;
  }
</style>