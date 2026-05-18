<script setup lang="ts">
import { onMounted, ref, reactive } from 'vue'
import { sm4Util  } from '../../utils/sm4.js';
import { getReqInfo,getToken } from '../../utils/common.js'
import { default as SMGNativeJS } from '../../utils/gt4native.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequest from '../../utils/http';
import { useRouter,useRoute } from 'vue-router';

//城乡居民养老登记信息查询
  const getCxjmylSbdjxx = () => {
  var data = getReqInfo("HB.CX.GRSBZS.DZSWJ1CZ.CXYL1DJCB",{"xh":xh.value})
  console.log(data)
  const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));

  const dataval = {
    json:decryptedData,
    a:"138589469db65ee29e1acb7a8c43087f"
  }
  httpRequest.post('',dataval).then((res)=>{
    var resData = JSON.parse(sm4Util.decryptData_ECB(res));
    console.log(resData.body)
    if(resData.head.rtn_msg.code == "000"){
      let arr = [];
      arr.push(resData.body)
      ybxxList.value = arr;
      cityOptions.value = resData.body.jflx.map((item)=>({
        label:item.text,
        value:item.value
      }));
      bjxx.value = resData.body.bjxx;
      jfdcOptions.value = resData.body.dcxx.map((item,index)=>({
        label:item.jfdcMc,
        value:item.jfdc,
        je:item.jfdcje
      }));
    }else if(resData.head.rtn_msg.code == "9999" || resData.head.rtn_msg.Code == "9999"){
            //如果超时,提示超时，弹框关闭页面回首页
            yzcstext.value = resData.head.rtn_msg.message || resData.head.rtn_msg.Message;
            yzcsvisibel.value = true;
        }else{
      if(resData.head.rtn_msg.reason){
          msgtext.value = resData.head.rtn_msg.reason;
          showmsg.value = true;
        }else{
          msgtext.value = resData.head.rtn_msg.message;
          showmsg.value = true;
        }
    }
    // jk(resData.body.bussinessid)
  })
  }

  //获取温馨提示
  const getWxts = () => {
    if(!jflxValue.value){
				Toast("请选择缴费类型")
				return
			}
			if(jflxValue.value != "01" && jflxValue.value != "03" && jflxValue.value != "04"){
				if(!bjnsValue.value){
					Toast("请选择补缴年数")
					return
				}
			}
			if(!jfdcValue.value && jflxValue.value != "04"){
				Toast("请选择缴费档次")
				return
			}
    let obj = {
      sbjbjgMc: ybxxList.value[0].jbjgmc
    }
    var data = getReqInfo("HB.CX.GRSBZS.DZSWJ1CZ.SBWXTS",obj);
    const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));

    const dataval = {
      json:decryptedData,
      a:"138589469db65ee29e1acb7a8c43087f"
    }
    httpRequest.post('',dataval).then((res)=>{
      var resData = JSON.parse(sm4Util.decryptData_ECB(res));
      if(resData.head.rtn_msg.code == "000"){
        wxts.value = resData.body.message;
        wxtsvisibel.value = true;
      }else if(resData.head.rtn_msg.code == "9999" || resData.head.rtn_msg.Code == "9999"){
            //如果超时,提示超时，弹框关闭页面回首页
            yzcstext.value = resData.head.rtn_msg.message || resData.head.rtn_msg.Message;
            yzcsvisibel.value = true;
        }else{
        jktext.value = resData.head.rtn_msg.message;
        showjkmsg.value = true;
      }
      // window.location.href = resData.body.payurl;
    })
  }

  const wxtsConfirm = () => {
    //缴费类型选择核定单则跳转新逻辑
    if(jflxValue.value == "04"){
      let obj = {
            bussinessid:ybxxList.value[0].bussinessid,
        };
        router.push({ name: 'hdd', params: { data: JSON.stringify(obj) }});
    }else{
      if(sessionStorage.getItem("zfurl")){
      setTimeout(()=>{
            sfzfvisibel.value = true;
        },500)
      let params = { url: sessionStorage.getItem("zfurl"), title:"城乡居民养老缴费" } 
      SMGNativeJS.commonuseTypes.openView(params,(type, result, error) => {})
    }else{
      let bussinessid = ybxxList.value[0].bussinessid;
    var obj = {
        "bussinessid":bussinessid,
				"jflx":jflxValue.value,
				"jfdc":jfdcValue.value,
      }
    if(jflxValue.value == "02"){
      obj['bjns'] = bjnsValue.value
    }else if(jflxValue.value == "03"){
      obj['bjns'] = ycxbjns.value
    }
    var data = getReqInfo("HB.QT.GRSBZS.DZSWJ1CZ.CXYL1TDBC",obj);
    console.log(data)
    const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));

    const dataval = {
      json:decryptedData,
      a:"138589469db65ee29e1acb7a8c43087f"
    }
    httpRequest.post('',dataval).then((res)=>{
      var resData = JSON.parse(sm4Util.decryptData_ECB(res));
      if(resData.head.rtn_msg.code == "000"){
          xskg.value = true;
          zsxmdm.value = resData.body.zsxmDm;
          sessionStorage.setItem("zfurl",resData.body.payurl)
        if(!resData.body.ecjfts){
          setTimeout(()=>{
              sfzfvisibel.value = true;
          },500)
          let params = { url: resData.body.payurl, title:"城乡居民养老缴费" } 
          SMGNativeJS.commonuseTypes.openView(params,(type, result, error) => {})
        }else{
          ecjftext.value = resData.body.ecjfts;
          ecjfvisibel.value = true;
        }
      }else if(resData.head.rtn_msg.code == "9999" || resData.head.rtn_msg.Code == "9999"){
            //如果超时,提示超时，弹框关闭页面回首页
            yzcstext.value = resData.head.rtn_msg.message || resData.head.rtn_msg.Message;
            yzcsvisibel.value = true;
        }else{
        if(resData.head.rtn_msg.reason){
          jktext.value = resData.head.rtn_msg.reason;
          showjkmsg.value = true;
        }else{
          jktext.value = resData.head.rtn_msg.message;
          showjkmsg.value = true;
        }
      }
      
    })
    }
    }
  }

   //判断缴款是否成功
  const getPayResult = () => {
    let obj = {
      "zsxmdm":zsxmdm.value,
			"bussinessid":ybxxList.value[0].bussinessid
    }
    var data = getReqInfo("HB.CX.GRSBZS.DZSWJ1CZ.JFZTCX",obj);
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
        dzsphm.value = resData.body.dzsphm;
				if(resData.body.jkzt == '1'){
          let arr = {
            type:"yl",
            dzsphm:dzsphm.value,
            zsxmdm:zsxmdm.value,
            jfzje:jfzje.value
          }
          router.push({name:"zfcg",params:{data:JSON.stringify(arr)}})
				}else{
          jktext.value = resData.head.rtn_msg.reason;
          showjkmsg.value = true;
				}
      }else{
        if(resData.head.rtn_msg.reason){
          jktext.value = resData.head.rtn_msg.reason;
          showjkmsg.value = true;
        }else if(resData.head.rtn_msg.code == "9999" || resData.head.rtn_msg.Code == "9999"){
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


  //缴款
  const jk = () => {
    getWxts()
  }
  
  const yzcsConfirm = () => {
    let params = "gt4://taxapp/home/open"
    SMGNativeJS.commonuseTypes.nativeRouter(params,(type:any, result:any, error:any) => {})
  }

  const router = useRouter();
  const route = useRoute();
  const propData = JSON.parse(route.params.data);
  const ybxxList : any = ref(null);

  const jflx : any = ref('请选择缴费类型');
  const jflxValue : any = ref(null);
  const nsxq : any = ref(null);
  const bjxx : any = ref([]);
  const bjns : any = ref('请选择补缴年数');
  const bjnsValue : any = ref(null);
  const jfdc : any = ref('请选择缴费档次');
  const jfdcValue : any = ref(null);
  const jfje : any = ref(null);
  const jfzje : any = ref(0);
  const ycxbjns : any = ref(null);
  const xh : any = ref(null);
  const xm : any = ref(null);
  const zjhm : any = ref(null);
  const loading = ref(false);
  const showmsg = ref(false);
  const msgtext = ref("");
  const showjkmsg = ref(false);
  const wxtsvisibel = ref(false);
  const jktext = ref("");
  const wxts = ref("");
  const yzcsvisibel = ref(false);
  const yzcstext = ref("");
  const zsxmdm = ref(null);
  const dzsphm = ref(null);
  const sfzfvisibel = ref(false);
  const xskg = ref(false);//点击支付后选择缴费年度和年数的开关，点了缴费就不能再选择
  const ecjfvisibel = ref(false);
  const ecjftext = ref("");


  const cityState = reactive({
    show: false,
    city: [],
  });

  const bjnsState = reactive({
    show: false,
    bjnsData: [],
  });

  const jfdcState = reactive({
    show: false,
    jfdcData: [],
  });

  const cityOptions = ref([]);
  const bjnsOptions = ref([]);
  const jfdcOptions = ref([]);

  const onConfirm = (val: string[], context: number[]) => {
    cityState.show = false;
    jflx.value = context.label[0];
    jflxValue.value = val[0];
    bjns.value = "请选择补缴年数";
    bjnsValue.value = null;
    jfdc.value = '请选择缴费档次';
    jfdcValue.value = null;
    bjnsValue.value = null;
    jfje.value = null;
    jfzje.value = 0;
    if(jflxValue.value == "02"){
      nsxq.value = bjxx.value.bjnd.toString();
      bjnsOptions.value = bjxx.value.bjnd.map((item,index)=>({
        label:index + 1,
        value:index + 1
      }));
    }else{
      nsxq.value = null;
    }
    if(jflxValue.value == "03"){
      ycxbjns.value = ybxxList.value[0].bjxx.ycxbjnd.length;
    }else{
      ycxbjns.value = null;
    }
  };

  const bjnsConfirm = (val: string[], context: number[]) => {
    bjnsState.show = false;
    bjns.value = context.label[0];
    bjnsValue.value = val[0];
    jfzje.value = jfje.value * bjnsValue.value;
    nsxq.value = bjxx.value.bjnd.slice(bjxx.value.bjnd.length-bjnsValue.value).toString();
  };

  const jfdcConfirm = (val: string[], context: number[]) => {
    jfdcState.show = false;
    jfdc.value = context.label[0];
    jfdcValue.value = val[0];
    jfje.value = jfdcOptions.value[context.index[0]].je;
    if(jflxValue.value == "01"){
      //缴当年
      jfzje.value = jfdcOptions.value[context.index[0]].je;
    }else if(jflxValue.value == "02"){
      jfzje.value = jfdcOptions.value[context.index[0]].je * bjnsValue.value;
    }else if(jflxValue.value == "03"){
      jfzje.value = jfdcOptions.value[context.index[0]].je * ycxbjns.value ;
    }
  };

  const chooseJfdc = () => {
      if(!jflxValue.value){
        Toast("请选择缴费类型！");
        return
      }
      jfdcState.show = true
  }

  const msgConfirm = () => {
    router.back();
  }

  const sfzfConfirm = () => {
    getPayResult()
  }

  const ecjfConfirm = () => {
    setTimeout(()=>{
              sfzfvisibel.value = true;
          },500)
          let params = { url: sessionStorage.getItem("zfurl"), title:"城乡居民养老缴费" } 
          SMGNativeJS.commonuseTypes.openView(params,(type, result, error) => {})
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
      }else{
         // 这里可以使用 dlinfo 的值
        if(propData.type == "dj"){
          xm.value = propData.item.bdjxm;
          zjhm.value = propData.item.bdjzjhm;
        }else{
          xm.value = token.nsrmc;
          zjhm.value = token.nsrsbh;
        }
      }
    } catch (error) {
      console.error('获取 token 出错：', error);
    }
    if(propData.type == "dj"){
      xh.value = propData.item.xh;
    }
    getCxjmylSbdjxx()
    sessionStorage.removeItem("zfurl")
  })
