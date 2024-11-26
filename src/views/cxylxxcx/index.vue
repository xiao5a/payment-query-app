<script setup lang="ts">
import { onMounted, ref, reactive } from 'vue'
import { sm4Util  } from '../../utils/sm4.js';
import { getReqInfo,getToken } from '../../utils/common.js'
import { default as SMGNativeJS } from '../../utils/gt4native.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequest from '../../utils/http';
import { useRouter } from 'vue-router';

    const newGetCxjmyb = (num) => {
      console.log(pageSize.value)
      if(ssqq.value > ssqz.value){
		  	Toast('缴款日期止必须大于缴款日期起');
		  	return;
		  }
      let obj = {
				"jkzt":jkztValue.value,
				"kprqq": ssqq.value,
				"kprqz": ssqz.value,
				"page_req":{
					"current_page":pageSize.value,
					"page_size":5
				},
				"zsxmDm":"10210",
				"xmGl":bjrxm.value
			};
      if(num == 1){
        obj["page_req"]["current_page"] = num;
        sfjz.value = true;
      }else{
        obj["page_req"]["current_page"] = pageSize.value;
      }
      var data = getReqInfo("HB.CX.MDZSWJ.DZSWJ1CZ.GRSBJKXXCXFY",obj); 
      const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        }  
         httpRequest.post('',dataval).then((res)=>{
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(resData)
          if(resData.head.rtn_msg.code == "000"){
            wxts.value = resData.body.wxts
            if(resData.body.page_info.items.length == 0){
              if(num == 1){
                Toast("暂无缴款记录")
                cxList.value = []
              }else{
                cxList.value = cxList.value.concat(resData.body.page_info.items)
                zwsj.value = true;
              }
              sfjz.value = false;
            }else{
              if(num == 1){
                cxList.value = resData.body.page_info.items;
                zwsj.value = false;
              }else{
                cxList.value = cxList.value.concat(resData.body.page_info.items)
              }
              pageSize.value++
            }
          }else if(resData.head.rtn_msg.code == "999" || resData.head.rtn_msg.Code == "999"){
            //如果超时,提示超时，弹框关闭页面回首页
            yzcstext.value = resData.head.rtn_msg.message || resData.head.rtn_msg.Message;
            yzcsvisibel.value = true;
        }else{
            sfjz.value = false;
            if(num == 1){
              cxList.value = [];
              jktext.value = resData.head.rtn_msg.message;
              showjkmsg.value = true;
            }else{
              zwsj.value = true
            }
          }
        })
    }

    const router = useRouter();
    const ssqq : any = ref(new Date().getFullYear()+"-01-01");
    const ssqz : any = ref(new Date().getFullYear()+"-12-31");
    const jkzt : any = ref("缴款成功");
    const jkztValue :any =ref("02");
    const jkztData : any = ref([]);
    const visible : any = ref(false);
    const sqqvisible : any = ref(false);
    const sqzvisible : any = ref(false);
    const bjrxm : any = ref(null);
    const pageSize : any = ref(1);
    const cxList : any = ref([]);
    const wxts : any = ref(null);
    const sfjz : any = ref(true);//判断是否继续底部加载
    const showjkmsg = ref(false);
    const jktext = ref("");
    const zwsj = ref(false);
    const yzcsvisibel = ref(false);
    const yzcstext = ref("");
    const jkztArr = [
						{
							label:"缴款成功",
							value:"02"
						},
						{
							label:"缴款失败",
							value:"01"
						}
					];

    const jkztConfirm = (val: string[], context: number[]) => {
        visible.value = false;
        jkzt.value = context.label[0];
        jkztValue.value = val[0];
    }

    const sqzConfirm = (value: string) => {
        sqzvisible.value = false;
        ssqz.value = value;
    }

    const sqqConfirm = (value: string) => {
        sqqvisible.value = false;
        ssqq.value = value;
    }

    const onCancel = () => {
      sqqvisible.value = false;
      sqzvisible.value = false;
      visible.value = false;
    }

    const restart = () => {
      ssqq.value = new Date().getFullYear()+"-01-01";
      ssqz.value = new Date().getFullYear()+"-12-31";
      jkzt.value = "缴款成功";
      jkztValue.value = "02";
      jkztData.value = [];
      bjrxm.value = null;
    }
    
    const onScroll = (scrollBottom: number) => {
      if (scrollBottom < 20 && sfjz.value) {
        newGetCxjmyb(null);
      }
    };
    
    const chax = () => {
      pageSize.value = 1;
      newGetCxjmyb(1);
    }

    const yzcsConfirm = () => {
    let params = "gt4://taxapp/home/open"
    SMGNativeJS.commonuseTypes.nativeRouter(params,(type:any, result:any, error:any) => {})
  }

    const wszm = (item:any) => {
      let obj = {	
							"dzsphms": [item.dzsphm],
							"pdfZhbj":"1",
							"zsxmDm":item.zsxmDm,
						}
      var data = getReqInfo("HB.HP.MDZSWJ.DZSWJ1CZ.WSZMWSSDY",obj); 
      const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        }  
         httpRequest.post('',dataval).then((res)=>{
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(resData)
          if(resData.head.rtn_msg.code == "000"){
            let obj = {
              url:resData.body.wssHpResponseBeans[0].base64Grid[0].base64,
              fileName:resData.body.wssHpResponseBeans[0].base64Grid[0].fileName,
              fileType:"jpg"
            }
            router.push({ name: 'picture', params: { data: JSON.stringify(obj) }});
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

  onMounted(async ()=>{
    try {
      let token = await getToken();
      if(token.ok == "N"){
        if(token.code == "999"){
          yzcstext.value = token.msg;
          yzcsvisibel.value = true;
        }else{
          jktext.value = token.msg;
          showjkmsg.value = true;
        }
      }
    } catch (error) {
      console.error('获取 token 出错：', error);
    }
    newGetCxjmyb(1)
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
        <t-form-item label="缴款期起" arrow name="ssqq" @click="sqqvisible = true">
          <t-input v-model="ssqq" borderless placeholder="请选择缴款日期起" readonly></t-input>
          <t-popup v-model="sqqvisible" placement="bottom">
            <t-date-time-picker
              :value="ssqq"
              :mode="['date']"
              title="选择日期"
              start="2015-1-1"
              format="YYYY-MM-DD"
              @confirm="sqqConfirm"
              @cancel="onCancel"
            />
          </t-popup>
        </t-form-item>
        <t-form-item label="缴款期止" arrow name="ssqz" @click="sqzvisible = true">
          <t-input v-model="ssqz" borderless placeholder="请选择缴款日期止" readonly></t-input>
          <t-popup v-model="sqzvisible" placement="bottom">
            <t-date-time-picker
              :value="ssqz"
              :mode="['date']"
              title="选择日期"
              start="2015-1-1"
              format="YYYY-MM-DD"
              @confirm="sqzConfirm"
              @cancel="onCancel"
            />
          </t-popup>
        </t-form-item>
        <t-form-item label="缴款状态" arrow name="jkzt" @click="visible = true">
          <t-input v-model="jkzt" borderless placeholder="请选择缴款状态" readonly></t-input>
          <t-popup v-model="visible" placement="bottom">
            <t-picker
              v-model="jkztData"
              :columns="jkztArr"
              @confirm="jkztConfirm"
              @cancel="onCancel"
            >
              <template #option="item">{{ item.label }}</template></t-picker
            >
          </t-popup>
        </t-form-item>
        <t-form-item label="姓名" name="bjrxm">
          <t-input v-model="bjrxm" borderless placeholder="请输入姓名"></t-input>
        </t-form-item>
        <div class="button-group">
          <t-button class="tbtn" theme="primary" type="submit" size="large" @click="chax">查询</t-button>
          <t-button class="tbtn" theme="primary" type="submit" size="large" @click="restart">重置</t-button>
        </div>
    </t-form>
    <div class="titleTip">
      <p>{{wxts}}</p>
    </div>
    <t-list @scroll="onScroll">
      <div class="newDiv">
				<div class="newcenter" v-for="(item,idx) in cxList" :key="idx">
          <p class="newli"><span>姓名:</span><span>{{item.xm}}</span></p>
          <p class="newli"><span>身份证号码:</span><span>{{item.zjhm}}</span></p>
					<p class="newli"><span>金额:</span><span>{{item.je}}</span></p>
          <p class="newli"><span>开票日期:</span><span>{{item.kprq}}</span></p>
          <p class="newli"><span>征收项目:</span><span>{{item.zsxmMc}}</span></p>
          <p class="newli"><span>征收品目:</span><span>{{item.zspmMc}}</span></p>
          <p class="newli"><span>税款所属期:</span><span>{{item.ssqq}}到{{item.ssqz}}</span></p>
          <p class="newli"><span>缴款方式:</span><span>{{item.jkfsMc}}</span></p>
          <p class="newli"><span>缴款状态:</span><span>{{item.jkztMc}}</span></p>
          <div class="button-group">
            <t-button class="tbtn" theme="primary" type="submit" size="large" @click="wszm(item)">查看完税证明</t-button>
          </div>
				</div>
        <div class="zwsj" v-if="zwsj">
          暂无更多数据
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
  .titleTip{
    padding: 10px;
  }
  .zwsj{
    text-align: center;
    padding: 10px;
  }
</style>
