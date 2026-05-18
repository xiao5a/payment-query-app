<script setup lang="ts">
import { onMounted, ref, reactive } from 'vue'
import { sm4Util  } from '../../../utils/sm4.js';
import { getReqInfo,getToken } from '../../../utils/common.js'
import { default as SMGNativeJS } from '../../../utils/gt4native.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequest from '../../../utils/http';
import { useRouter,useRoute } from 'vue-router';

    //医保退费进度
    const getYbdjxx = () => {
        let obj = {
            'zjhm':token.value.nsrsbh,
			      'xm':token.value.nsrmc,
			      'zjlx':token.value.sfzjlx,
			      'djxh':token.value.djxh,
            'zsxm':"10212"
        }
        var data = getReqInfo("TEST.HB.QT.MDZSWJ.DZSWJ1CZ.GETCXJMINFO",obj); 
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
            if(resData.body.cbdjxxList.length > 0){
                cxList.value = resData.body.cbdjxxList;
            }else{
                jktext.value = "未查询到登记信息";
              showjkmsg.value = true;
            }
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

    //灵活退费进度
    const getLhdjxx = () => {
        var data = getReqInfo("TEST.HB.CX.MDZSWJ.DZSWJ1CZ.QYJGBLHTFCSH",{"type":"1"}); 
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
            if(resData.body.qyJgbLhTfCshBeans.length > 0){
                cxList.value = resData.body.qyJgbLhTfCshBeans;
            }else{
                jktext.value = "未查询到登记信息";
              showjkmsg.value = true;
            }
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

    const yzcsConfirm = () => {
    let params = "gt4://taxapp/home/open"
    SMGNativeJS.commonuseTypes.nativeRouter(params,(type:any, result:any, error:any) => {})
  }

    const sure = (item : any) => {
        let obj = {
            djxx:item,
            type:propData.type
        }
        router.push({ name: 'tfxxcx' , params : { data : JSON.stringify(obj) }})
    }

    const router = useRouter();
    const cxList : any = ref([]);
    const route = useRoute();
    const propData = JSON.parse(route.params.data);
    const token : any = ref({});
    const showjkmsg = ref(false);
    const jktext = ref("");
    const yzcsvisibel = ref(false);
    const yzcstext = ref("");

  onMounted(async ()=>{
    try {
      token.value =  await getToken();
      if(token.ok == "N"){
        if(token.code == "9999"){
          yzcstext.value = token.msg;
          yzcsvisibel.value = true;
        }else{
          jktext.value = token.msg;
          showjkmsg.value = true;
        }
      }
      // 这里可以使用 dlinfo 的值
    } catch (error) {
      console.error('获取 token 出错：', error);
    }
    if(propData.type == "yb"){
        getYbdjxx();
    }else if(propData.type == "lh"){
        getLhdjxx();
    }
  })
</script>

<template>
  <div>
    <!-- 医疗 -->
    <t-list v-show="propData.type == 'yb'">
      <div class="newDiv">
		<div class="newcenter" v-for="(item,idx) in cxList" :key="idx">
          <p class="newli"><span>缴费人:</span><span>{{item.xm}}</span></p>
          <p class="newli"><span>证件号码:</span><span>{{item.zjhm}}</span></p>
		  <p class="newli"><span>申报机构名称:</span><span>{{item.sbjgMc}}</span></p>
          <p class="newli"><span>申报机构代码:</span><span>{{item.sbjgDm}}</span></p>
          <div class="button-group">
            <t-button class="tbtn" shape="round" type="submit" size="large" @click="sure(item)">确认</t-button>
          </div>
	  	</div>
	  </div>
    </t-list>
    <!-- 灵活 -->
    <t-list v-show="propData.type == 'lh'">
      <div class="newDiv">
		<div class="newcenter" v-for="(item,idx) in cxList" :key="idx">
          <p class="newli"><span>缴费人:</span><span>{{item.xm}}</span></p>
          <p class="newli"><span>证件号码:</span><span>{{item.zjhm}}</span></p>
		  <p class="newli"><span>经办机构:</span><span>{{item.sbjbjgMc}}</span></p>
          <p class="newli"><span>征收项目名称:</span><span>{{item.zsxmmc}}</span></p>
          <div class="button-group">
            <t-button class="tbtn" shape="round" type="submit" size="large" @click="sure(item)">确认</t-button>
          </div>
	  	</div>
	  </div>
    </t-list>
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
  </div>
</template>

<style scoped>
  .row{
    margin-top: 20px;
  }
  .button-group {
    box-sizing: border-box;
    padding: 8px;
    display: flex;
    justify-content: space-around;
    position: relative;
  }
  .tbtn{
    width: 45%;
  }
  .newDiv{
    padding: 10px 0;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .newcenter{
    width: 90%;
    background-color: #fff;
  	padding:10px;
    margin-bottom: 8px;
  	/* border: 1px solid #999; */
    box-shadow: 2px 2px 5px 3px #eee;
  	border-top-right-radius:8px ;
  	border-top-left-radius:8px ;
  	border-bottom-right-radius:8px ;
  	border-bottom-left-radius:8px ;
  }
  .newcenter p{
	display: flex;
  align-content: center;
  justify-content: space-between;
	margin: 0;
  }
  .newcenter span {
  	color: #000;
  	font-size: 14px;
  	line-height: 25px;
  }
  .newcenter span:first-child {
  	width: 35%;
  	margin-right: 2%;
  }
  .newli{
    padding: 6px;
  }
</style>
