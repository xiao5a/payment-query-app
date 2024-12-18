<template>
  <t-form
    ref="form"
    reset-type="empty"
    show-error-message
    label-align="top"
    scroll-to-first-error="auto"
  >
    <div class="lxTitle">
    <b></b>基本信息
  </div>
    <t-form-item label="用户名" name="name">
      <t-input v-model="name" borderless readonly></t-input>
    </t-form-item>
    <t-form-item label="身份证号" name="zjhm">
      <t-input v-model="zjhm" borderless readonly></t-input>
    </t-form-item>
    <t-form-item label="是否代其他人缴费" arrow name="sfdj" @click="sfdjvisible = true">
      <t-input v-model="sfdj" borderless readonly></t-input>
      <t-popup v-model="sfdjvisible" placement="bottom">
        <t-picker
          :columns="sfdjArr"
          @confirm="sfdjConfirm"
          @cancel="sfdjvisible = false"
        >
          <template #option="item">{{ item.label }}</template></t-picker
        >
      </t-popup>
    </t-form-item>
    <t-form-item label="被代缴人姓名" name="bdjname" v-if="sfdjValue == '1'">
      <t-input v-model="bdjname" borderless placeholder="请输入被代缴人姓名"></t-input>
    </t-form-item>
     <t-form-item label="被代缴人证件类型" name="bdjzjlx" v-if="sfdjValue == '1'">
      <t-input v-model="bdjzjlx" borderless readonly></t-input>
    </t-form-item>
     <t-form-item label="被代缴人证件号码" name="bdjzjhm" v-if="sfdjValue == '1'">
      <t-input v-model="bdjzjhm" borderless placeholder="请输入被代缴人姓名"></t-input>
    </t-form-item>
     <t-form-item label="被代缴人联系方式" name="bdjlxfs" v-if="sfdjValue == '1'">
      <t-input v-model="bdjlxfs" borderless placeholder="请输入被代缴人姓名"></t-input>
    </t-form-item>
     <div class="lxTitle">
      <b></b>请录入个人垃圾处理费申报信息
    </div>
    <t-form-item label="金额(元)" name="jfje">
      <t-input v-model="jfje" borderless placeholder="请输入金额"></t-input>
    </t-form-item>
    <t-form-item label="核定单编号(选填)" name="hddbh">
      <t-input v-model="hddbh" borderless placeholder="请输入核定单编号"></t-input>
    </t-form-item>
     <t-form-item label="备注栏" name="bz">
      <t-textarea
        v-model="bz"
        class="textarea"
        :maxlength="20"
        placeholder="备注文字不得超过20字"
      ></t-textarea>
    </t-form-item>
    <t-form-item arrow label="费款所属期起" name="fkssqq">
      <t-input v-model="fkssqq" borderless placeholder="请输入内容" readonly @click="sqvisible = true"></t-input>
      <t-popup v-model="sqvisible" placement="bottom">
        <t-date-time-picker
          :value="fkssqq"
          :mode="['date']"
          title="选择日期"
          start="2019-1-1"
          format="YYYY-MM-DD"
          @confirm="sqConfirm"
          @cancel="sqvisible = false"
        />
      </t-popup>
    </t-form-item>
    <t-form-item arrow label="费款所属期止" name="fkssqz">
      <t-input v-model="fkssqz" borderless placeholder="请输入内容" readonly @click="szvisible = true"></t-input>
      <t-popup v-model="szvisible" placement="bottom">
        <t-date-time-picker
          :value="fkssqz"
          :mode="['date']"
          title="选择日期"
          start="2019-1-1"
          format="YYYY-MM-DD"
          @confirm="szConfirm"
          @cancel="szvisible = false"
        />
      </t-popup>
    </t-form-item>
    <t-form-item label="执收地(市州)" arrow name="zsdsz" @click="zsdszvisible = true">
      <t-input v-model="zsdsz" borderless readonly></t-input>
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
    <t-form-item label="执收地(区县)" arrow name="zsdqx" @click="choosezsqx">
      <t-input v-model="zsdqx" borderless readonly></t-input>
      <t-popup v-model="zsdqxvisible" placement="bottom">
        <t-picker
          :columns="azsdqxArr"
          @confirm="zsdqxConfirm"
          @cancel="zsdqxvisible = false"
        >
          <template #option="item">{{ item.label }}</template></t-picker
        >
      </t-popup>
    </t-form-item>
    <t-form-item label="执收单位" arrow name="zsdw" @click="choosezsdw">
      <t-input v-model="zsdw" borderless readonly></t-input>
      <t-popup v-model="zsdwvisible" placement="bottom">
        <t-picker
          :columns="azsdwArr"
          @confirm="zsdwConfirm"
          @cancel="zsdwvisible = false"
        >
          <template #option="item">{{ item.label }}</template></t-picker
        >
      </t-popup>
    </t-form-item>
    <t-form-item label="所属街道乡镇" arrow name="ssjdxz" @click="choosessjdxz">
      <t-input v-model="ssjdxz" borderless readonly></t-input>
      <t-popup v-model="ssjdxzvisible" placement="bottom">
        <t-picker
          :columns="assjdxzArr"
          @confirm="ssjdxzConfirm"
          @cancel="ssjdxzvisible = false"
        >
          <template #option="item">{{ item.label }}</template></t-picker
        >
      </t-popup>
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
  const bdjname : any = ref(null);
  const bdjzjlx : any = ref("身份证");
  const bdjlxfs : any = ref(null);
  const bdjzjhm : any = ref(null);
  const jfje : any = ref(null);
  const hddbh : any = ref(null);
  const bz : any = ref(null);
  const sfdj : any = ref('是');
  const sfdjValue : any = ref("1");
  const ssjdxz : any = ref(null);
  const ssjdxzValue : any = ref(null);
  const zsdw : any = ref(null);
  const zsdwValue : any = ref(null);
  const zsdqx : any = ref(null);
  const zsdqxValue : any = ref(null);
  const zsdsz : any = ref(null);
  const zsdszValue : any = ref(null);
  const sfdjvisible : any = ref(false);
  const sqvisible : any = ref(false);
  const szvisible : any = ref(false);
  const zsdszvisible : any = ref(false);
  const zsdqxvisible : any = ref(false);
  const zsdwvisible : any = ref(false);
  const ssjdxzvisible : any = ref(false);
  const qrvisible : any = ref(false);
  const fkssqq : any = ref(new Date().getFullYear() + '-' + String(new Date().getMonth() + 1).padStart(2, '0') + '-' + String(new Date().getDate()).padStart(2, '0'));
  const fkssqz : any = ref(new Date().getFullYear() + '-' + String(new Date().getMonth() + 1).padStart(2, '0') + '-' + String(new Date().getDate()).padStart(2, '0'));
  const zsdszArr : any = ref([]);
  const zsdqxArr : any = ref([]);
  const zsdwArr : any = ref([]);
  const ssjdxzArr : any = ref([]);
  const azsdqxArr : any = ref([]);
  const azsdwArr : any = ref([]);
  const assjdxzArr : any = ref([]);
  const ljclMsg : any = ref({});
  const msg : any = ref(null);
  const showjkmsg = ref(false);
  const jktext = ref("");
  const djxh = ref(null);
  const yzcsvisibel = ref(false);
    const yzcstext = ref("");
  const sfdjArr = [
    {label:"是",value:"1"},
    {label:"否",value:"0"}
  ];

  const sfdjConfirm = (val: string[], context: number[]) => {
      sfdjvisible.value = false;
      sfdj.value = context.label[0];
      sfdjValue.value = val[0];
    }

  const sqConfirm = (value: string) => {
      sqvisible.value = false;
      fkssqq.value = value;
  }
  const szConfirm = (value: string) => {
    szvisible.value = false;
    fkssqz.value = value;
  }

  const yzcsConfirm = () => {
    let params = "gt4://taxapp/home/open"
    SMGNativeJS.commonuseTypes.nativeRouter(params,(type:any, result:any, error:any) => {})
  }

  const zsdszConfirm = (val: string[], context: number[]) => {
      zsdszvisible.value = false;
      zsdsz.value = context.label[0];
      zsdszValue.value = val[0];
      zsdqx.value = null;
      zsdqxValue.value = null;
      zsdw.value = null;
      zsdwValue.value = null;
      ssjdxz.value = null;
      ssjdxzValue.value = null;
      if(ljclMsg.value.grjcxx.zsdwmc){
				zsdw.value = ljclMsg.value.grjcxx.zsdwmc;
				zsdwValue.value = ljclMsg.value.grjcxx.zsdwsh;
			}
      var arr = [];
      for(var i = 0;i<zsdqxArr.value.length;i++){
        if(zsdqxArr.value[i].xzqhszDm == zsdszValue.value){
						 arr.push(zsdqxArr.value[i])
					 }
      }
      azsdqxArr.value = arr;
    }

  const choosezsqx = () => {
    if(!zsdszValue.value){
      jktext.value = "请选择执收地市州";
      showjkmsg.value = true;
		  	return;
		  }
      zsdqxvisible.value = true
  }

  const zsdqxConfirm = (val: string[], context: number[]) => {
      zsdqxvisible.value = false;
      zsdqx.value = context.label[0];
      zsdqxValue.value = val[0];
      var arr = [];
      for(var i = 0;i<zsdwArr.value.length;i++){
        if(zsdwArr.value[i].xzqhszDm_QX == zsdqxValue.value){
						 arr.push(zsdwArr.value[i])
					 }
      }
      azsdwArr.value = arr;
    }

  const choosezsdw = () => {
    if(!zsdszValue.value){
      jktext.value = "请选择执收地市州";
            showjkmsg.value = true;
		  			 return;
		  }
    if(!zsdqxValue.value){
      jktext.value = "请选择执收地区县";
            showjkmsg.value = true;
		  			 return;
		  }
      zsdwvisible.value = true
  }

  const zsdwConfirm = (val: string[], context: number[]) => {
      zsdwvisible.value = false;
      zsdw.value = context.label[0];
      zsdwValue.value = val[0];
      var arr = [];
      for(var i = 0;i<ssjdxzArr.value.length;i++){
        if(ssjdxzArr.value[i].zsdwsh == zsdwValue.value){
						 arr.push(ssjdxzArr.value[i])
					 }
      }
      assjdxzArr.value = arr;
    }

  const choosessjdxz = () => {
    if(!zsdszValue.value){
             jktext.value = "请选择执收地市州";
            showjkmsg.value = true;
		  			 return;
		  }
    if(!zsdqxValue.value){
             jktext.value = "请选择执收地区县";
            showjkmsg.value = true;
		  			 return;
		  }
    if(!zsdwValue.value){
           jktext.value = "请选择执收单位";
            showjkmsg.value = true;
					 return;
		}
      ssjdxzvisible.value = true
  }
  
  const ssjdxzConfirm = (val: string[], context: number[]) => {
      ssjdxzvisible.value = false;
      ssjdxz.value = context.label[0];
      ssjdxzValue.value = val[0];
    }

  const grljinit = () => {
    var data = getReqInfo("HB.SB.MDZSWJ.DZSWJ1CZ.GRLJINITWJM",{djxh:djxh.value}); 
    const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
    const dataval = {
      json:decryptedData,
      a:"138589469db65ee29e1acb7a8c43087f"
    }  
    console.log(JSON.stringify(data))
     httpRequest.post('',dataval).then((res)=>{
      var resData : any = res;
      console.log(resData)
      if(resData.head.rtn_msg.code == "000"){
        ljclMsg.value = resData.body;
        sfdjValue.value = resData.body.grjcxx.sfdqtrjf;
        name.value= resData.body.grjcxx.xm;
				zjhm.value = resData.body.grjcxx.sfzhm;
				fkssqq.value = resData.body.sbxx.skssqq;
				fkssqz.value = resData.body.sbxx.skssqz;
        if(sfdjValue.value == '0'){
					sfdj.value = '否';
				}else{
					sfdj.value = '是';
				}
        zsdszArr.value = JSON.parse(JSON.stringify(resData.body.zsdjh.zsdList).replace(/xzqhszMc/g, 'label').replace(/xzqhszDm/g, 'value'));
        zsdqxArr.value = JSON.parse(JSON.stringify(resData.body.zsdqxjh.zsdqxList).replace(/xzqhszMc/g, 'label').replace(/xzqhszDm_QX/g, 'value'));
        zsdwArr.value = JSON.parse(JSON.stringify(resData.body.zsdwjh.zsdwList).replace(/zsdwmc/g, 'label').replace(/zsdwsh/g, 'value'));
        ssjdxzArr.value = JSON.parse(JSON.stringify(resData.body.ssjdxzjh.ssjdxzList).replace(/ssjdxzmc/g, 'label').replace(/ssjdxzdm/g, 'value'));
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

  const sb = () => {
    let reg = /^[1-9]\d{5}(18|19|20|(3\d))\d{2}((0[1-9])|(1[0-2]))(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$/;
		let phonereg = /^(13[0-9]|14[01456879]|15[0-35-9]|16[2567]|17[0-8]|18[0-9]|19[0-35-9])\d{8}$/;
    if(sfdjValue == "1"){
      if(!bdjname.value){
        jktext.value = "请输入被代缴人姓名";
            showjkmsg.value = true;
				return;
			}
			if(!bdjzjhm.value){
        jktext.value = "请输入被代缴人证件号码";
            showjkmsg.value = true;
				return;
			}
      var result = reg.test(bdjzjhm.value);
			var phoneresult = phonereg.test(bdjlxfs.value);
      if(result == false){
        jktext.value = "身份证号格式不对，请重新输入";
            showjkmsg.value = true;
				return
			}
			if(!bdjlxfs.value){
         jktext.value = "请输入被代缴人手机号码";
            showjkmsg.value = true;
				return;
			}
			if(phoneresult == false){
        jktext.value = "手机号格式不对，请重新输入";
            showjkmsg.value = true;
				return
			}
    }
    if(!jfje.value){
      jktext.value = "请输入金额";
            showjkmsg.value = true;
		 	return;
		 }
		 if(!zsdszValue.value){
      jktext.value = "请选择执收地市州";
            showjkmsg.value = true;
		 	return;
		 }
		 if(!zsdqxValue.value){
      jktext.value = "请选择执收地区县";
            showjkmsg.value = true;
		 	return;
		 }
		 if(!zsdwValue.value){
      jktext.value = "请选择执收单位";
            showjkmsg.value = true;
		 	return;
		 }
		 if(!ssjdxzValue.value){
      jktext.value = "请选择所属街道乡镇";
            showjkmsg.value = true;
		 	return;
		 }
     var obj;
     if(sfdjValue.value == "0"){
			//自缴
			obj = {
				"grjcxx":{
				    "xm":name.value,
				    "sfzhm":zjhm.value,
				    "djxh":ljclMsg.value.grjcxx.djxh,
				    "sfdqtrjf":sfdjValue.value,
				    "xzqhszDm":zsdszValue.value,
				    "xzqhszMc":zsdsz.value,
				    "zsdwsh":zsdwValue.value,
				    "zsdwmc":zsdw.value,
				    "jdxzDm":ssjdxzValue.value,
				    "jdxzMc":ssjdxz.value,
					  "bz":bz.value
				    },
				    "sbxx":{
				          "je":jfje.value,
				          "hddbh":hddbh.value,
				          "skssqq":fkssqq.value,
				          "skssqz":fkssqz.value
				    },
			}
		}else{
			//代缴
			obj = {
				"grjcxx":{
				    "xm":name.value,
				    "sfzhm":zjhm.value,
				    "djxh":ljclMsg.value.grjcxx.djxh,
				    "sfdqtrjf":sfdjValue.value,
				    "xzqhszDm":zsdszValue.value,
				    "xzqhszMc":zsdsz.value,
				    "zsdwsh":zsdwValue.value,
				    "zsdwmc":zsdw.value,
				    "jdxzDm":ssjdxzValue.value,
				    "jdxzMc":ssjdxz.value,
					  "bdjrxm":bdjname.value,
					  "bdjrzjlxDm":"201",
					  "bdjrzjlxMc":bdjzjlx.value,
					  "bdjrzjhm":bdjzjhm.value,
					  "bdjrlxfs":bdjlxfs.value,
					  "bz":bz.value
				    },
				    "sbxx":{
				         "je":jfje.value,
				          "hddbh":hddbh.value,
				          "skssqq":fkssqq.value,
				          "skssqz":fkssqz.value
				    }
			}
		}
     var data = getReqInfo("HB.SB.MDZSWJ.DZSWJ1CZ.GRBCLJYZ",obj); 
      const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
    const dataval = {
      json:decryptedData,
      a:"138589469db65ee29e1acb7a8c43087f"
    }  
    console.log(JSON.stringify(data))
     httpRequest.post('',dataval).then((res)=>{
      var resData = JSON.parse(sm4Util.decryptData_ECB(res));
      console.log(resData)
      if(resData.head.rtn_msg.code == "000"){
        qrvisible.value = true;
        msg.value = resData.body;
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

  const sure = () => {
    let obj = {
      msg:msg.value
    }
    router.push({ name:"cxljclfjk" , params: {data : JSON.stringify(obj)}})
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
        djxh.value = token.djxh;
      }
    } catch (error) {
      console.error('获取 token 出错：', error);
    }
    grljinit()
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
  display: flex;
  justify-content: center;
  padding: 10px 0;
}
.tbtn{
  width: 90%;
}
</style>