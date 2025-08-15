<script setup lang="ts">
import { onMounted, ref, reactive } from 'vue'
import { sm4Util  } from '../../../utils/sm4.js';
import { getReqInfo,getToken } from '../../../utils/common.js'
import { default as SMGNativeJS } from '../../../utils/gt4native.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequestb from '../../../utils/byshttp';
import { useRouter } from 'vue-router';

    const newGetCxjmyb = (num) => {
      var taxML = {"actionName":"Yhs","methodName":"WDYY_DB","nsrsbh":nsrsbh.value,"limit":"5","sjhm":"","zjhm":"","blzt":"2,1,0,-1,-2"}
      if(num == 1){
        taxML["page"] = num;
      }else{
        taxML["page"] = pageSize.value;
      }
      var data = getReqInfo("com.nsfw.itbys",{taxML : taxML}); 
      const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        } 
        console.log(JSON.stringify(data))
        httpRequestb.post('',dataval).then((res)=>{
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(JSON.stringify(resData))
          if(resData != null && resData != ''){
            var data = resData.data;
            var now = new Date();
			      var year = now.getFullYear();
			      var month = now.getMonth()+1;	
			      var day = now.getDate();
            if(data && data.length > 0 ){
              for (var i = 0; i < data.length; i++) {
				      	var item = data[i];
				      	var yyrq = item.C_YYRQ;
				      	var dateAry = yyrq.split("-");	
				      	item.ztType=item.C_BLZT;
				      	if(item.C_BLZT == -2){
				      		item.C_BLZT = "已逾期";
				      	}else if(item.C_BLZT == -1){	
				      		item.C_BLZT = "失效";
				      	}else if(item.C_BLZT == 0){
				      		item.C_BLZT = "未办理";
				      		var yydate = new Date(parseInt(dateAry[0]),parseInt(dateAry[1]),parseInt(dateAry[2]));
				      		if(yydate < now){
				      			item.C_BLZT = "已逾期";
				      		}
				      	}else if(item.C_BLZT == 1){	
				      		item.C_BLZT = "已取消";
				      	}else if(item.C_BLZT == 2){
				      		item.C_BLZT = "已办理";
				      	}else{
				      		item.C_BLZT = "未知状态";					
				      	}
				      }
              if(num == 1){
                cxList.value = data;
                sfjz.value = true;
              }else{
                cxList.value = cxList.value.concat(data);
              }
              pageSize.value++
            }else{
              cxList.value = [];
            }
          }else if(resData.head.rtn_msg.code == "9999" || resData.head.rtn_msg.Code == "9999"){
            //如果超时,提示超时，弹框关闭页面回首页
            yzcstext.value = resData.head.rtn_msg.message || resData.head.rtn_msg.Message;
            yzcsvisibel.value = true;
        }else{
            sfjz.value = false;
            if(num == 1){
              cxList.value = [];
              jktext.value = "数据异常！";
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
    const zwsj = ref(false);
    const wxts : any = ref(null);
    const sfjz : any = ref(true);//判断是否继续底部加载
    const showjkmsg = ref(false);
    const delvisibel = ref(false);
    const delsusvisibel = ref(false);
    const jktext = ref("");
    const yzcsvisibel = ref(false);
    const yzcstext = ref("");
    const delitem : any = ref({});
    const nsrsbh : any = ref(null);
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
    
  const yyAgain = (item : any) => {
    // let obj = {
    //   type:"zcyy",
    //   ...item
    // }
    // router.push({name : "yjyy" , params : { data : JSON.stringify(obj)}})
    router.push({ name: 'yybss' });
  }

  const gotoYYdetail = (id : any) => {
    console.log(cxList.value)
    for(var i in cxList.value){
      if(cxList.value[i].C_ID == id){
			 router.push({name:"detail" , params : { data : JSON.stringify(cxList.value[i])}})
			 break;
			}
    }
  }

  const handleClick = (item : any) => {
    if(item.C_BLZT == "未办理"){
      jktext.value = "请先取消预约，再进行删除操作！";
      showjkmsg.value = true;
		  return;
		}
    delitem.value = item;
    delvisibel.value = true;
  }

  const delet = () => {
    var taxML = {"actionName":"wsyy","methodName":"deleteYyInfo","nsrsbh":nsrsbh.value,"uuid": delitem.value.C_UUID};
     var data = getReqInfo("com.nsfw.itbys",{taxML : taxML}); 
    const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        } 
        console.log(JSON.stringify(data))
        httpRequestb.post('',dataval).then((res)=>{
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(JSON.stringify(resData))
          if(resData != null && resData != ''){
            var data = resData.body.taxML;				
						var code_head = resData.head.rtn_code;
            if(code_head == '0'){
                if(data.flag == 'Y'){							
											delsusvisibel.value = true;				
										}else{
											Toast(data.msg);
										}
            }else{
              jktext.value = resData.head.rtn_msg.Message;
              showjkmsg.value = true;
            }
          }else if(resData.head.rtn_msg.code == "9999" || resData.head.rtn_msg.Code == "9999"){
            //如果超时,提示超时，弹框关闭页面回首页
            yzcstext.value = resData.head.rtn_msg.message || resData.head.rtn_msg.Message;
            yzcsvisibel.value = true;
        }else{
            jktext.value = "数据异常！";
            showjkmsg.value = true;
          }
        })
  }

  const delsus = () => {
    newGetCxjmyb(1);
  }

  const yzcsConfirm = () => {
    let params = "gt4://taxapp/home/open"
    SMGNativeJS.commonuseTypes.nativeRouter(params,(type:any, result:any, error:any) => {})
  }

  onMounted(async()=>{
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
        nsrsbh.value = exinfo.nsrsbh;
      }
      // 这里可以使用 dlinfo 的值
    } catch (error) {
      console.error('获取 token 出错：', error);
    }
    newGetCxjmyb(1);
  })
</script>

<template>
  <div>
    <t-list @scroll="onScroll">
      <div class="newDiv">
				<div style="width:90%" v-for="item in cxList" :key="item.C_ID">
          <tdesign-demo-block title="组件类型" summary="左滑动操作">
          <t-swipe-cell style="width:100%" ref="cell1">
            <div class="newcenter">
              <div class="ztlabel" :class="item.C_BLZT=='未办理'?'hiszt8':'hiszt'+item.ztType">
                {{item.C_BLZT}}
              </div>
              <div>
                <div class="title" @click="gotoYYdetail(item.C_ID)">{{item.C_YYDT_MC}}</div>
                <t-divider />
                <div class="blueblock" @click="gotoYYdetail(item.C_ID)">{{item.C_YWLX_MC}}</div>
                <div @click="gotoYYdetail(item.C_ID)">预约时间：{{item.C_YYRQ}} {{item.C_YYSJ}}<span style="margin-left:10px;" v-if="item.C_BLZT==-2" class="colr">(已超时)  </span></div>
                <div @click="gotoYYdetail(item.C_ID)">
                  地址：{{item.C_DIZ}}
                </div>
                <t-divider />
                <div class="yybtnbox">
					    		<a @click="yyAgain(item)">再次预约>></a>
					    	</div>
              </div>
            </div>
           <template #right>
            <div class="btn delete-btn" @click="handleClick(item)">删除</div>
          </template>
          </t-swipe-cell>
        </tdesign-demo-block>
          
				</div>
        <div class="footdiv" v-if="cxList.length < 1">
          <div class="foot">
            <t-result theme="error" class="space" />
            <div>
              未查询到您要查询的数据！
            </div>
          </div>
        </div>
        <div class="zwsj" v-if="zwsj">
          暂无更多数据
        </div>
			</div>
    </t-list>
    <t-dialog
      v-model:visible="delvisibel"
      content="确定删除？"
      cancel-btn="取消"
      confirm-btn="确认"
      @confirm="delet"
      :close-on-overlay-click="false"
    >
    </t-dialog>
    <t-dialog
      v-model:visible="delsusvisibel"
      content="删除成功！"
      confirm-btn="确认"
      @confirm="delsus"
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
.title{
  font-size: 20px;
  font-weight: bold;
}
.newDiv{
  display: flex;
  flex-direction: column;
  align-items: center;
}
.newcenter{
  margin: 10px 0;
  position: relative;
  background-color: #fff;
  padding: 10px;
  border-radius: 12px;
}
.blueblock{
	background-color: #4285f4;
	color:#fff;
	padding:2px 10px;
	border-radius: 3px;
	margin:5px 0px;
	display: inline-block;
}
  .ztlabel{
	position: absolute;
	right: 0;
	top: 0;
	background: url(../../../assets/ztlabel.png) no-repeat;
	color: #fff;
	height: 22px;
	width: 63px;
	text-align: center;
	font-size: 12px;
}
.hiszt-2,.hiszt-1,.hiszt0,.hiszt1{
	-webkit-filter: grayscale(100%);
	-moz-filter: grayscale(100%);
	-ms-filter: grayscale(100%);
	-o-filter: grayscale(100%);
	filter: grayscale(100%);
	filter: gray;
}
.hiszt8{
	background: #33a033;
	border-radius: 0 12px 0 12px;
}
.colr{
	color:red;
}
.yybtnbox{
	margin-top:10px;
	padding:5px 0px;
	border-top:1px dashed #eee;
	text-align:center;
}
.yybtnbox a{
  color: #4285f4;
	display:block;
	line-height:34px;
}
.btn-wrapper {
  height: 100%;
}

.btn {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  padding: 0 8px;
  color: white;
  font-size: 16px;
}

.delete-btn {
  background-color: #e34d59;
}

.edit-btn {
  background-color: #ed7b2f;
}

.favor-btn {
  background-color: #0052d9;
}
.zwsj{
    text-align: center;
    padding: 10px;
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
