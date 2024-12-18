<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { sm4Util  } from '../../utils/sm4.js';
import { getReqInfo, getToken } from '../../utils/common.js'
import { default as SMGNativeJS } from '../../utils/gt4native.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequest from '../../utils/http';
import { useRouter,useRoute } from 'vue-router';
  const getCxjmHd = () => {
    var data = getReqInfo("HB.CX.GRSBZS.DZSWJ1CZ.CXYL2DJCB",{"xh":xh.value});
    const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));
    const dataval = {
      json:decryptedData,
      a:"138589469db65ee29e1acb7a8c43087f"
    }
    httpRequest.post('',dataval).then((res)=>{
      var resData = JSON.parse(sm4Util.decryptData_ECB(res));
      console.log(resData)
      if(resData.head.rtn_msg.code == "000"){
        let arr = [];
        arr.push(resData.body)
        ybxxList.value = arr;
        resData.body.hdxx.forEach((items)=>{
					jfzje.value += items.jfje 
				})
      }else{
        if(resData.head.rtn_msg.reason){
          msgtext.value = resData.head.rtn_msg.reason;
          showmsg.value = true;
        }else if(resData.head.rtn_msg.code == "9999" || resData.head.rtn_msg.Code == "9999"){
            //如果超时,提示超时，弹框关闭页面回首页
            yzcstext.value = resData.head.rtn_msg.message || resData.head.rtn_msg.Message;
            yzcsvisibel.value = true;
        }else{
          msgtext.value = resData.head.rtn_msg.message;
          showmsg.value = true;
        }
      }
    })
  }
  //获取温馨提示
  const getWxts = () => {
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
    if(sessionStorage.getItem("zfurl")){
      setTimeout(()=>{
            sfzfvisibel.value = true;
        },500)
      let params = { url: sessionStorage.getItem("zfurl"), title:"城乡居民医疗缴费" } 
      SMGNativeJS.commonuseTypes.openView(params,(type, result, error) => {})
    }else{
        let bussinessid = ybxxList.value[0].bussinessid;
    var data = getReqInfo("HB.QT.GRSBZS.DZSWJ1CZ.CXYL2TDBC",{"bussinessid":bussinessid});

    const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));

    const dataval = {
      json:decryptedData,
      a:"138589469db65ee29e1acb7a8c43087f"
    }
    httpRequest.post('',dataval).then((res)=>{
      var resData = JSON.parse(sm4Util.decryptData_ECB(res));
      console.log(resData)
      if(resData.head.rtn_msg.code == "000"){
        zsxmdm.value = resData.body.zsxmDm;
        sessionStorage.setItem("zfurl",resData.body.payurl)
        setTimeout(()=>{
            sfzfvisibel.value = true;
        },500)
         let params = { url: resData.body.payurl, title:"城乡居民医疗缴费" } 
        SMGNativeJS.commonuseTypes.openView(params,(type, result, error) => {})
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
  }

  //判断缴款是否成功
  const getPayResult = () => {
    let obj = {
      "zsxmdm":zsxmdm.value,
			"bussinessid":ybxxList.value[0].bussinessid
    }
    var data = getReqInfo("HB.CX.GRSBZS.DZSWJ1CZ.JFZTCX",obj);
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
            type:"yb",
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

  const onConfirm = () => {
    router.back();
  }

  const sfzfConfirm = () => {
    getPayResult()
  }

  const yzcsConfirm = () => {
    let params = "gt4://taxapp/home/open"
    SMGNativeJS.commonuseTypes.nativeRouter(params,(type:any, result:any, error:any) => {})
  }

  const route = useRoute();
  const router = useRouter();
  const propData = JSON.parse(route.params.data);
  const ybxxList : any = ref(null);
  const xh : any = ref(null);
  const loading = ref(false);
  const showmsg = ref(false);
  const msgtext = ref("");
  const showjkmsg = ref(false);
  const wxtsvisibel = ref(false);
  const yzcsvisibel = ref(false);
  const yzcstext = ref("");
  const jktext = ref("");
  const wxts = ref("");
  const zsxmdm = ref(null);
  const dzsphm = ref(null);
  const sfzfvisibel = ref(false);
  const jfzje = ref(null);

  onMounted(async ()=>{
    try {
      let token = await getToken();
      // 这里可以使用 dlinfo 的值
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
    if(propData.type == "dj"){
      xh.value = propData.item.xh;
    }
    getCxjmHd();
    sessionStorage.removeItem("zfurl")
  })
</script>

<template>
  <div>
    <t-list v-for="(item,index) in ybxxList" :key="index">
      <t-cell align="middle">
        <span class="cell">证件号码：</span>
        <span class="cell">{{ item.sbh }}</span>
      </t-cell>
      <t-cell align="middle">
        <span class="cell">经办机构：</span>
        <span class="cell">{{ item.jbjgmc }}</span>
      </t-cell>
      <t-list v-for="(element,idx) in item.hdxx" :key="idx">
        <t-cell align="middle">
          <span class="cell">缴费名称：</span>
          <span class="cell">{{ element.zspmmc }}</span>
        </t-cell>
        <t-cell align="middle">
          <span class="cell">所属期起：</span>
          <span class="cell">{{ element.ssqq }}</span>
        </t-cell>
        <t-cell align="middle">
          <span class="cell">所属期止：</span>
          <span class="cell">{{ element.ssqz }}</span>
        </t-cell>
        <t-cell align="middle">
          <span class="cell">缴费金额：</span>
          <span class="cell">{{ element.jfje }}</span>
        </t-cell>
      </t-list>
    </t-list>
    <div class="tbtndiv" v-if="ybxxList?.length > 0">
      <t-button class="tbtn" size="large" shape="round" block @click="jk">缴款</t-button>
    </div>
    <t-dialog
      v-model:visible="showmsg"
      :content="msgtext"
      confirm-btn="确定"
      @confirm="onConfirm"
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
  </div>
</template>

<style scoped>
  .row{
    margin-top: 20px;
  }
</style>
