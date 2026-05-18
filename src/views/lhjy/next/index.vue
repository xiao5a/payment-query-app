<script setup lang="ts">
import { onMounted, ref, reactive, nextTick } from 'vue'
import { sm4Util  } from '../../../utils/sm4.js';
import { getReqInfo,getToken } from '../../../utils/common.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequest from '../../../utils/http';
import { default as SMGNativeJS } from '../../../utils/gt4native.js'
import { useRouter,useRoute } from 'vue-router';
import { IconFont } from 'tdesign-icons-vue-next';
  const getJfdc = () => {
    let obj = {
      "sbjbjgDm":propData.newCbxxArr[0].sbjbjgdm,
      "zsxmDm":propData.newCbxxArr[0].grjfxxes[0].zsxmdm,
			"zspmDm":propData.newCbxxArr[0].grjfxxes[0].zspmdm,
			"uuid":propData.newCbxxArr[0].uuid
    }
    if(propData.newCbxxArr[0].grjfxxes[0].cbrytslbdm != undefined && propData.newCbxxArr[0].grjfxxes[0].cbrytslbdm != ""){
			obj["rycbtslb"] = propData.newCbxxArr[0].grjfxxes[0].cbrytslbdm;
		}
    var data = getReqInfo("TEST.HB.QT.MDZSWJ.DZSWJ1CZ.CXDCXX",obj);

  const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));

  const dataval = {
    json:decryptedData,
    a:"138589469db65ee29e1acb7a8c43087f"
  }
  httpRequest.post('',dataval).then((res)=>{
    var resData = JSON.parse(sm4Util.decryptData_ECB(res));
    console.log(resData)
    if(resData.head.rtn_msg.code == "000"){
      jfdcOptionsa.value = resData.body.dcxxBodies;
      if(propData.newCbxxArr[0].grjfxxes[0].zsxmdm == "10201"){
					jfdcOptions.value = resData.body.dcxxBodies.map((item)=>({
						"label":item.dcmc + "/月",
						"value":item.jfjs
					}))
				}else{
					jfdcOptions.value = resData.body.dcxxBodies.map((item)=>({
						"label":item.dcmc + " " + item.je,
						"value":item.jfjs
					}))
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
    // jk(resData.body.bussinessid)
  })
  }

  //获取温馨提示
  const getWxts = () => {
    let obj = {
      sbjbjgMc: newHdxxList.value[0].jhSyJfmxLhjyBysssqs[0].jhSyJfmxLhjies[0].sbjbjgmc
    }
    var data = getReqInfo("TEST.HB.CX.GRSBZS.DZSWJ1CZ.SBWXTS",obj);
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
    if(sessionStorage.getItem("zfurl")){
      setTimeout(()=>{
            sfzfvisibel.value = true;
        },500)
      let params = { url: sessionStorage.getItem("zfurl"), title:"灵活就业缴费" } 
      SMGNativeJS.commonuseTypes.openView(params,(type, result, error) => {})
    }else{
      let bussinessid = newHdxxList.value[0].jhSyJfmxLhjyBysssqs[0].jhSyJfmxLhjies[0].bussinessid;
    var data = getReqInfo("TEST.HB.CX.GRSBZS.DZSWJ1CZ.LHJYJKQR2023",{"bussinessid":bussinessid});

    const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));

    const dataval = {
      json:decryptedData,
      a:"138589469db65ee29e1acb7a8c43087f"
    }
    httpRequest.post('',dataval).then((res)=>{
      newHdxxList.value = [];
      var resData = JSON.parse(sm4Util.decryptData_ECB(res));
      if(resData.head.rtn_msg.code == "000"){
        console.log(resData.body.payurl)
        newHdxxList.value = [];
        zsxmdm.value = resData.body.zsxmDm;
        setTimeout(()=>{
            sfzfvisibel.value = true;
        },500)
         let params = { url: resData.body.payurl, title:"灵活就业缴费" } 
        SMGNativeJS.commonuseTypes.openView(params,(type, result, error) => {})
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

    //判断缴款是否成功
  const getPayResult = () => {
    let obj = {
      "zsxmdm":zsxmdm.value,
			"bussinessid":busId.value
    }
    var data = getReqInfo("TEST.HB.CX.GRSBZS.DZSWJ1CZ.JFZTCX",obj);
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
        jfzje.value = resData.body.jfje;
				if(resData.body.jkzt == '1'){
          let arr = {
            type:"lh",
            dzsphm:dzsphm.value,
            zsxmdm:zsxmdm.value,
            jfzje:jfzje.value
          }
          router.push({name:"zfcg",params:{data:JSON.stringify(arr)}})
					// pageUtils.openNewWindow("/buss/a1zrr/llxy/zfcg.html",{"dzsphm":vm.dzsphm,"zsxmdm":vm.zsxmdm,"jfje":vm.jfzje})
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
    getWxts();
  }

  const getSsq = () => {
    let arr = propData.newCbxxArr[0].zcndyf;
		ssqOptions.value = arr.reduce((acc, item) => {
		           return acc.concat(item.yf.map(m => {
		            const label = `${item.nd}年${m}月`;
		            const value = `${item.nd}${m.toString().padStart(2, '0')}`;
		            return { label, value };
		           }));
		          }, []);
  }

  const hddsbxx = () => {
    sessionStorage.removeItem("zfurl")
    let obj = {
			"zsxmdm":propData.xzobj.xzlxValue,
			// "xm":propData.item.bdjxm,
			// "zjhm":propData.item.bdjzjhm,
			// "zjlx":propData.item.bdjzjlxDm,
			"rybh":propData.newCbxxArr[0].sbbm,
			"tcqdm":propData.newCbxxArr[0].tcqbm,
			"sbjbjgdm":propData.newCbxxArr[0].sbjbjgdm
		}
     if(propData.type == "dj"){
      obj["xm"] = propData.item.bdjxm;
      obj["zjhm"] = propData.item.bdjzjhm;
      obj["zjlx"] = propData.item.bdjzjlxDm;
    }else{
      obj["xm"] = dlInfo.value.nsrmc;
      obj["zjhm"] = dlInfo.value.nsrsbh;
      obj["zjlx"] = dlInfo.value.sfzjlx;
    }
    if(propData.type == "dj"){
      obj["xh"]=propData.item.xh
    }
    var data = getReqInfo("TEST.HB.QT.MDZSWJ.DZSWJ1CZ.LHJYCXHDTQINFO",obj);
    const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));

    const dataval = {
      json:decryptedData,
      a:"138589469db65ee29e1acb7a8c43087f"
    }
    httpRequest.post('',dataval).then((res)=>{
      var resData = JSON.parse(sm4Util.decryptData_ECB(res));
      console.log(resData)
      if(resData.head.rtn_msg.code == "000"){
        sbxxzsbz.value = "2";
        newHdxxList.value = resData.body.lhjyGzHdtqResponses;
        busId.value = resData.body.lhjyGzHdtqResponses[0].jhSyJfmxLhjyBysssqs[0].jhSyJfmxLhjies[0].bussinessid;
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
      // jk(resData.body.bussinessid)
    })
  }

  const newHdxx = () => {
    if(!ssqValue.value){
      Toast("请选择所属期起!");
      return;
    }
     if(!sszValue.value){
      Toast("请选择所属期止!");
      return;
    }
    if(ssqValue.value>sszValue.value){
			Toast("所属期止不能小于所属期起");
			return;
		}
    if(!jfdcValue.value){
      Toast("请选择缴费档次!");
      return;
    }
    sessionStorage.removeItem("zfurl")
    var jfdcmc = "";
		for(var i = 0;i<jfdcOptionsa.value.length;i++){
			if(jfdcValue.value == jfdcOptionsa.value[i].jfjs){
				jfdcmc =jfdcOptionsa.value[i].dcmc;
			}
		}
    let obj = {
      "page_req": {
				"current_page": 1,
				"page_size": 50
			},
      "tcqbm":propData.newCbxxArr[0].tcqbm,
			"sbbm":propData.newCbxxArr[0].sbbm,
			"sbjbjgdm":propData.newCbxxArr[0].sbjbjgdm,
			"zsxm":propData.newCbxxArr[0].grjfxxes[0].zsxmdm,
			"ispk":propData.newCbxxArr[0].ispk,
			"jfjs":jfdcValue.value,
			"jfsjq":ssqValue.value,
			"jfsjz":sszValue.value,
			"djxh":propData.newInfo.djxh,
			"uuid":propData.newCbxxArr[0].uuid,
			"jfdcmc":jfdcmc,
			"rycbtslb":propData.newCbxxArr[0].rycbtslb ? propData.newCbxxArr[0].rycbtslb : "",
    }
    if(propData.type == "dj"){
      obj["xh"] = propData.item.xh;
    }
    var data = getReqInfo("TEST.HB.CX.GRSBZS.DZSWJ1CZ.LHJYHDTQ2023",obj);
    const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));

    const dataval = {
      json:decryptedData,
      a:"138589469db65ee29e1acb7a8c43087f"
    }
    httpRequest.post('',dataval).then((res)=>{
      var resData = JSON.parse(sm4Util.decryptData_ECB(res));
      console.log(resData)
      if(resData.head.rtn_msg.code == "000"){
        sbxxzsbz.value = "1";
        newHdxxList.value = resData.body.page_info.items;
        if(newHdxxList.value[0].jhSyJfmxLhjyBysssqs[0].jhSyJfmxLhjies[0].sjly == "02" || newHdxxList.value[0].jhSyJfmxLhjyBysssqs[0].jhSyJfmxLhjies[0].sjly == "03"){
					if(propData.newCbxxArr[0].grjfxxes[0].zsxmdm == "10201"){
						Toast("当前险种存在人社核定单信息，请先完成核定单缴费")
					}else{
						Toast("当前险种存在医保核定单信息，请先完成核定单缴费")
					}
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
      // jk(resData.body.bussinessid)
    })
  }

  const showFkjemx = (index,idx) => {
    if(fkjemx.value == index && outside.value == idx){
			fkjemx.value = -1;
			outside.value = -1;
		}else{
			fkjemx.value = index;
			outside.value = idx;
		}
  }

  const sfzfConfirm = () => {
    getPayResult()
  }

  const router = useRouter();
  const route = useRoute();
  const propData = JSON.parse(route.params.data);
  const ssqq : any = ref("请选择所属期起");
  const ssqValue : any = ref(null);
  const ssqz : any = ref("请选择所属期止");
  const sszValue : any = ref(null);
  const jfdc : any = ref("请选择缴费档次");
  const jfdcValue : any = ref(null);
  const newHdxxList : any = ref([]);
  const fkjemx : any = ref("-1");
  const outside : any = ref("-1");
  const sbxxzsbz : any = ref("1");
  const loading = ref(false);
  const dlInfo : any = ref({});
  const xm : any = ref(null);
  const zjhm : any = ref(null);
  const showjkmsg = ref(false);
  const wxtsvisibel = ref(false);
  const jktext = ref("");
  const wxts = ref("");
  const zctxVisibel : any = ref(false);
  const zctxMessage : any = ref(null);
  const zctxradio : any = ref(true);
  const yzcsvisibel = ref(false);
  const yzcstext = ref("");
   const zsxmdm = ref(null);
  const dzsphm = ref(null);
  const sfzfvisibel = ref(false);
  const jfzje = ref(null);
  const jfdcOptionsa : any = ref([])
  const busId : any = ref("");

  const ssqzState = reactive({
    show: false,
    ssqzData: [],
  });
  const ssqqState = reactive({
    show: false,
    ssqqData: [],
  });
  const jfdcState = reactive({
    show: false,
    jfdcData: [],
  });


  const ssqOptions = ref([]);
  const jfdcOptions = ref([]);

  const ssqqConfirm = (val: string[], context: number[]) => {
    ssqqState.show = false;
    ssqq.value = context.label[0];
    ssqValue.value = val[0];
  };

  const ssqzConfirm = (val: string[], context: number[]) => {
    ssqzState.show = false;
    ssqz.value = context.label[0];
    sszValue.value = val[0];
  };

  const jfdcConfirm = (val: string[], context: number[]) => {
    jfdcState.show = false;
    jfdc.value = context.label[0];
    jfdcValue.value = val[0];
  };

  const yzcsConfirm = () => {
    let params = "gt4://taxapp/home/open"
    SMGNativeJS.commonuseTypes.nativeRouter(params,(type:any, result:any, error:any) => {})
  }

  const groupChangeFn = (value: any, context: { e: Event }) => {
    zctxradio.value = false;
  };

  const gb = () => {
    zctxradio.value = true;
    zctxVisibel.value = false;
  }

  onMounted(async ()=>{
    try {
      dlInfo.value = await getToken();
      if(dlInfo.value.ok == "N"){
        if(dlInfo.value.code == "9999"){
          yzcstext.value = dlInfo.value.msg;
          yzcsvisibel.value = true;
        }else{
          jktext.value = dlInfo.value.msg;
          showjkmsg.value = true;
        }
      }else{
        if(propData.type == "dj"){
          xm.value = propData.item.bdjxm;
          zjhm.value = propData.item.bdjzjhm;
        }else{
          xm.value = dlInfo.value.nsrmc;
          zjhm.value = dlInfo.value.nsrsbh;
        }
      }
    } catch (error) {
      console.error('获取 token 出错：', error);
    }
    if(propData.jfndVal == "lhjy998" || propData.jfndVal == "lhjy999" || propData.jfndVal == "lhjy997"){
			getJfdc()
			getSsq()
		}else{
      hddsbxx()
    }
    sessionStorage.removeItem("zfurl")
    if(propData.newCbxxArr[0].zctxMessage){
      zctxMessage.value = propData.newCbxxArr[0].zctxMessage;
			zctxVisibel.value = true;
		}
  })
</script>

<template>
  <div>
    <div class="list">
      <t-list>
      <div class="lxTitle">
        <b></b>灵活就业人员社保自主择档申报信息
      </div>
      <t-cell align="middle">
        <span class="cell">缴费险种：</span>
        <span class="cell">{{ propData.xzobj.xzlx }}</span>
      </t-cell>
      <div class="lxTitle">
        <b></b>基本信息
      </div>
      <t-cell align="middle">
        <span class="cell">姓名：</span>
        <span class="cell">{{ xm }}</span>
      </t-cell>
      <t-cell align="middle">
        <span class="cell">证件号码：</span>
        <span class="cell">{{ zjhm }}</span>
      </t-cell>
      <t-cell align="middle" arrow @click="ssqqState.show = true" v-show="propData.jfndVal == 'lhjy998' || propData.jfndVal == 'lhjy999' || propData.jfndVal == 'lhjy997'">
        <span class="cell">所属期起：</span>
        <span class="cell">{{ ssqq }}</span>
      </t-cell>
      <t-cell align="middle" arrow @click="ssqzState.show = true" v-show="propData.jfndVal == 'lhjy998' || propData.jfndVal == 'lhjy999' || propData.jfndVal == 'lhjy997'">
        <span class="cell">所属期止：</span>
        <span class="cell">{{ ssqz }}</span>
      </t-cell>
       <t-cell align="middle" arrow @click="jfdcState.show = true" v-show="propData.jfndVal == 'lhjy998' || propData.jfndVal == 'lhjy999' || propData.jfndVal == 'lhjy997'">
        <span class="cell">缴费档次：</span>
        <span class="cell">{{ jfdc }}</span>
      </t-cell>
    </t-list>
    <div class="tbtndiv" v-show="propData.jfndVal == 'lhjy998' || propData.jfndVal == 'lhjy999' || propData.jfndVal == 'lhjy997'">
      <t-button size="large" class="tbtn" shape="round" block @click="newHdxx">申报信息</t-button>
    </div>
    <t-list v-show="newHdxxList.length > 0">
        <div class="lxTitle">
          <b></b>申报信息
        </div>
        <div v-show="sbxxzsbz == '1'">
          <div class="outnew" v-for="(element,index) in newHdxxList" :key="index">
              <div class="newDiv">
								<div class="timeTitle">{{element.ssqqtossqz}}</div>
								<div class="newcenter" v-for="(item,idx) in element.jhSyJfmxLhjyBysssqs" :key="idx">
									<p class=""><span>缴费险种:</span><span>{{item.zspmmc}}</span></p>
									<p class="fkjemxp" @click="showFkjemx(idx,index)"><span>费款金额:</span><span>{{item.je}}元</span><icon-font name="caret-up-small" size="large" v-if="fkjemx == idx" class="fkjemxSpan"/><icon-font name="caret-down-small"  size="large" v-else class="fkjemxSpan"/></p>
									<p v-if="(item.jhSyJfmxLhjies[0].sjly == '02' || item.jhSyJfmxLhjies[0].sjlymc == '03') && propData.xzobj.xzlxValue == '10201'"><span>信息来源:</span><span>人社核定单</span></p>
									<p v-if="(item.jhSyJfmxLhjies[0].sjly == '02' || item.jhSyJfmxLhjies[0].sjlymc == '03') && propData.xzobj.xzlxValue == '10203'"><span>信息来源:</span><span>医保核定单</span></p>
									<div v-if="fkjemx == idx && outside == index">
										<div class="timeTitle">费款金额明细</div>
										<div class="fkjemx newcenter" v-for="(ele,ind) in item.jhSyJfmxLhjies" :key="ind">
											<p><span>{{ele.fkssqq}}</span><span>{{ele.jfje}}元/月</span></p>
										</div>
									</div>
								</div>
							</div>
          </div>
        </div>
        <div v-show="sbxxzsbz == '2'">
          <div class="outnew" v-for="(element,index) in newHdxxList" :key="index">
              <div class="newDiv">
								<div class="timeTitle">{{element.ssqqtossqz}}</div>
								<div class="newcenter" v-for="(item,idx) in element.jhSyJfmxLhjyBysssqs" :key="idx">
									<p class=""><span>缴费险种:</span><span>{{item.zspmmc}}</span></p>
									<p class="fkjemxp" @click="showFkjemx(idx,index)"><span>费款金额:</span><span>{{item.je}}元</span><icon-font name="caret-up-small" size="large" v-if="fkjemx == idx" class="fkjemxSpan"/><icon-font name="caret-down-small"  size="large" v-else class="fkjemxSpan"/></p>
									<p v-if="(item.jhSyJfmxLhjies[0].sjly == '02' || item.jhSyJfmxLhjies[0].sjlymc == '03') && propData.xzobj.xzlxValue == '10201'"><span>信息来源:</span><span>人社核定单</span></p>
									<p v-if="(item.jhSyJfmxLhjies[0].sjly == '02' || item.jhSyJfmxLhjies[0].sjlymc == '03') && propData.xzobj.xzlxValue == '10203'"><span>信息来源:</span><span>医保核定单</span></p>
									<p><span>经办机构:</span><span>{{element.jhSyJfmxLhjyBysssqs[0].sbjbjgmc}}</span></p>
								</div>
							</div>
          </div>
        </div>
      </t-list>
      <div class="tbtndiv" v-show="newHdxxList.length > 0">
        <t-button size="large" class="tbtn" shape="round" block @click="jk">缴款</t-button>
      </div>
    </div>
    <t-popup v-model="ssqqState.show" placement="bottom">
      <t-picker
        v-model="ssqqState.ssqqData"
        :columns="ssqOptions"
        @confirm="ssqqConfirm"
        @cancel="ssqqState.show = false"
      >
        <template #option="item">{{ item.label }}</template></t-picker
      >
    </t-popup>
    <t-popup v-model="ssqzState.show" placement="bottom">
      <t-picker
        v-model="ssqzState.ssqzData"
        :columns="ssqOptions"
        @confirm="ssqzConfirm"
        @cancel="ssqzState.show = false"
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
    <!-- <t-button size="large" theme="primary" block @click="newHdxx">申报信息</t-button> -->
    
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
      v-model:visible="zctxVisibel"
      title="温馨提示"
      :close-on-overlay-click="false"
    >
      <div>
        {{zctxMessage}}
      </div>
      <div>
        <t-radio-group :default-value="zctxradio" class="radio-group-demo" @change="groupChangeFn">
          <t-radio name="radio" value="1" label="阅读完毕，我已知晓" />
        </t-radio-group>
      </div>
      <div>
        <t-button size="large" theme="primary" block @click="gb" :disabled="zctxradio" >确定</t-button>
      </div>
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
  </div>
</template>

<style scoped>
  .list{
    background-color: #fff;
  }
  .newinfoItemDe{
  	width: 100%;
  	padding: 15px 10px;
  }
  .timeTitle{
  	text-align: center;
  	padding: 10px 20px;
  	border-bottom: 1px solid #eee;
  	margin-bottom: 10px;
  }
  .outnew{
    display: flex;
    justify-content: center;
  }
  .newDiv{
    width: 80%;
    background-color: #fff;
  	padding:3%;
    margin-bottom: 8px;
    box-shadow: 2px 2px 5px 3px #eee;
  	border-top-right-radius:8px ;
  	border-top-left-radius:8px ;
  	border-bottom-right-radius:8px ;
  	border-bottom-left-radius:8px ;
  }
  .newDiv p{
	display: flex;
	margin: 0;
  }
  .newDiv span {
  	color: #000;
  	font-size: 14px;
  	line-height: 25px;
  }
  .newDiv span:first-child {
  	width: 35%;
  	margin-right: 2%;
  }
  .fkjemx p{
  	display: flex;
  	justify-content: space-between;
  	margin: 0;
  }
  .fkjemxSpan{
  	position: absolute;
  	right: 5%;
  	top:20%;
  	font-weight: bold;
  	color: #007aff!important;
  }
  .fkjemxp{
  	position: relative;
  }
  .tbtn{
    width: 50%;
  }
</style>
