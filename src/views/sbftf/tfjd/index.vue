<script setup lang="ts">
import { onMounted, ref, reactive } from 'vue'
import { sm4Util  } from '../../../utils/sm4.js';
import { getReqInfo } from '../../../utils/common.js'
import { default as SMGNativeJS } from '../../../utils/gt4native.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequest from '../../../utils/http';
import { useRouter,useRoute } from 'vue-router';

    //养老退费进度
    const queryYltfjd = () => {
        var data = getReqInfo("TEST.HB.TF.MDZSWJ.DZSWJ1CZ.GRSBFTFLISHICX",{"page_req": {"current_page": 1,"page_size": 99}}); 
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
            cxList.value = resData.body.page_info.items;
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

    //医保退费进度
    const queryYbtfjd = () => {
        var data = getReqInfo("TEST.HB.QT.MDZSWJ.DZSWJ1CZ.GETCXJMTFSQINFO",{"cxjmSbtfxx": {"zsxm": "10212","grsbbm":propData.djxx.cxjmsbbm}}); 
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
            cxList.value = resData.body.cxjmSbtfxxList;
            if(resData.body.cxjmSbtfxxList.length == 0){
              jktext.value = "暂无退费数据";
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
    const queryLhtfjd = () => {
        var data = getReqInfo("TEST.HB.CX.MDZSWJ.DZSWJ1CZ.QYJGBLHTFJDXX",{"page_req": {"current_page":1,"page_size": 99},"type":"1","grsbbm":propData.djxx.dwsbbm}); 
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
            cxList.value = resData.body.page_info.items;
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

    const onConfirm = () => {
      router.back();
    }

    const yzcsConfirm = () => {
    let params = "gt4://taxapp/home/open"
    SMGNativeJS.commonuseTypes.nativeRouter(params,(type:any, result:any, error:any) => {})
  }

    const router = useRouter();
    const cxList : any = ref([]);
    const route = useRoute();
    const propData = JSON.parse(route.params.data);
    const showjkmsg = ref(false);
    const jktext = ref("");
    const yzcsvisibel = ref(false);
    const yzcstext = ref("");

  onMounted(()=>{
    if(propData.type == "yl"){
        queryYltfjd();
    }else if(propData.type == "yb"){
        queryYbtfjd();
    }else if(propData.type == "lh"){
        queryLhtfjd();
    }
  })
</script>

<template>
  <div>
    <!-- 养老 -->
    <t-list v-show="propData.type == 'yl'">
      <div class="newDiv">
		<div class="newcenter" v-for="(item,idx) in cxList" :key="idx">
          <p class="newli"><span>缴费金额:</span><span>{{item.jfje}}</span></p>
          <p class="newli"><span>税款所属期:</span><span>{{item.ssrqq}}至{{item.ssrqz}}</span></p>
		  <p class="newli"><span>审核状态:</span><span>{{item.swshjg}}</span></p>
          <p class="newli"><span>审核结果:</span><span>{{item.shjgmc}}</span></p>
          <p class="newli"><span>审核意见:</span><span>{{item.shyj}}</span></p>
	  	</div>
	  </div>
    </t-list>
    <!-- 医疗 -->
    <t-list v-show="propData.type == 'yb'">
      <div class="newDiv">
		<div class="newcenter" v-for="(item,idx) in cxList" :key="idx">
          <p class="newli"><span>费款所属期起:</span><span>{{item.fkssqq}}</span></p>
          <p class="newli"><span>费款所属期止:</span><span>{{item.fkssqz}}</span></p>
		  <p class="newli"><span>退费申请日期:</span><span>{{item.tfsqrq}}</span></p>
          <p class="newli"><span>缴费金额:</span><span>{{item.jfje}}</span></p>
          <p class="newli"><span>长护金额:</span><span>{{item.chje}}</span></p>
          <p class="newli"><span>银行账号:</span><span>{{item.yhzh}}</span></p>
          <p class="newli"><span>申请理由:</span><span>{{item.sqly}}</span></p>
          <p class="newli"><span>税务机关意见:</span><span>{{item.zgswjgslyj}}</span></p>
          <p class="newli"><span>社保部门核验结果:</span><span>{{item.sbbmhyjg}}</span></p>
          <p class="newli"><span>社保部门核验时间:</span><span>{{item.sbbmhysj}}</span></p>
          <p class="newli"><span>退费日期:</span><span>{{item.tfrq}}</span></p>
          <p class="newli"><span>银行退付结果:</span><span>{{item.yhcljg}}</span></p>
	  	</div>
	  </div>
    </t-list>
    <!-- 灵活 -->
    <t-list v-show="propData.type == 'lh'">
      <div class="newDiv">
		<div class="newcenter" v-for="(item,idx) in cxList" :key="idx">
          <p class="newli"><span>费款所属期起:</span><span>{{item.fkssqq}}</span></p>
          <p class="newli"><span>费款所属期止:</span><span>{{item.fkssqz}}</span></p>
		      <p class="newli"><span>退费申请日期:</span><span>{{item.lrrq}}</span></p>
          <p class="newli"><span>缴费金额:</span><span>{{item.yjfe}}</span></p>
          <p class="newli" v-show="propData.djxx.zsxmDm == '10203'"><span>长护金额:</span><span>{{item.chje}}</span></p>
          <p class="newli" v-show="propData.djxx.zsxmDm == '10203'"><span>大病金额:</span><span>{{item.dbje}}</span></p>
          <p class="newli"><span>银行账号:</span><span>{{item.yhzh}}</span></p>
          <p class="newli"><span>申请理由:</span><span>{{item.sqly}}</span></p>
          <p class="newli"><span>税务机关意见:</span><span>{{item.zgswjgslyj}}</span></p>
          <p class="newli"><span>社保部门核验结果:</span><span>{{item.sbbmhyjg}}</span></p>
          <p class="newli"><span>退费日期:</span><span>{{item.yhtfrq}}</span></p>
          <p class="newli"><span>银行退付结果:</span><span>{{item.yhcljg}}</span></p>
	  	</div>
	  </div>
    </t-list>
    <t-dialog
      v-model:visible="showjkmsg"
      :content="jktext"
      confirm-btn="确定"
      @confirm="onConfirm"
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
