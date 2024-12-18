<template>
  <t-form
    ref="form"
    reset-type="empty"
    show-error-message
    label-align="top"
    scroll-to-first-error="auto"
  >
    <t-form-item arrow label="申报日期起" name="birth" content-align="left">
      <t-input
        v-model="ssqq"
        borderless
        align="left"
        @click="qvisible = true"
        readonly
      ></t-input>
      <t-popup v-model="qvisible" placement="bottom">
        <t-date-time-picker
          :value="ssqq"
          :mode="['date']"
          start="2019-1-1"
          format="YYYY-MM-DD"
          @confirm="qonConfirm"
          @cancel="qvisible = false"
        />
      </t-popup>
    </t-form-item>
    <t-form-item arrow label="申报日期止" name="birth" content-align="left">
      <t-input
        v-model="ssqz"
        borderless
        align="left"
        @click="zvisible = true"
        readonly
      ></t-input>
      <t-popup v-model="zvisible" placement="bottom">
        <t-date-time-picker
          :value="ssqz"
          :mode="['date']"
          start="2019-1-1"
          format="YYYY-MM-DD"
          @confirm="zonConfirm"
          @cancel="zvisible = false"
        />
      </t-popup>
    </t-form-item>
    <div class="button-group">
      <t-button shape="round" type="submit" size="large" @click="getXX(1)">查询</t-button>
      <t-button theme="default" shape="round" variant="base" type="reset" size="large" @click="restart">重置</t-button>
    </div>
  </t-form>
  <t-list @scroll="onScroll">
      <div class="newDiv">
				<div class="newcenter" v-for="(item,idx) in cxList" :key="idx">
          <p class="newli"><span>缴款状态:</span><span>{{item.jkztMc}}</span></p>
          <p class="newli"><span>纳税人名称:</span><span>{{item.nsrmc}}</span></p>
					<p class="newli"><span>纳税人识别号:</span><span>{{item.nsrsbh}}</span></p>
          <p class="newli"><span>执收单位名称:</span><span>{{item.zsdwmc}}</span></p>
          <p class="newli"><span>申报时间:</span><span>{{item.sbsj}}</span></p>
          <p class="newli"><span>申报金额:</span><span>{{item.sbje}}元</span></p>
          <p class="newli"><span>应征凭证序号:</span><span>{{item.yzpzxh}}</span></p>
          <p class="newli"><span>税款所属期:</span><span>{{item.skssq}}</span></p>
          <div class="button-group">
            <t-button class="tbtn" shape="round" type="submit" size="large" v-show="item.jkztMc=='未缴款'"  @click="jk(item)">缴款</t-button>
            <t-button class="tbtn" shape="round" type="submit" size="large" v-show="item.jkztMc=='未缴款'"  @click="zf(item)">作废</t-button>
            <t-button class="tbtn" shape="round" type="submit" size="large" v-show="item.jkztMc!='缴款成功'"  @click="cyzt(item)">查验状态</t-button>
          </div>
				</div>
        <div class="zwsj" v-if="zwsj">
          暂无更多数据
        </div>
			</div>
    </t-list>
    <t-popup v-model="zfvisible" :placement="currentPlacement" destroy-on-close>
      <div class="header">
        请选择付款方式
      </div>
      <div class="body">
        <t-radio-group v-model="radio" class="theme-card">
            <div class="bodyli">
              <t-radio name="jffs" value="dsfunion" icon="dot">
                <img class="img" src="../../assets/ysf.png" alt="">
                <span class="zffs">云闪付</span>
				    	  <span class="rkfs">快捷支付</span>
              </t-radio>
            </div>
            <div class="bodyli">
              <t-radio name="jffs" value="dsfali" icon="dot">
                <img class="img" src="../../assets/ali.png" alt="">
                <span class="zffs">支付宝</span>
				    	  <span class="rkfs">直达国库</span>
              </t-radio>
            </div>
            <div class="bodyli">
              <t-radio name="jffs" value="dsfwx" icon="dot">
                <img class="img" src="../../assets/wx.png" alt="">
                <span class="zffs">微信</span>
				    	  <span class="rkfs">直达国库</span>
              </t-radio>
            </div>
        </t-radio-group>
      </div>
      <div class="button-group">
        <t-button class="tbtn" shape="round" type="submit" size="large" @click="gotoJk">确认缴款</t-button>
      </div>
    </t-popup>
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
      v-model:visible="cyvisible"
      title="提示"
      content="是否查验此条记录"
      cancel-btn="取消"
      confirm-btn="确认"
      @confirm="cyConfirm"
      @cancel="cyvisible = false"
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
import { sm4Util  } from '../../utils/sm4.js';
import { getReqInfo,getToken } from '../../utils/common.js'
import { default as SMGNativeJS } from '../../utils/gt4native.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequest from '../../utils/http';
import { useRouter } from 'vue-router';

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
const pageSize : any = ref(1);
const sfjz : any = ref(true);//判断是否继续底部加载
const showjkmsg = ref(false);
const jktext = ref("");
const zwsj = ref(false);
const yzcsvisibel = ref(false);
const yzcstext = ref("");

