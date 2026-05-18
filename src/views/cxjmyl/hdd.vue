<script setup lang="ts">
import { onMounted, ref, reactive } from 'vue'
import { sm4Util  } from '../../utils/sm4.js';
import { getReqInfo } from '../../utils/common.js'
import { default as SMGNativeJS } from '../../utils/gt4native.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequest from '../../utils/http';
import { useRouter,useRoute } from 'vue-router';

    //获取核定单信息
    const queryHdd = () => {
        var data = getReqInfo("HB.QT.GRSBZS.DZSWJ1CZ.CXYL1HDDLIST",{"bussinessid":propData.bussinessid,"jflx":"04","jfdc":"0"}); 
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
            cxList.value = resData.body.jfmxlist;
            jfbussinessid.value = resData.body.bussinessid;
            jfxzje.value = Number(resData.body.jfsx);
            // url.value = resData.body.payurl;
            // jfzje.value = resData.body.jfje;
            // zsxmdm.value = resData.body.zsxmDm;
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

    const jk = () => {
        console.log(checkVal.value)
        if(checkVal.value.length < 1){
            Toast("请选择至少一条数据进行缴费");
            return;
        }
        // 计算选中金额的总和
        let totalAmount = 0;
        const selectedItems = [];
        
        // 遍历选中的 sblsh
        checkVal.value.forEach(sblsh => {
            // 在 cxList 中查找匹配的数据
            const found = cxList.value.find(item => item.jfmx.sblsh === sblsh);
            if (found) {
                totalAmount += Number(found.jfmx.jfje) || 0;
                selectedItems.push(found);
            }
        });
        console.log('选中金额总和：', totalAmount);
        if(totalAmount > jfxzje.value){
            Toast(`勾选总金额不得大于${jfxzje.value}`);
            return;
        }

        if(sessionStorage.getItem("hddzfurl")){
            setTimeout(()=>{
                  sfzfvisibel.value = true;
              },500)
            let params = { url: sessionStorage.getItem("hddzfurl"), title:"城乡居民养老缴费" } 
            SMGNativeJS.commonuseTypes.openView(params,(type, result, error) => {})
        }else{
            var data = getReqInfo("HB.QT.GRSBZS.DZSWJ1CZ.CXYL1HDDBJ",{"sblshs":checkVal.value,"bussinessid":jfbussinessid.value}); 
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
            isDisabled.value = true;
            sessionStorage.setItem("hddzfurl",resData.body.payurl)
            // cxList.value = resData.body.jfmxlist;
            // jfbussinessid.value = resData.body.bussinessid;
            url.value = resData.body.payurl;
            jfzje.value = resData.body.jfje;
            zsxmdm.value = resData.body.zsxmDm;
            setTimeout(()=>{
                    sfzfvisibel.value = true;
              },500)
              let params = { url: url.value, title:"城乡居民养老缴费" } 
            SMGNativeJS.commonuseTypes.openView(params,(type, result, error) => {})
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
    }

    const sfzfConfirm = () => {
    getPayResult()
  }

  //判断缴款是否成功
  const getPayResult = () => {
    let obj = {
      "zsxmdm":zsxmdm.value,
			"bussinessid":propData.bussinessid
    }
    var data = getReqInfo("HB.CX.GRSBZS.DZSWJ1CZ.JFZTCX",obj);
    const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));

    const dataval = {
      json:decryptedData,
      a:"138589469db65ee29e1acb7a8c43087f"
    }
    httpRequest.post('',dataval).then((res)=>{
      var resData = JSON.parse(sm4Util.decryptData_ECB(res));
      console.log(resData)
      if(resData.head.rtn_msg.code == "000"){
        dzsphm.value = resData.body.dzsphm;
				if(resData.body.jkzt == '1'){
          let arr = {
            type:"ylhdd",
            dzsphm:dzsphm.value,
            zsxmdm:zsxmdm.value,
            jfzje:jfzje.value
          }
          router.push({name:"zfcg",params:{data:JSON.stringify(arr)}})
				}else{
          jktext.value = resData.head.rtn_msg.reason;
          showjkmsg.value = true;
				}
      }else{
        if(resData.head.rtn_msg.reason){
          jktext.value = resData.head.rtn_msg.reason;
          showjkmsg.value = true;
        }else if(resData.head.rtn_msg.code == "9999" || resData.head.rtn_msg.Code == "9999"){
            //如果超时,提示超时，弹框关闭页面回首页
            yzcstext.value = resData.head.rtn_msg.message || resData.head.rtn_msg.Message;
            yzcsvisibel.value = true;
        }else{
          jktext.value = resData.head.rtn_msg.message;
          showjkmsg.value = true;
        }
      }
    })
  }

  const handleItemClick = (sblsh: any) => {
  if (isDisabled.value) return; // 禁用时不响应点击
  
  const index = checkVal.value.findIndex(item => item === sblsh);
  if (index > -1) {
    // 已选中 → 取消
    checkVal.value.splice(index, 1);
  } else {
    // 未选中 → 勾选
    checkVal.value.push(sblsh);
  }
};

    const router = useRouter();
    const cxList : any = ref([]);
    const route = useRoute();
    const propData = JSON.parse(route.params.data);
    const showjkmsg = ref(false);
    const jktext = ref("");
    const yzcsvisibel = ref(false);
    const yzcstext = ref("");
    const sfzfvisibel = ref(false);
    const zsxmdm = ref(null);
    const dzsphm = ref(null);
    const url = ref("");
    const jfzje : any = ref(0);
    const checkVal = ref([]);
    const jfbussinessid = ref("");
    const jfxzje = ref(0);
    const isDisabled = ref(false);

  onMounted(()=>{
    sessionStorage.removeItem("hddzfurl")
    queryHdd()
  })
