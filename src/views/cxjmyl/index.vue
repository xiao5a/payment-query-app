<script setup lang="ts">
import { onMounted, ref, reactive } from 'vue'
import { sm4Util  } from '../../utils/sm4.js';
import { getReqInfo } from '../../utils/common.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequest from '../../utils/http';
import { useRouter,useRoute } from 'vue-router';

//城乡居民养老登记信息查询
  const getCxjmylSbdjxx = () => {
  loading.value = true;
  var data = getReqInfo("HB.CX.GRSBZS.DZSWJ1CZ.CXYL1DJCB",{"xh":xh.value})
  const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));

  const dataval = {
    json:decryptedData,
    a:"138589469db65ee29e1acb7a8c43087f"
  }
  httpRequest.post('',dataval).then((res)=>{
    loading.value = false;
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
      nsxq.value = resData.body.bjxx?.bjnd.toString();//"2019,2010,2011,2012,2013,2015,2016,2017,2018,2020";//
      bjnsOptions.value = resData.body.bjxx?.bjnd.map((item,index)=>({
        label:index + 1,
        value:index + 1
      }));
      jfdcOptions.value = resData.body.dcxx.map((item,index)=>({
        label:item.jfdcMc,
        value:item.jfdc,
        je:item.jfdcje
      }));
    }else{
      Toast(resData.head.rtn_msg.message);
      setTimeout(()=>{
        router.back();
      },300)
    }
    // jk(resData.body.bussinessid)
  })
  }

  //缴款
  const jk = () => {
    if(!jflxValue.value){
				Toast("请选择缴费类型")
				return
			}
			if(jflxValue.value != "01"){
				if(!bjnsValue.value){
					Toast("请选择补缴年数")
					return
				}
			}
			if(!jfdcValue.value){
				Toast("请选择缴费档次")
				return
			}
    let bussinessid = ybxxList.value[0].bussinessid;
    var obj = {
        "bussinessid":bussinessid,
				"jflx":jflxValue.value,
				"jfdc":jfdcValue.value,
      }
    if(jflxValue.value != "01"){
      obj['bjns'] = bjnsValue.value
    }
    loading.value = true;
    var data = getReqInfo("HB.QT.GRSBZS.DZSWJ1CZ.CXYL1TDBC",obj);

    const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));

    const dataval = {
      json:decryptedData,
      a:"138589469db65ee29e1acb7a8c43087f"
    }
    httpRequest.post('',dataval).then((res)=>{
      loading.value = false;
      var resData = JSON.parse(sm4Util.decryptData_ECB(res));
      if(resData.head.rtn_msg.code == "000"){
        window.location.href = resData.body.payurl;
      }else{
        Toast(resData.head.rtn_msg.message);
      }
      console.log(resData)
      
    })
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
  const loading = ref(false);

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
    bjnsValue.value = null;
    jfje.value = null;
    jfzje.value = 0;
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

  onMounted(()=>{
    if(propData.type == "dj"){
      xh.value = propData.item.xh;
    }
    getCxjmylSbdjxx()
  })
</script>

<template>
  <div>
    <t-list v-for="(element,idx) in ybxxList" :key="idx">
      <!-- <t-cell align="middle">
        <span class="cell">姓名：</span>
        <span class="cell">{{ item.sbh }}</span>
      </t-cell>
      <t-cell align="middle">
        <span class="cell">证件号码：</span>
        <span class="cell">{{ item.jbjgmc }}</span>
      </t-cell> -->
       <t-cell align="middle">
          <span class="cellt">劳动机构：</span>
          <span class="cell">{{ element.jbjgmc }}</span>
        </t-cell>
        <t-cell align="middle">
          <span class="cellt">缴费名称：</span>
          <span class="cell">{{ element.zspmmc }}</span>
        </t-cell>
        <t-cell align="middle" arrow @click="cityState.show = true">
          <span class="cellt">缴费类型：</span>
          <span class="cell">{{ jflx }}</span>
        </t-cell>
        <t-cell align="middle" class="nsxq" v-if="jflxValue == '02'">
          <div class="cellt">年数详情：</div>
          <div class="cell">{{ nsxq }}</div>
        </t-cell>
         <t-cell align="middle" arrow @click="bjnsState.show = true" v-if="jflxValue == '02'">
          <span class="cellt">补缴年数：</span>
          <span class="cell">{{ bjns }}</span>
        </t-cell>
        <t-cell align="middle" arrow @click="bjnsState.show = true" v-if="jflxValue == '03'">
          <span class="cellt">补缴年数：</span>
          <span class="cell">{{ ycxbjns }}</span>
        </t-cell>
         <t-cell align="middle" arrow @click="chooseJfdc">
          <span class="cellt">缴费档次：</span>
          <span class="cell">{{ jfdc }}</span>
        </t-cell>
         <t-cell align="middle">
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
    <div class="row" v-show="ybxxList">
      <t-button size="large" theme="primary" block @click="jk">缴款</t-button>
    </div>
    <t-loading text="加载中" :loading="loading" layout="vertical" fullscreen />
  </div>
</template>

<style scoped>
  .row{
    margin-top: 20px;
  }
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