const getXX = (numb) => {
  let obj = {
      currentpage:numb,
			currentpageSize:5,
			ly:"app",
			sbsjq:ssqq.value,
			sbsjz:ssqz.value
  }
  if(numb == 1){
        obj["currentpage"] = numb;
        sfjz.value = true;
      }else{
        obj["currentpage"] = pageSize.value;
      }
  var data = getReqInfo("HB.SB.MDZSWJ.DZSWJ1CZ.GRLJJKCX",obj); 
   const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        }  
         httpRequest.post('',dataval).then((res)=>{
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(resData)
          if(resData.head.rtn_msg.code == "000"){
            let res = JSON.parse(resData.body)
            if(res.listData.length == 0){
              if(numb){
                cxList.value = []
                Toast("暂无缴款记录");
              }else{
                cxList.value = cxList.value.concat(res.listData)
                zwsj.value = true;
              }
              sfjz.value = false;
            }else{
              if(numb == 1){
                cxList.value = res.listData;
                zwsj.value = false;
              }else{
                cxList.value = cxList.value.concat(res.listData)
              }
              pageSize.value++
            }
          }else if(resData.head.rtn_msg.code == "9999" || resData.head.rtn_msg.Code == "9999"){
            //如果超时,提示超时，弹框关闭页面回首页
            yzcstext.value = resData.head.rtn_msg.message || resData.head.rtn_msg.Message;
            yzcsvisibel.value = true;
        }else{
            sfjz.value = false;
            if(numb == 1){
              cxList.value = [];
              jktext.value = resData.head.rtn_msg.message;
              showjkmsg.value = true;
            }else{
              zwsj.value = true
            }
          }
        })
}

const jk = (item : any) => {
  grljclfjk.value = item;
  zfvisible.value = true;
} 

const gotoJk = () => {
  zfvisible.value = false;
  let obj = {
						"djxh":grljclfjk.value.djxh,
						"pzxh":grljclfjk.value.yzpzxh,
						"jkfs":radio.value
					};
  var data = getReqInfo("HB.JK.MDZSWJ.DZSWJ1CZ.PAYPARAMFORZJ",obj); 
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
          if(resData.head.rtn_msg.code == "000"){
            if(radio.value == "dsfali"){
              const params = {
                  PackageScheme: '',
                  APPURL: resData.body.taxML.taxinfo,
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
             // 通过微信支付 https://payapp.weixin.qq.com/newtax/paytax 接口获取openLink参数，通过openApp路由接口拉起微信APP进行支付。
              const params = {
                PackageScheme: '',
                APPURL: resData.body.taxML.taxinfo
                };
              SMGNativeJS.commonuseTypes.openApp(params, (type, result, error) => {});
            }else if(radio.value == "dsfunion"){
              const routePath = 'gt4://taxapp/pay/uppay';
            	const data = {
                 tn: resData.body.taxML.taxinfo
                };
                 SMGNativeJS.commonuseTypes.nativeRouter(routePath, data, (type, result, error) => {
                     // 返回状态 result:  success-成功 fail-失败 cancel-取消
                });
            }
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

const zf = (item : any) => {
  grljclfjk.value = item;
  zuofvisible.value = true;
}

const zuofConfirm = () => {
  let obj = {
    "djxh":grljclfjk.value.djxh,
		"yzpzxh":grljclfjk.value.yzpzxh,
		"tab":"T_SB_FSLJCLF"
  }
  var data = getReqInfo("HB.SB.BASE.DZSWJ1CZ.SBZF",obj); 
  const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        }  
         httpRequest.post('',dataval).then((res)=>{
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(resData)
          if(resData.head.rtn_msg.code == "000"){
            msg.value = resData.body.tsxx;
            pubvisible.value = true;
          }else if(resData.head.rtn_msg.code == "9999" || resData.head.rtn_msg.Code == "9999"){
            //如果超时,提示超时，弹框关闭页面回首页
            yzcstext.value = resData.head.rtn_msg.message || resData.head.rtn_msg.Message;
            yzcsvisibel.value = true;
        }else{
            jktext.value = resData.head.rtn_msg.reason;
            showjkmsg.value = true;
          }
        })
}

const yzcsConfirm = () => {
    let params = "gt4://taxapp/home/open"
    SMGNativeJS.commonuseTypes.nativeRouter(params,(type:any, result:any, error:any) => {})
  }

const cyzt = (item : any) => {
  grljclfjk.value = item;
  cyvisible.value = true;
} 

const cyConfirm = () => {
  let obj = {
		"djxh":grljclfjk.value.djxh,
		"yzpzxh":grljclfjk.value.yzpzxh,
		"sfcljkzsj":"Y",
		"tab":"T_SB_FSLJCLF"
	};
  var data = getReqInfo("HB.CX.BASE.DZSWJ1CZ.CXSBJKZT",obj); 
  const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
  const dataval = {
    json:decryptedData,
    a:"138589469db65ee29e1acb7a8c43087f"
  }  
   httpRequest.post('',dataval).then((res)=>{
    var resData = JSON.parse(sm4Util.decryptData_ECB(res));
    console.log(resData)
    if(resData.head.rtn_msg.code == "000"){
      msg.value = resData.body.tsxx;
      pubvisible.value = true;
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

const onScroll = (scrollBottom: number) => {
      if (scrollBottom < 20 && sfjz.value) {
        getXX(null);
      }
    };

const restart = () => {
  ssqq.value = new Date().getFullYear() + '-' + String(new Date().getMonth() + 1).padStart(2, '0') + '-' + String(new Date().getDate()).padStart(2, '0');
  ssqz.value = new Date().getFullYear() + '-' + String(new Date().getMonth() + 1).padStart(2, '0') + '-' + String(new Date().getDate()).padStart(2, '0');
}

const zonConfirm = (value: string) => {
  zvisible.value = false;
  ssqz.value = value;
}

const qonConfirm = (value: string) => {
  qvisible.value = false;
  ssqq.value = value;
}

const sure = () => {
  pageSize.value = 1;
  getXX(1)
}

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
      }
    } catch (error) {
      console.error('获取 token 出错：', error);
    }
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
  // border-bottom: 0.5px solid #e7e7e7;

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
    width:90%;
    background-color: #fff;
  	padding:10px;
    margin: 10px 0;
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
  .zwsj{
    text-align: center;
    padding: 10px;
  }
</style>