</script>

<template>
  <div>
     <t-list>
      <div class="newDiv">
        <t-checkbox-group v-model:value="checkVal" style="width: 100%; display: flex; flex-direction: column; align-items: center;">
		<div class="newcenter" v-for="(item,idx) in cxList" :key="idx" style="display: flex;">
          <t-checkbox :value="item.jfmx.sblsh" :disabled="isDisabled" style="padding: 0;"/>
          <div style="width: 100%;" @click="handleItemClick(item.jfmx.sblsh)">
            <p class="newli"><span>费款所属期起:</span><span>{{item.jfmx.fkssqq}}</span></p>
            <p class="newli"><span>费款所属期止:</span><span>{{item.jfmx.fkssqz}}</span></p>
            <p class="newli"><span>缴费金额:</span><span>{{item.jfmx.jfje}}</span></p>
            <p class="newli"><span>核定单号:</span><span>{{item.jfmx.sblsh}}</span></p>
            <p class="newli"><span>社保经办机构编号:</span><span>{{item.jfmx.sbjbjgdm}}</span></p>
          </div>
	  	</div>
        </t-checkbox-group>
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
    <t-dialog
      v-model:visible="sfzfvisibel"
      title="温馨提示"
      content="是否已完成支付?"
      confirm-btn="已完成支付"
      cancel-btn="继续支付"
      @confirm="sfzfConfirm"
      :close-on-overlay-click="false"
    >
    </t-dialog>
    <div class="tbtndiv">
      <t-button class="tbtn" shape="round" size="large" block @click="jk">缴款</t-button>
    </div>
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
    justify-content: center;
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
  /* 给整个页面或列表容器添加底部内边距 */
.t-list, 
.newDiv {
  padding-bottom: 50px; /* 为固定按钮留出空间 */
}

/* 固定按钮容器 */
.tbtndiv {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 12px 16px; /* 适当内边距 */
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05); /* 可选：添加阴影增加层次感 */
  z-index: 100; /* 确保按钮在最上层 */
}

/* 调整按钮样式 */
.tbtn {
  width: 100%; /* 按钮占满宽度 */
  max-width: 300px; /* 可选：限制最大宽度 */
  margin: 0 auto; /* 居中显示 */
  display: block;
}
/* 移除 checkbox 点击时的阴影效果 */
:deep(.t-checkbox:active),
:deep(.t-checkbox__input:active),
:deep(.t-checkbox__former:active) {
  background-color: transparent !important;
  box-shadow: none !important;
  transform: none !important;
}

/* 移除点击涟漪效果 */
:deep(.t-ripple) {
  display: none !important;
}

/* 移除 checkbox 的焦点环 */
:deep(.t-checkbox__former:focus),
:deep(.t-checkbox:focus) {
  outline: none !important;
  box-shadow: none !important;
}

/* 移除点击时的背景高亮 */
:deep(.t-checkbox:active) {
  background-color: transparent !important;
}
</style>
