<script setup lang="ts">
import { onMounted, ref, reactive } from 'vue'
import { sm4Util  } from '../../../utils/sm4.js';
import { getReqInfo } from '../../../utils/common.js'
import { default as SMGNativeJS } from '../../../utils/gt4native.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequest from '../../../utils/http';
import { useRouter,useRoute } from 'vue-router';
import { Icon } from 'tdesign-icons-vue-next';

    //养老退费详情
    const queryYltfxx = () => {
        let obj = {
            'nd':propData.jfnd,
			      "zsxmDm":"10210",
			      "page_req": {
			      	"current_page": 1,
			      	"page_size": 99
			      },
        }
        if(propData.shzt){
            obj["shzt"] = propData.shzt;
        }
        var data = getReqInfo("TEST.HB.TF.MDZSWJ.DZSWJ1CZ.GRSBFTFCX",obj); 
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
            yhzhxx.value = resData.body.yhzhxx;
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
    const queryYbtfxx = () => {
        let obj = {
            'cxjmsbbm':propData.djxx.cxjmsbbm,
			      'jfnd':propData.jfnd,
			      'djxh':propData.djxx.djxh,
			      'zsxm':"10212"
        }
        var data = getReqInfo("TEST.HB.QT.MDZSWJ.DZSWJ1CZ.GETCXJMTFINFO",obj); 
        console.log(data)
        const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        } 
        httpRequest.post('',dataval).then((res)=>{
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(JSON.stringify(resData))
          if(resData.head.rtn_msg.code == "000"){
            if(resData.body.cxjmSbtfxxList.length>0){
                cxList.value = resData.body.cxjmSbtfxxList;
			}else{
        jktext.value = "未查询到可退费信息";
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

    //灵活退费详情
    const queryLhtfxx = () => {
        let obj = {
            zsxmDm:propData.djxx.zsxmDm,
			      sbjbjgDm:propData.djxx.sbjbjgDm,
			      type:"1",
			      skssqq:propData.SkStartDate,
			      skssqz:propData.SkFinishDate,
			      "page_req":{
			    	"page_size":99,
			    	"current_page":1
			    }
        }
        var data = getReqInfo("TEST.HB.CX.MDZSWJ.DZSWJ1CZ.GETKTFXX",obj); 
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
            if(resData.body.page_info.items.length>0){
				resData.body.page_info.items.forEach((item, index) =>{
					item.ssny = item.skssqq.split("-")[0]+item.skssqq.split("-")[1]
				})
                cxList.value = resData.body.page_info.items;
			}else{
        jktext.value = "未查询到可退费信息";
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

    const sure = (item : any) => {
        if(propData.type == "yl"){
          let obj = {
            item:item,
            djxx:propData.djxx,
            type:propData.type,
            yhzhxx:yhzhxx.value
          }
          router.push({ name: 'yltfxxtx' , params: {data : JSON.stringify(obj)}})
        }else{
          let obj = {
            item:item,
            djxx:propData.djxx,
            type:propData.type
          }
          router.push({ name: 'sbckzhbg' , params: {data : JSON.stringify(obj)}})
        }
    } 

    const lhsure = () => {
      console.log(value.value)
      if(value.value.length < 1){
        jktext.value = "请选择一条可退费信息";
              showjkmsg.value = true;
        return;
      }
      let arr = value.value.map((item) => cxList.value[item.idx]);
      let obj = {
          item:arr,
          djxx:propData.djxx,
          type:propData.type
        }
        router.push({ name: 'sbckzhbg' , params: {data : JSON.stringify(obj)}})
    }

    const onChange = (idx: number) => {
      
      const existingIndex = value.value.findIndex(item => item.idx === idx);
      if (existingIndex > -1) {
        // 如果已经保存，则去掉
        value.value.splice(existingIndex, 1);
      } else {
        // 否则保存
        value.value.push({ idx });
      }
    }

    const checkValues =  (idxValue) => {
      for (const obj of value.value) {
        if (obj.idx === idxValue) {
          return true;
        }
      }
      return false;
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
    const value : any = ref([]);
    const showjkmsg = ref(false);
    const jktext = ref("");
    const yzcsvisibel = ref(false);
    const yzcstext = ref("");
    const yhzhxx = ref({});

  onMounted(()=>{
    if(propData.type == "yl"){
        queryYltfxx();
    }else if(propData.type == "yb"){
        queryYbtfxx();
    }else if(propData.type == "lh"){
        queryLhtfxx();
    }
  })
</script>

<template>
  <div>
    <!-- 养老 -->
    <t-list v-if="propData.type == 'yl'">
      <div class="newDiv">
		<div class="newcenter" v-for="(item,idx) in cxList" :key="idx">
          <p class="newli"><span>缴费金额:</span><span>{{item.jfje}}</span></p>
          <p class="newli"><span>税款所属期:</span><span>{{item.ssrqq}}至{{item.ssrqz}}</span></p>
		      <p class="newli"><span>缴费渠道:</span><span>{{item.sbfs}}</span></p>
          <p class="newli"><span>退费状态:</span><span>{{item.rstfjg}}</span></p>
          <p class="newli"><span>审核状态:</span><span>{{item.swshjg}}</span></p>
          <p class="newli"><span>审核结果:</span><span>{{item.shjg}}</span></p>
          <div class="button-group">
            <t-button class="tbtn" shape="round" type="submit" size="large" @click="sure(item)">退费</t-button>
          </div>
	  	</div>
	  </div>
    </t-list>
    <!-- 医疗 -->
    <t-list v-if="propData.type == 'yb'">
      <div class="newDiv">
		<div class="newcenter" v-for="(item,idx) in cxList" :key="idx">
          <p class="newli"><span>姓名:</span><span>{{propData.djxx.xm}}</span></p>
          <p class="newli"><span>证件号码:</span><span>{{propData.djxx.zjhm}}</span></p>
		      <p class="newli"><span>社保经办机构:</span><span>{{propData.djxx.sbjgMc}}</span></p>
          <p class="newli"><span>社保编码:</span><span>{{item.grsbbm}}</span></p>
          <p class="newli"><span>票证号码:</span><span>{{item.pzhm}}</span></p>
          <p class="newli"><span>项目征收名称:</span><span>{{item.zsxmMc}}</span></p>
          <p class="newli"><span>医疗金额:</span><span>{{item.ylje}}</span></p>
          <p class="newli"><span>长护金额:</span><span>{{item.chje}}</span></p>
          <p class="newli"><span>退费金额:</span><span>{{item.jfje}}</span></p>
          <p class="newli"><span>费款所属期起:</span><span>{{item.fkssqq}}</span></p>
          <p class="newli"><span>费款所属期止:</span><span>{{item.fkssqz}}</span></p>
          <p class="newli"><span>缴费发生日期:</span><span>{{item.jkrq}}</span></p>
          <div class="button-group">
            <t-button class="tbtn" shape="round" type="submit" size="large" @click="sure(item)">退费</t-button>
          </div>
	  	</div>
	  </div>
    </t-list>
    <!-- 灵活 -->
    <t-list v-if="propData.type == 'lh'">
      <t-checkbox-group v-model:value="value" class="checkdiv">
        <div align="middle" v-for="(element, idx) in cxList" :key="idx" :class="`card ${checkValues(idx) ? 'card--active' : ''}`"  @click="(e) => onChange(idx)">
          <Icon name="check" v-if="checkValues(idx)" class="card__icon" :aria-hidden="true"/>
          <t-checkbox :value="idx" icon="none" borderless/>
          <div class="cellbody">
            <div class="pcell">
              <span class="cell">社保经办机构：</span>
              <span class="cell">{{ propData.djxx.sbjbjgMc }}</span>
            </div>
            <div class="pcell">
              <span class="cell">社保编码：</span>
              <span class="cell">{{ propData.djxx.dwsbbm }}</span>
            </div>
            <div class="pcell">
              <span class="cell">项目征收名称：</span>
              <span class="cell">{{ propData.djxx.zsxmmc }}</span>
            </div>
            <div class="pcell" v-show="propData.djxx.zsxmDm == '10203'">
              <span class="cell">长护金额：</span>
              <span class="cell">{{ element.chje }}</span>
            </div>
            <div class="pcell" v-show="propData.djxx.zsxmDm == '10203'">
              <span class="cell">大病金额：</span>
              <span class="cell">{{ element.dbje }}</span>
            </div>
            <div class="pcell">
              <span class="cell">退费金额(合计)：</span>
              <span class="cell">{{ element.jfze }}</span>
            </div>
            <div class="pcell">
              <span class="cell">所属年月：</span>
              <span class="cell">{{ element.ssny }}</span>
            </div>
          </div>
        </div>
      </t-checkbox-group>
    </t-list>
    <div class="tonext" v-show="propData.type == 'lh' && cxList.length > 0">
         <t-button class="nextbtn" size="large" shape="round" block @click="lhsure">退费</t-button>
      </div>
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

  .cellbody {
  width: 100%;
}

.checkdiv{
    display: flex;
    flex-direction: column;
    align-items: center;
}

.pcell {
  display: flex;
  /* align-items: center; */
  justify-content: space-between;
  padding: 0.6rem;
}

.card {
   width: 95%;
  display: flex;
  position: relative;
  border-radius: 6px;
  overflow: hidden;
  box-sizing: border-box;
  background-color: #fff;
  box-shadow: 2px 2px 5px 4px #eee;
  margin: 0.5rem 0;
}

.card--active {
  border-color: #0052d9;
}

.card--active::after {
  content: '';
  display: block;
  position: absolute;
  left: 0;
  top: 0;
  width: 0;
  border: 1.1rem solid #0052d9;
  border-bottom-color: transparent;
  border-right-color: transparent;
}

.card__icon {
  display: block;
  color: #fff;
  position: absolute;
  left: 0.1rem;
  top: 0;
  z-index: 10;
  font-size: 1.1rem;
}

.t-checkbox--block{
  padding: var(--td-radio-vertical-padding, 8px);
}

.tonext{
  display: flex;
  justify-content: center;
}
</style>