</script>

<template>
  <div>
    <t-list v-for="(element,idx) in ybxxList" :key="idx">
      <t-cell align="middle">
        <span class="cell">姓名：</span>
        <span class="cell">{{ xm }}</span>
      </t-cell>
      <t-cell align="middle">
        <span class="cell">证件号码：</span>
        <span class="cell">{{ zjhm }}</span>
      </t-cell>
       <t-cell align="middle">
          <span class="cellt">劳动机构：</span>
          <span class="cell">{{ element.jbjgmc }}</span>
        </t-cell>
        <t-cell align="middle">
          <span class="cellt">缴费名称：</span>
          <span class="cell">{{ element.zspmmc }}</span>
        </t-cell>
        <t-cell align="middle" arrow @click="cityState.show = true"  v-if="xskg == false">
          <span class="cellt">缴费类型：</span>
          <span class="cell">{{ jflx }}</span>
        </t-cell>
        <t-cell align="middle" v-if="xskg == true">
          <span class="cellt">缴费类型：</span>
          <span class="cell">{{ jflx }}</span>
        </t-cell>
        <t-cell align="middle" class="nsxq" v-if="jflxValue == '02'">
          <div class="cellt">年数详情：</div>
          <div class="cell">{{ nsxq }}</div>
        </t-cell>
         <t-cell align="middle" arrow @click="bjnsState.show = true" v-if="jflxValue == '02' && xskg == false">
          <span class="cellt">补缴年数：</span>
          <span class="cell">{{ bjns }}</span>
        </t-cell>
         <t-cell align="middle" v-if="jflxValue == '02' && xskg == true">
          <span class="cellt">补缴年数：</span>
          <span class="cell">{{ bjns }}</span>
        </t-cell>
        <t-cell align="middle" v-if="jflxValue == '03'">
          <span class="cellt">补缴年数：</span>
          <span class="cell">{{ ycxbjns }}</span>
        </t-cell>
         <t-cell align="middle" arrow @click="chooseJfdc"  v-if="xskg == false && jflxValue != '04'">
          <span class="cellt">缴费档次：</span>
          <span class="cell">{{ jfdc }}</span>
        </t-cell>
        <t-cell align="middle"  v-if="xskg == true && jflxValue != '04'">
          <span class="cellt">缴费档次：</span>
          <span class="cell">{{ jfdc }}</span>
        </t-cell>
         <t-cell align="middle" v-if="jflxValue != '01' && jflxValue != '04'">
          <span class="cellt">缴费金额：</span>
          <span class="cell jfje">{{ jfzje }}</span>
        </t-cell>
    </t-list>
    <t-popup v-model="cityState.show" placement="bottom">
      <t-picker
        v-model="cityState.city"
        :columns="cityOptions"
        @confirm="onConfirm"
        @cancel="cityState.show = false"
      >
        <template #option="item">{{ item.label }}</template></t-picker
      >
    </t-popup>
    <t-popup v-model="bjnsState.show" placement="bottom">
      <t-picker
        v-model="bjnsState.bjnsData"
        :columns="bjnsOptions"
        @confirm="bjnsConfirm"
        @cancel="bjnsState.show = false"
      >
        <template #option="item">{{ item.label }}</template></t-picker
      >
    </t-popup>
    <t-popup v-model="jfdcState.show" placement="bottom">
      <t-picker
        v-model="jfdcState.jfdcData"
        :columns="jfdcOptions"
        @confirm="jfdcConfirm"
        @cancel="jfdcState.show = false"
      >
        <template #option="item">{{ item.label }}</template></t-picker
      >
    </t-popup>
    <t-dialog
      v-model:visible="showmsg"
      :content="msgtext"
      confirm-btn="确定"
      @confirm="msgConfirm"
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
      v-model:visible="wxtsvisibel"
      cancel-btn="退出缴费"
      confirm-btn="继续缴费"
      @confirm="wxtsConfirm"
      @cancel="wxtsvisibel = false"
    >
      <div v-html="wxts"></div>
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
      v-model:visible="sfzfvisibel"
      title="温馨提示"
      content="是否已完成支付?"
      confirm-btn="已完成支付"
      cancel-btn="继续支付"
      @confirm="sfzfConfirm"
      :close-on-overlay-click="false"
    >
    </t-dialog>
    <t-dialog
      v-model:visible="ecjfvisibel"
      :content="ecjftext"
      confirm-btn="确定"
      @confirm="ecjfConfirm"
      :close-on-overlay-click="false"
    >
    </t-dialog>
    <div class="tbtndiv" v-show="ybxxList">
      <t-button class="tbtn" shape="round" size="large" block @click="jk">缴款</t-button>
    </div>
  </div>
</template>

<style scoped>
  .cellt{
    width:40%
  }
  .nsxq{
    word-break: break-all;
  }
  .cell{
    text-align: right;
  }
  .jfje{
    color: #f0ad4e;
    font-weight: bold;
  }
</style>
