<script setup lang="ts">
import { onMounted, ref, reactive } from 'vue'
import { sm4Util  } from '../../../utils/sm4.js';
import { getReqInfo } from '../../../utils/common.js'
import { default as SMGNativeJS } from '../../../utils/gt4native.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequest from '../../../utils/http';
import { useRouter,useRoute } from 'vue-router';

    //养老退费详情
    const queryYlckzhbg = () => {
        let obj = {
            'xm':propData.item.xm,
			      'zjhm':propData.item.zjhm,
			      'type':"1"
        }
        var data = getReqInfo("TEST.HB.CX.MDZSWJ.DZSWJ1CZ.QYJGBLHCKZHBG",obj); 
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
            if(resData.body.lhQyJgbCkzhbgList){
				//跳转选择存款账户报告信息详情页
                cxList.value = resData.body.lhQyJgbCkzhbgList;
			      }else{
              ckzhvisible.value = true;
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

    //医保退费详情
    const queryYbckzhbg = () => {
        let obj = {
            'type':"1",
			      'xm':propData.djxx.xm,
			      'zjhm':propData.djxx.zjhm
        }
        var data = getReqInfo("TEST.HB.CX.MDZSWJ.DZSWJ1CZ.QYJGBLHCKZHBG",obj); 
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
            if(resData.body.lhQyJgbCkzhbgList){
                cxList.value = resData.body.lhQyJgbCkzhbgList;
			      }else{
              ckzhvisible.value = true;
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

    //灵活退费详情
    const queryLhckzhbg = () => {
        let obj = {
            'xm':propData.djxx.xm,
			      'zjhm':propData.djxx.zjhm,
			      'type':"1"
        }
        var data = getReqInfo("TEST.HB.CX.MDZSWJ.DZSWJ1CZ.QYJGBLHCKZHBG",obj); 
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
            if(resData.body.lhQyJgbCkzhbgList){
				//跳转选择存款账户报告信息详情页
                cxList.value = resData.body.lhQyJgbCkzhbgList;
			      }else{
              ckzhvisible.value = true;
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

    const sure = (item : any) => {
        let obj = {
          item:item,
          djxx:propData.djxx,
          type:propData.type,
          ybktfxq:propData.item
        }
        router.push({ name: 'tfxxtx' , params: {data : JSON.stringify(obj)}})
    } 

    const txckzh = () => {
      let routePath = 'gt4://taxapp/home/openGncd'
      let params = {
        gndm: "APP0642000000000001",
        params: {"randomKey": ""}
      }
      SMGNativeJS.commonuseTypes.nativeRouter(routePath,params,(type, result, error) => {})
      // router.push({ name: 'sbfckzhbg' })
    }

    const yzcsConfirm = () => {
    let params = "gt4://taxapp/home/open"
    SMGNativeJS.commonuseTypes.nativeRouter(params,(type:any, result:any, error:any) => {})
  }

    const router = useRouter();
    const cxList : any = ref([]);
    const ckzhvisible : any = ref(false);
    const route = useRoute();
    const propData = JSON.parse(route.params.data);
    const showjkmsg = ref(false);
    const jktext = ref("");
    const yzcsvisibel = ref(false);
    const yzcstext = ref("");

  onMounted(()=>{
    console.log(propData)
    if(propData.type == "yl"){
        queryYlckzhbg();
    }else if(propData.type == "yb"){
        queryYbckzhbg();
    }else if(propData.type == "lh"){
        queryLhckzhbg();
    }
  })
</script>

<template>
  <div>
    <!-- 养老 -->
    <t-list v-show="propData.type == 'yl'">
      <div class="newDiv">
		<div class="newcenter" v-for="(item,idx) in cxList" :key="idx">
          <p class="newli"><span>银行行别:</span><span>{{item.yhhbMc}}</span></p>
          <p class="newli"><span>开户银行:</span><span>{{item.yhyywdMc}}</span></p>
		  <p class="newli"><span>账户名称:</span><span>{{item.zhmc}}</span></p>
          <p class="newli"><span>银行账号:</span><span>{{item.yhzh}}</span></p>
          <p class="newli"><span>开户银行所在地:</span><span>{{item.xzqhMc}}</span></p>
          <div class="button-group">
            <t-button class="tbtn" shape="round" type="submit" size="large" @click="sure(item)">确认</t-button>
          </div>
	  	</div>
	  </div>
    </t-list>
    <!-- 医疗 -->
    <t-list v-show="propData.type == 'yb'">
      <div class="newDiv">
		<div class="newcenter" v-for="(item,idx) in cxList" :key="idx">
          <p class="newli"><span>银行行别:</span><span>{{item.yhhbMc}}</span></p>
          <p class="newli"><span>开户银行:</span><span>{{item.yhyywdMc}}</span></p>
		  <p class="newli"><span>银行账号:</span><span>{{item.yhzh}}</span></p>
          <p class="newli"><span>开户银行所在地:</span><span>{{item.xzqhMc}}</span></p>
          <p class="newli"><span>账户名称:</span><span>{{item.zhmc}}</span></p>
          <p class="newli"><span>有效期起:</span><span>{{item.yxqq}}</span></p>
          <p class="newli"><span>有效期止:</span><span>{{item.yxqz}}</span></p>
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
          <p class="newli"><span>银行行别:</span><span>{{item.yhhbMc}}</span></p>
          <p class="newli"><span>开户银行:</span><span>{{item.yhyywdMc}}</span></p>
		      <p class="newli"><span>账户名称:</span><span>{{item.zhmc}}</span></p>
          <p class="newli"><span>银行账号:</span><span>{{item.yhzh}}</span></p>
          <p class="newli"><span>开户银行所在地:</span><span>{{item.xzqhMc}}</span></p>
          <div class="button-group">
            <t-button class="tbtn" shape="round" type="submit" size="large" @click="sure(item)">确认</t-button>
          </div>
	  	</div>
	  </div>
    </t-list>
    <t-dialog
      v-model:visible="ckzhvisible"
      content="未查询到存款账户报告信息"
      confirm-btn="确定"
      @confirm="txckzh"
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
