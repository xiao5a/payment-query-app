<script setup lang="ts">
import { onMounted, ref, reactive } from 'vue'
import { sm4Util  } from '../../../utils/sm4.js';
import { getReqInfo,getToken } from '../../../utils/common.js'
import { default as SMGNativeJS } from '../../../utils/gt4native.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequest from '../../../utils/http';
import { useRouter,useRoute } from 'vue-router';
import { Icon } from 'tdesign-icons-vue-next';

    //灵活退费重复缴费
    const getLhcfxx = () => {
         let obj = {
      //       "zjhm":"42102219941110062X",
			// "xm":"周敏",
			// "zjlx":"201",
			// "djxh":"20124200920055298995"
            "zjhm":token.value.nsrsbh,
			"xm":token.value.nsrmc,
			"zjlx":token.value.sfzjlx,
			"djxh":token.value.djxh
         }
        var data = getReqInfo("HB.CX.GRSBZS.DZSWJ1CZ.LHJYCFTFXX",obj); 
        const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        } 
        httpRequest.post('',dataval).then((res)=>{
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(resData)
          if(resData.head.rtn_msg.code == "000"){
            if(resData.body.isNull == "Y"){
                cxList.value = resData.body.lhQyCfjfTfcxResponses;
                let djobj = {
                    zsxmDm : resData.body.lhQyCfjfTfcxResponses[0].cfjfTfCxBeans[0].zsxmDm,
                    xm : resData.body.lhQyCfjfTfcxResponses[0].cfjfTfCxBeans[0].xm,
                    zjhm : resData.body.lhQyCfjfTfcxResponses[0].cfjfTfCxBeans[0].zjhm
                }
                djxx.value = djobj;
            }else{
                let obj = {
                    type:'lh'
                }
                router.replace({name:"cxdjxx" ,  params: {data : JSON.stringify(obj)} })
            }
          }else if(resData.head.rtn_msg.code == "999" || resData.head.rtn_msg.Code == "999"){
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
        console.log(value.value)
        if(value.value.length < 1){
        jktext.value = "请选择一条可退费信息";
              showjkmsg.value = true;
        return;
      }
      let arr = value.value.map((item) => cxList.value[item.idx]);
      let obj = {
          item:arr,
          djxx:djxx.value,
          type:'lh'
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

    const yzcsConfirm = () => {
    let params = "gt4://taxapp/home/open"
    SMGNativeJS.commonuseTypes.nativeRouter(params,(type:any, result:any, error:any) => {})
  }

    const router = useRouter();
    const cxList : any = ref([]);
    const route = useRoute();
    const value : any = ref([]);
    // const propData = JSON.parse(route.params.data);
    const token : any = ref({});
    const showjkmsg = ref(false);
    const jktext = ref("");
    const djxx : any = ref({});
    const yzcsvisibel = ref(false);
    const yzcstext = ref("");

  onMounted(async ()=>{
    try {
      token.value =  await getToken();
      if(token.ok == "N"){
        if(token.code == "999"){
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
    getLhcfxx()
  })
</script>

<template>
  <div>
    <!-- 灵活 -->
    <t-list>
      <t-checkbox-group v-model:value="value" class="checkdiv">
        <div align="middle" v-for="(element, idx) in cxList" :key="idx" :class="`card ${checkValues(idx) ? 'card--active' : ''}`"  @click="(e) => onChange(idx)">
          <Icon name="check" v-if="checkValues(idx)" class="card__icon" :aria-hidden="true"/>
          <t-checkbox :value="idx" icon="none" borderless/>
          <div class="cellbody">
            <div class="pcell">
              <span class="cell">应征凭证序号：</span>
              <span class="cell">{{ element.sbjbjgMc }}</span>
            </div>
            <div class="pcell">
              <span class="cell">社保经办机构：</span>
              <span class="cell">{{ element.cfjfTfCxBeans[0].sbjbjgMc }}</span>
            </div>
            <div class="pcell">
              <span class="cell">社保编码：</span>
              <span class="cell">{{ element.cfjfTfCxBeans[0].dwsbbm }}</span>
            </div>
            <div class="pcell">
              <span class="cell">项目征收名称：</span>
              <span class="cell">{{ element.cfjfTfCxBeans[0].zsxmMc }}</span>
            </div>
            <div class="pcell">
              <span class="cell">退费总额：</span>
              <span class="cell">{{ element.jfze }}</span>
            </div>
            <div class="pcell">
              <span class="cell">退费月数：</span>
              <span class="cell">{{ element.jfzl }}</span>
            </div>
            <!-- <div class="pcell">
              <span class="cell">退费明细：</span>
              <span class="cell">{{ele.skssqq}} 至 {{ele.skssqz}}</span>
            </div> -->
          </div>
        </div>
      </t-checkbox-group>
    </t-list>
    <div class="tonext" v-show="cxList.length > 0">
         <t-button class="nextbtn" size="large" theme="primary" block @click="sure">退费</t-button>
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
    justify-content: center;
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
  .pcell {
  display: flex;
  /* align-items: center; */
  justify-content: space-between;
  padding: 0.6rem;
}

.card {
    width: 90%;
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
.checkdiv{
    display: flex;
    flex-direction: column;
    align-items: center;
}
.tonext{
    margin-top: 20px;
    display: flex;
    justify-content: center;
}
.nextbtn{
    width: 90%;
}
</style>
