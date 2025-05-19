<template>
  <t-form
    ref="form"
    reset-type="empty"
    show-error-message
    label-align="top"
    scroll-to-first-error="auto"
  >
  <div class="lxTitle">
    <b></b>个人基本信息
  </div>
    <t-form-item label="姓名" name="name">
      <t-input v-model="name" borderless readonly></t-input>
    </t-form-item>
    <t-form-item label="身份证号" name="zjhm">
      <t-input v-model="zjhm" borderless readonly></t-input>
    </t-form-item>
     <div class="lxTitle">
      <b></b>请录入公路桥梁赔偿费申报信息
    </div>
    <t-form-item label="金额(元)" name="jfje">
      <t-input v-model="jfje" borderless placeholder="请输入金额"></t-input>
    </t-form-item>
    <t-form-item label="决定书编号(选填)" name="jdsbh">
      <t-input v-model="jdsbh" borderless placeholder="请输入决定书编号"></t-input>
    </t-form-item>
    <t-form-item label="执收地" arrow name="zsdsz" @click="zsdszvisible = true">
      <t-input v-model="zsdsz" borderless placeholder="请选择执收地" readonly></t-input>
      <t-popup v-model="zsdszvisible" placement="bottom">
        <t-picker
          :columns="zsdszArr"
          @confirm="zsdszConfirm"
          @cancel="zsdszvisible = false"
        >
          <template #option="item">{{ item.label }}</template></t-picker
        >
      </t-popup>
    </t-form-item>
    <t-form-item label="执收单位" arrow name="zsdw" @click="choosezsdw">
      <t-input v-model="zsdw" borderless placeholder="请选择执收地" readonly></t-input>
      <t-popup v-model="zsdwvisible" placement="bottom">
        <t-picker
          :columns="zsdwArr"
          @confirm="zsdwConfirm"
          @cancel="zsdwvisible = false"
        >
          <template #option="item">{{ item.label }}</template></t-picker
        >
      </t-popup>
    </t-form-item>
    <t-form-item label="非税项目" name="fsxm">
      <t-input v-model="fsxm" borderless readonly></t-input>
    </t-form-item>
    <div class="row">
      <t-button class="tbtn" size="large" shape="round" block @click="sb">申报</t-button>
    </div>
  </t-form>
   <t-dialog
      v-model:visible="qrvisible"
      content="申报成功"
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

  const router = useRouter();
  const name : any = ref(null);
  const zjhm : any = ref(null);
  const fsxm : any = ref("公路桥梁赔偿费");
  const fsxmValue : any = ref('3044290001420001');
  const jfje : any = ref(null);
  const jdsbh : any = ref(null);
  const zsdszArr : any = ref([]);
  const zsdwArr : any = ref([]);
  const zsdsz : any = ref(null);
  const zsdszValue : any = ref(null);
  const zsdw : any = ref(null);
  const zsdwValue : any = ref(null);
  const msg : any = ref(null);
  const zsdszvisible : any = ref(false);
  const zsdwvisible : any = ref(false);
  const qrvisible : any = ref(false);
  const showjkmsg = ref(false);
  const jktext = ref("");
  const yzcsvisibel = ref(false);
    const yzcstext = ref("");

  const zsdszConfirm = (val: string[], context: number[]) => {
      zsdszvisible.value = false;
      zsdsz.value = context.label[0];
      zsdszValue.value = val[0];
      let arr = []
      for(var i =0;i<zsdszArr.value.length;i++){
        if(zsdszArr.value[i].value == zsdszValue.value ){
          arr = zsdszArr.value[i].children;
        }
      }
      zsdwArr.value = arr;
    }

  const zsdwConfirm = (val: string[], context: number[]) => {
      zsdwvisible.value = false;
      zsdw.value = context.label[0];
      zsdwValue.value = val[0];
    }

  const choosezsdw = () => {
    if(!zsdszValue.value ){
      Toast("请选择执收地");
      return;
    }
    zsdwvisible.value = true;
  }

  const initfszsdwData = () => {
    var data = getReqInfo("com.neusoft.login.dwcj",{"query_id" : "glql"}); 
    console.log(data)
      const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
    const dataval = {
      json:decryptedData,
      a:"138589469db65ee29e1acb7a8c43087f"
    }  
    console.log(JSON.stringify(data))
     httpRequest.post('',dataval).then((res)=>{
      var resData = JSON.parse(sm4Util.decryptData_ECB(res));
      console.log(resData)
      if(resData.head.rtn_msg.Code == "000"){
        zsdszArr.value = renameLabelToText(resData.body.dwcj);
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

  const yzcsConfirm = () => {
    let params = "gt4://taxapp/home/open"
    SMGNativeJS.commonuseTypes.nativeRouter(params,(type:any, result:any, error:any) => {})
  }

  const sb = () => {
    if(!jfje.value){
      jktext.value = "请录入金额";
      showjkmsg.value = true;
      return
    }else{
      var reg = /(^[1-9]([0-9]+)?(\.[0-9]{1,2})?$)|(^(0){1}$)|(^[0-9]\.[0-9]([0-9])?$)/;
			if (!reg.test(jfje.value)){
        jktext.value = "金额录入不规范，请录入正确的金额，小数点后最多2位";
        showjkmsg.value = true;
				return ;
			}
    }
    if(!zsdszValue.value){
      jktext.value = "请选择执收地";
      showjkmsg.value = true;
      return;
    }
    if(!zsdwValue.value){
      jktext.value = "请选择执单位";
      showjkmsg.value = true;
      return;
    }
    let obj = {
      "xm": name.value,
			"sfzhm": zjhm.value,
			"je": jfje.value,
			"dsbh": jdsbh.value,
			"countycode": zsdszValue.value,
			"swjgdm": zsdwValue.value
    }
    var data = getReqInfo("com.neusoft.fs.fssb",obj); 
      const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
    const dataval = {
      json:decryptedData,
      a:"138589469db65ee29e1acb7a8c43087f"
    }  
    console.log(JSON.stringify(data))
     httpRequest.post('',dataval).then((res)=>{
      var resData = JSON.parse(sm4Util.decryptData_ECB(res));
      console.log(resData)
      if(resData.head.rtn_msg.Code == "000"){
        qrvisible.value = true;
        msg.value = resData.body.sbxxs;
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

  const renameLabelToText = (obj : any) => {
    if (Array.isArray(obj)) {
      return obj.map(item => renameLabelToText(item));
    } else if (typeof obj === 'object' && obj!== null) {
      const newObj = {};
      for (const key in obj) {
        if (key === 'text') {
          newObj['label'] = obj[key];
        } else {
          newObj[key] = renameLabelToText(obj[key]);
        }
      }
      return newObj;
    } else {
      return obj;
    }
  }

  const onConfirm = (value: PickerValue[], context: any) => {
  zsdszvisible.value= false;
};

  const sure = () => {
    let obj = {
      msg:msg.value
    }
    router.push({ name:"glqlsbjk" , params: {data : JSON.stringify(obj)}})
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
        name.value = token.nsrmc;
        zjhm.value = token.nsrsbh;
      }
      // 这里可以使用 dlinfo 的值
    } catch (error) {
      console.error('获取 token 出错：', error);
    }
    initfszsdwData();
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