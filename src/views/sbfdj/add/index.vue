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
          }else{
            Toast(resData.head.rtn_msg.message);
          }
        })
    }

    const route = useRoute();
    const propData = route.params.data;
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
    const loading = ref(false);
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

    const save = () => {
        if (bqValue.value !== '04') {
	    	var bqmc = bq.value;
	    } else {
	    	var bqmc = zdy.value;
	    }
        if(!name.value){
            Toast("请输入姓名");
            return
        }
        if(!zjhm.value){
            Toast("请输入证件号码");
            return
        }
        if(!zjlxValue.value){
            Toast("请选择证件类型");
            return
        }
        
        if(!bqValue.value){
            Toast("请选择标签");
            return
        }
        if(bqValue.value === '04' && !bqmc){
            Toast("请输入自定义名称");
            return
        }
        if(bqValue.value === '04' && (bqmc == '家庭' || bqmc == '其它' || bqmc == '自定义')){
            Toast("自定义名称不可为默认标签,请选择其他名称");
            return
        }
        if(zjlxValue.value == '201'){
            let reg = /^\d{6}(18|19|20)?\d{2}(0[1-9]|1[012])(0[1-9]|[12]\d|3[01])\d{3}(\d|[xX])$/;
		    if (!reg.test(zjhm.value)) {
		    	Toast("身份证格式错误");
		    	return
		    }
        }
        loading.value = true;
        let obj = {
        "bdjzjlxDm": zjlxValue.value,
		    "bdjzjhm": zjhm.value,
		    "bdjxm": name.value,
		    "xzlx": propData,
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
          loading.value = false;
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(resData)
          if(resData.head.rtn_msg.code == "000"){
             router.back();
          }else{
            Toast(resData.head.rtn_msg.message);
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
          <t-input v-model="bq" borderless placeholder="请选择标签类型"></t-input>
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
          <t-input v-model="zjlx" borderless placeholder="请选择标签类型"></t-input>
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
    <t-loading text="加载中" :loading="loading" layout="vertical" />
    <div class="row">
      <t-button size="large" theme="primary" block @click="save">保存</t-button>
    </div>
  </div>
</template>

<style scoped>
  .row{
    margin-top: 20px;
  }
</style>
