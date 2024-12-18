<script setup lang="ts">
import { onMounted, ref, reactive } from 'vue'
import { sm4Util  } from '../../../utils/sm4.js';
import { getReqInfo } from '../../../utils/common.js'
import { default as SMGNativeJS } from '../../../utils/gt4native.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequest from '../../../utils/http';
import { useRouter,useRoute } from 'vue-router';

    const getCodeTable = () => {
        var data = getReqInfo("com.neusoft.gy.codetable",{"codetable": "CSS_DM_GY_SFZJLX"}); 
        const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        }  
         httpRequest.post('',dataval).then((res)=>{
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(resData)
          if(resData.head.rtn_msg.Code == "000"){
            lxOptions.value = resData.body.items.map((item)=>({
                label:item.code_name,
                value:item.code
            }))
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

    const route = useRoute();
    const propData = JSON.parse(route.params.data);
    const router = useRouter();
    const name : any = ref(null);
    const zjhm : any = ref(null);
    const bq : any = ref(null);
    const bqValue :any =ref(null);
    const bqData : any = ref([]);
    const visible : any = ref(false);
    const lxvisible : any = ref(false);
    const zjlx : any = ref(null);
    const zjlxValue :any =ref(null);
    const lxData : any = ref([]);
    const zdykg : any = ref(false);
    const zdy : any = ref(null);
    const lxOptions : any = ref([]);
    const showjkmsg = ref(false);
    const jktext = ref("");
    const yzcsvisibel = ref(false);
    const yzcstext = ref("");
    const bqOptions = [{
		value: "01",
		label: "家庭"
	}, {
		value: "02",
		label: "其它"
	}, {
		value: "04",
		label: "自定义"
	}];

    const bqConfirm = (val: string[], context: number[]) => {
        visible.value = false;
        bq.value = context.label[0];
        bqValue.value = val[0];
        if(bqValue.value == "04"){
            zdykg.value = true;
        }else{
            zdykg.value = false;
        }
    }

    const lxConfirm = (val: string[], context: number[]) => {
        lxvisible.value = false;
        zjlx.value = context.label[0];
        zjlxValue.value = val[0];
    }

    const yzcsConfirm = () => {
    let params = "gt4://taxapp/home/open"
    SMGNativeJS.commonuseTypes.nativeRouter(params,(type:any, result:any, error:any) => {})
  }

    const save = () => {
        if (bqValue.value !== '04') {
	    	var bqmc = bq.value;
	    } else {
	    	var bqmc = zdy.value;
	    }
        if(!name.value){
            jktext.value = "请输入姓名";
            showjkmsg.value = true;
            return
        }
        if(!zjhm.value){
             jktext.value = "请输入证件号码";
            showjkmsg.value = true;
            return
        }
        if(!zjlxValue.value){
            jktext.value = "请选择证件类型";
            showjkmsg.value = true;
            return
        }
        
        if(!bqValue.value){
            jktext.value = "请选择标签";
            showjkmsg.value = true;
            return
        }
        if(bqValue.value === '04' && !bqmc){
            jktext.value = "请输入自定义名称";
            showjkmsg.value = true;
            return
        }
        if(bqValue.value === '04' && (bqmc == '家庭' || bqmc == '其它' || bqmc == '自定义')){
            jktext.value = "自定义名称不可为默认标签,请选择其他名称";
            showjkmsg.value = true;
            return
        }
        if(zjlxValue.value == '201'){
            let reg = /^\d{6}(18|19|20)?\d{2}(0[1-9]|1[012])(0[1-9]|[12]\d|3[01])\d{3}(\d|[xX])$/;
		    if (!reg.test(zjhm.value)) {
          jktext.value = "身份证格式错误";
            showjkmsg.value = true;
		    	return
		    }
        }
        let obj = {
        "bdjzjlxDm": zjlxValue.value,
		    "bdjzjhm": zjhm.value,
		    "bdjxm": name.value,
		    "xzlx": propData.xzlx,
		    "gxbq": bqValue.value,
		    "gxmc": bqmc,
        }
        var data = getReqInfo("HB.QT.GRSBZS.DZSWJ1CX.DAJIAOADD",obj); 
        const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        }  
         httpRequest.post('',dataval).then((res)=>{
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(resData)
          if(resData.head.rtn_msg.code == "000"){
             router.back();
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

  onMounted(()=>{
    getCodeTable()
  })
</script>

<template>
  <div>
    <t-form
      ref="form"
      reset-type="initial"
      show-error-message
      label-align="left"
      scroll-to-first-error="auto"
    >
        <t-form-item label="姓名" name="name">
          <t-input v-model="name" borderless placeholder="请输入姓名"></t-input>
        </t-form-item>
        <t-form-item label="证件号码" name="zjhm">
          <t-input v-model="zjhm" borderless placeholder="请输入证件号码"></t-input>
        </t-form-item>
        <t-form-item label="标签" arrow name="bq" @click="visible = true">
          <t-input v-model="bq" borderless placeholder="请选择标签类型" readonly></t-input>
          <t-popup v-model="visible" placement="bottom">
            <t-picker
              v-model="bqData"
              :columns="bqOptions"
              @confirm="bqConfirm"
              @cancel="visible = false"
            >
              <template #option="item">{{ item.label }}</template></t-picker
            >
          </t-popup>
        </t-form-item>
        <t-form-item label="自定义" name="zdy" v-show="zdykg == true">
          <t-input v-model="zdy" borderless placeholder="请输入自定义名称"></t-input>
        </t-form-item>
        <t-form-item label="证件类型" arrow name="zjlx" @click="lxvisible = true">
          <t-input v-model="zjlx" borderless placeholder="请选择证件类型" readonly></t-input>
          <t-popup v-model="lxvisible" placement="bottom">
            <t-picker
              v-model="lxData"
              :columns="lxOptions"
              @confirm="lxConfirm"
              @cancel="lxvisible = false"
            >
              <template #option="item">{{ item.label }}</template></t-picker
            >
          </t-popup>
        </t-form-item>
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
    <div class="tbtndiv">
      <t-button class="tbtn" size="large"  shape="round" block @click="save">保存</t-button>
    </div>
  </div>
</template>

<style scoped>
  .row{
    margin-top: 20px;
  }
</style>
