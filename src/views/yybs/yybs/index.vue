<template>
  <div>
    <div class="steps-horizontal-demo-block">
      <t-steps :current="options.value" readonly @change="onFirstChange">
        <t-step-item v-for="(item,index) in count" :key="index" :title="item.title" />
      </t-steps>
    </div>
    <div class="ndiv">
      <ul  v-if="taxMLdata?.check_wsyy_wh == true">
        <li class="ldiv" @click="next(item)" v-for="(item,index) in dataList" :key="index"> 
          <div class="tit">{{item.dtmc}}</div>
          <div class="sg">
            <div>
              <span>总窗口数</span>
              <span>{{item.zcks}}个</span>
            </div>
            <div>
              <span>在线窗口数</span>
              <span>{{item.zxzcks}}个</span>
            </div>
          </div>
          <div class="sg">
            <div>
              <span>已办理人数</span>
              <span>{{item.yblrs}}人</span>
            </div>
            <div>
              <span>等候人数</span>
              <span>{{item.dhrs}}人</span>
            </div>
          </div>
          <div>地址：{{item.dtdz}}</div>
          <div>联系方式：{{item.lxfs}}</div>
          <div>工作时间：{{item.gzsj1}} {{item.gzsj2}}</div>
          <icon name="chevron-right" class="icon" />
        </li>
      </ul>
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
    <div class="footdiv" v-if="taxMLdata?.check_wsyy_wh == false || kgvisibel == true">
      <div class="foot">
      <t-result theme="error" class="space" />
      <div v-if="taxMLdata?.check_wsyy_wh == false">
        您存在未办理的预约，不能重复预约！
      </div>
      <div v-if="kgvisibel == true">
        您所在地市暂未开通预约功能！
      </div>
    </div>
    </div>
</template>

<script lang="ts" setup>
import { reactive, ref, onMounted } from 'vue';
import { Icon } from 'tdesign-icons-vue-next';
import { sm4Util  } from '../../../utils/sm4.js';
import { getReqInfo,getToken } from '../../../utils/common.js'
import { default as SMGNativeJS } from '../../../utils/gt4native.js'
import httpRequestb from '../../../utils/byshttp';
import { useRouter } from 'vue-router';

const router = useRouter();
const options = reactive({
  value: 0
});
const djxh = ref(null);
const dataList = ref([]);
const kgvisibel = ref(false);
const taxMLdata : any = ref(null);
const showjkmsg = ref(false);
const jktext = ref("");
const yzcsvisibel = ref(false);
const yzcstext = ref("");
const count = [
    {title:"选择办税大厅",value:"1"},
    {title:"选择业务类型",value:"2"},
    {title:"选择预约时间",value:"3"},
    {title:"预约提交",value:"4"},
];
const onFirstChange = (current: number) => {
    console.log(current)
  options.value = current;
};

const yzcsConfirm = () => {
    let params = "gt4://taxapp/home/open"
    SMGNativeJS.commonuseTypes.nativeRouter(params,(type:any, result:any, error:any) => {})
  }

const next = (item : any) => {
  let obj = {
			jgbm: taxMLdata.value.bm,
			jgmc: taxMLdata.value.mc,
			dtbm: item.dtbm,
			dtmc: item.dtmc,
			dtdz: item.dtdz,
			areaid: item.areaid											
		}
  router.push({ name: 'xzywlx' , params:{ data : JSON.stringify(obj)} });
}

const getList = () => {
  var taxML = {"actionName": "wsyy","methodName": "mobile_YYDT","djxh":djxh.value};//10214201000000443767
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
            taxMLdata.value = resData.body.taxML;
            dataList.value = resData.body.taxML.data;
            if(dataList.value.length>0){
              kgvisibel.value = false;
            }else{
              kgvisibel.value = true;
            }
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
        let exinfo = JSON.parse(token.extInfo)
        djxh.value = exinfo.djxh;
      }
      // 这里可以使用 dlinfo 的值
    } catch (error) {
      console.error('获取 token 出错：', error);
    }
    getList()
  })
</script>

<style scoped>
  .ldiv{
    padding: 1rem 0 1rem 1rem;
    border-bottom: 1px solid #aaa;
    position: relative;
  }
  .ldiv div{
    padding: 0.3rem 0;
  }
  .tit{
    font-size: 1.2rem;
    font-weight: bold;
  }
  .sg{
    display: flex;
  }
  .sg div{
    width: 48%;
  }
  .icon{
    color: blue;
    position: absolute;
    right: 1rem;
    top: 40%;
    font-size: 24px;
  }
  .steps-horizontal-demo-block{
    background-color: #fff;
    padding: 10px 0;
  }
  .ndiv{
    background-color: #fff;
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
