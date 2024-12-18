<template>
  <div>
    <div class="steps-horizontal-demo-block">
      <t-steps :current="options.value" readonly @change="onFirstChange">
        <t-step-item v-for="(item,index) in count" :key="index" :title="item.title" />
      </t-steps>
    </div>
    <div>
      <t-list >
        <t-cell align="middle" arrow @click="next(item)" v-for="(item,index) in dataList" :key="index">
          <span class="cell">{{item.yysxmc}}</span>
        </t-cell>
      </t-list>
    </div>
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
  <div class="footdiv" v-if="dataList.length < 1">
    <div class="foot">
      <t-result theme="error" class="space" />
      <div>
        未查询到您要查询的数据！
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, onMounted } from 'vue';
import { useRouter,useRoute } from 'vue-router';
import { sm4Util  } from '../../../utils/sm4.js';
import { getReqInfo,getToken } from '../../../utils/common.js'
import { default as SMGNativeJS } from '../../../utils/gt4native.js'
import httpRequestb from '../../../utils/byshttp';

const router = useRouter();
const route = useRoute();
const propData = JSON.parse(route.params.data);
const dataList = ref([]);
const showjkmsg = ref(false);
const jktext = ref("");
const yzcsvisibel = ref(false);
const yzcstext = ref("");

const options = reactive({
  value: 1
});
const count = [
    {title:"选择办税大厅",value:"1"},
    {title:"选择业务类型",value:"2"},
    {title:"选择预约时间",value:"3"},
    {title:"预约提交",value:"4"},
];
const onFirstChange = (current: number) => {
  options.value = current;
};

const yzcsConfirm = () => {
    let params = "gt4://taxapp/home/open"
    SMGNativeJS.commonuseTypes.nativeRouter(params,(type:any, result:any, error:any) => {})
  }

const getList = () => {
  var taxML = {"actionName":"wsyy","methodName":"mobile_YWLX","dtbm": propData.dtbm};
  var data = getReqInfo("com.nsfw.itbys",{taxML : taxML}); 
  const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        } 
        console.log(JSON.stringify(data))
        httpRequestb.post('',dataval).then((res)=>{
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(resData)
          var code_head = resData.head.rtn_code;
          if(code_head == '0'){
            dataList.value = resData.body.taxML.data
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

const next = (item : any) => {
  let obj = {yysxdm: item.yysxdm,yysxmc: item.yysxmc,ssqydz: item.ssqydz,objlist: propData}
  router.push({ name: 'xzyysj' , params:{ data : JSON.stringify(obj)} });
}

onMounted(async ()=>{
    getList()
  })
</script>

<style scoped>
  .steps-horizontal-demo-block{
    background-color: #fff;
    padding: 10px 0;
  }
  .footdiv{
    width: 100%;
    display: flex;
    justify-content: center;
  }
  .foot{
    width: 90%;
    display: flex;
    margin-top: 20px;
    padding: 20px 0 ;
    flex-direction: column;
    align-items: center;
    background-color: #fff;
    border-radius: 8px;
  }
  .foot div{
    margin-top: 20px;
  }
</style>
