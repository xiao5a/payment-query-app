<template>
  <t-form
    ref="form"
    :data="formData"
    :rules="rules"
    reset-type="empty"
    show-error-message
    label-align="top"
    :disabled="disabled"
    scroll-to-first-error="auto"
    @reset="onReset"
    @submit="onSubmit"
  >
    <t-form-item arrow label="所属期起" name="birth" content-align="left">
      <t-input
        v-model="ssqq"
        borderless
        align="left"
        @click="qvisible = true"
        readonly
      ></t-input>
      <t-popup v-model="qvisible" placement="bottom">
        <t-date-time-picker
          :value="ssqq"
          :mode="['date']"
          start="2019-1-1"
          format="YYYY-MM-DD"
          @confirm="qonConfirm"
          @cancel="qvisible = false"
        />
      </t-popup>
    </t-form-item>
    <t-form-item arrow label="所属期止" name="birth" content-align="left">
      <t-input
        v-model="ssqz"
        borderless
        align="left"
        @click="zvisible = true"
        readonly
      ></t-input>
      <t-popup v-model="zvisible" placement="bottom">
        <t-date-time-picker
          :value="ssqz"
          :mode="['date']"
          start="2019-1-1"
          format="YYYY-MM-DD"
          @confirm="zonConfirm"
          @cancel="zvisible = false"
        />
      </t-popup>
    </t-form-item>
    <div class="button-group">
      <t-button class="tbtn" shape="round" type="submit" size="large" @click="getXX()">查询</t-button>
      <t-button theme="default" shape="round" variant="base" type="reset" size="large" @click="restart">重置</t-button>
    </div>
  </t-form>
  
  <t-list>
    <div class="newDiv">
      <div class="newcenter" v-for="(item,idx) in cxList" :key="idx">
        <!-- 险种头部 - 可点击 -->
        <div class="insurance-header" @click="toggleExpand(idx)">
          <div class="insurance-title">
            <span>险种：</span>
            <span class="insurance-name">{{item.xz}}</span>
          </div>
          <div class="arrow-icon">
            <span v-if="expandedIdx !== idx">▼</span>
            <span v-else>▲</span>
          </div>
        </div>
        
        <!-- 详情内容 - 根据展开状态显示/隐藏 -->
        <div v-show="expandedIdx === idx" class="insurance-details">
          <!-- 分割线 -->
          <div class="divider"></div>
          
          <div v-for="(ele,index) in item.xqList" :key="index">
            <div class="detail-item">
              <p class="newli"><span>所属期起:</span><span>{{ele.ssqq}}</span></p>
              <p class="newli"><span>所属期止:</span><span>{{ele.ssqz}}</span></p>
              <p class="newli"><span>基数:</span><span>{{ele.js}}</span></p>
              <p class="newli"><span>总金额:</span><span>{{ele.zje}}元</span></p>
              <p class="newli"><span>金额（单位）:</span><span>{{ele.dwje}}元</span></p>
              <p class="newli"><span>金额（个人）:</span><span>{{ele.grje}}元</span></p>
            </div>
            <!-- 多条记录之间的分割线 -->
            <div v-if="index < item.xqList.length - 1" class="inner-divider"></div>
          </div>
        </div>
      </div>
    </div>
  </t-list>

  <t-dialog
    v-model:visible="zuofvisible"
    title="提示"
    content="是否作废此条记录"
    cancel-btn="取消"
    confirm-btn="确认"
    @confirm="zuofConfirm"
    @cancel="zuofvisible = false"
    :close-on-overlay-click="false"
  >
  </t-dialog>
  <t-dialog
    v-model:visible="cyvisible"
    title="提示"
    content="是否查验此条记录"
    cancel-btn="取消"
    confirm-btn="确认"
    @confirm="cyConfirm"
    @cancel="cyvisible = false"
    :close-on-overlay-click="false"
  >
  </t-dialog>
  <t-dialog
    v-model:visible="pubvisible"
    :content="msg"
    confirm-btn="确定"
    @confirm="sure"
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
</template>

<script lang="ts" setup>
import { onMounted, ref, reactive } from 'vue'
import { sm4Util  } from '../../utils/sm4.js';
import { getReqInfo,getToken } from '../../utils/common.js'
import { default as SMGNativeJS } from '../../utils/gt4native.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequest from '../../utils/http';
import { useRouter } from 'vue-router';

const router = useRouter();
const ssqq : any = ref(new Date().getFullYear() + '-' + String(new Date().getMonth() + 1).padStart(2, '0') + '-' + String(new Date().getDate()).padStart(2, '0'));
const ssqz : any = ref(new Date().getFullYear() + '-' + String(new Date().getMonth() + 1).padStart(2, '0') + '-' + String(new Date().getDate()).padStart(2, '0'));
const qvisible : any = ref(false);
const zvisible : any = ref(false);
const zfvisible : any = ref(false);
const zuofvisible : any = ref(false);
const pubvisible : any = ref(false);
const cyvisible : any = ref(false);
const currentPlacement = ref('bottom');
const cxList : any = ref([{xz:"灵活就业养老缴费",xqList:[{ssqq:"2026-05",ssqz:"2026-05",js:"2",zje:"10000",dwje:"2000",grje:"8000"},{ssqq:"2026-06",ssqz:"2026-06",js:"2",zje:"10000",dwje:"2000",grje:"8000"}]},{xz:"城乡居民养老",xqList:[{ssqq:"2026-05",ssqz:"2026-05",js:"2",zje:"10000",dwje:"2000",grje:"8000"},{ssqq:"2026-06",ssqz:"2026-06",js:"2",zje:"10000",dwje:"2000",grje:"8000"}]}]);
const radio : any = ref("dsfunion");
const grljclfjk : any = ref(null);
const msg : any = ref("");
const zjhm : any = ref(null);
const showjkmsg = ref(false);
const jktext = ref("");
const djxh = ref(null);
const yzcsvisibel = ref(false);
const yzcstext = ref("");

// 控制当前展开的险种索引，-1表示全部收起
const expandedIdx = ref(-1);

// 切换展开/收起（手风琴效果）
const toggleExpand = (index: number) => {
  // 如果点击的是当前展开的，则收起；否则展开当前，收起其他
  expandedIdx.value = expandedIdx.value === index ? -1 : index;
};

const getXX = () => {
  let obj = {
      "brsfzhm": zjhm.value,
      "djbj": "0",
      "bdjsfzh": zjhm.value,
      "QSRQ": ssqq.value,
      "ZZRQ": ssqz.value
  }
  var data = getReqInfo("com.neusoft.fs.getfssbxx",obj); 
    console.log(data)
   const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        }  
         httpRequest.post('',dataval).then((res)=>{
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(resData)
          if(resData.head.rtn_msg.Code == "000"){
            if(resData.body.sbxxs.length == 0){
              Toast("暂无缴款记录");
              cxList.value = [];
            }else{
              cxList.value = resData.body.sbxxs;
              expandedIdx.value = -1; // 重置展开状态为全部收起
            }
          }else if(resData.head.rtn_msg.code == "9999" || resData.head.rtn_msg.Code == "9999"){
            //如果超时,提示超时，弹框关闭页面回首页
            yzcstext.value = resData.head.rtn_msg.message || resData.head.rtn_msg.Message;
            yzcsvisibel.value = true;
        }else{
            cxList.value = [];
            jktext.value = resData.head.rtn_msg.Message;
            showjkmsg.value = true;
          }
        })
}

const jk = (item : any) => {
  grljclfjk.value = item;
  zfvisible.value = true;
} 

const gotoJk = () => {
  zfvisible.value = false;
  let obj = {
            "nsrsbh": grljclfjk.value.ZJHM,
            "yzpzxh": grljclfjk.value.yzpzlsh,
            "djxh": grljclfjk.value.DJXH,
            "SPD_SWJG": grljclfjk.value.SPD_SWJG,
            "zblsh": grljclfjk.value.zblsh, 
            "kkfs":radio.value
          };
  var data = getReqInfo("com.neusoft.fs.fsunionPay",obj); 
  console.log(JSON.stringify(data))
  const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        }  
         httpRequest.post('',dataval).then((res)=>{
          console.log(res)
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(resData)
          if(resData.head.rtn_msg.Code == "000"){
            if(radio.value == "dsfali"){
              const params = {
                  PackageScheme: '',
                  APPURL: resData.body.taxinfo,
              };
              SMGNativeJS.commonuseTypes.openApp(params, (type, result, error) => {});
            }else if(radio.value == "dsfwx"){
              const params = {
                PackageScheme: '',
                APPURL: resData.body.taxinfo
                };
              SMGNativeJS.commonuseTypes.openApp(params, (type, result, error) => {});
            }else if(radio.value == "dsfunion"){
              const routePath = 'gt4://taxapp/pay/uppay';
              const data = {
                 tn: resData.body.taxinfo
                };
                 SMGNativeJS.commonuseTypes.nativeRouter(routePath, data, (type, result, error) => {
                     // 返回状态 result:  success-成功 fail-失败 cancel-取消
                });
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

const zf = (item : any) => {
  grljclfjk.value = item;
  zuofvisible.value = true;
}

const zuofConfirm = () => {
  let obj = {
    "DLRDJXH":grljclfjk.value.DJXH,
    "YZPZXH":grljclfjk.value.yzpzlsh
  }
  var data = getReqInfo("com.neusoft.fs.fssbxxzf",obj); 
  console.log(JSON.stringify(data))
  const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
        const dataval = {
          json:decryptedData,
          a:"138589469db65ee29e1acb7a8c43087f"
        }  
         httpRequest.post('',dataval).then((res)=>{
          var resData = JSON.parse(sm4Util.decryptData_ECB(res));
          console.log(resData)
          if(resData.head.rtn_msg.Code == "000"){
            msg.value = resData.body.message;
            pubvisible.value = true;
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

const cyzt = (item : any) => {
  grljclfjk.value = item;
  cyvisible.value = true;
} 

const cyConfirm = () => {
  var jkfs = "union";
  if (grljclfjk.value.JKFS != "undefined" && grljclfjk.value.JKFS != null && grljclfjk.value.JKFS != "" && grljclfjk.value.JKFS != '{}') {
    jkfs=grljclfjk.value.JKFS;
  }
  let obj = {
    "JKFS": jkfs,
    "djxh": grljclfjk.value.DJXH,
    "zblsh": grljclfjk.value.zblsh
  };
  var data = getReqInfo("com.neusoft.fs.fsunionPaycyjkzt",obj); 
  console.log(data)
  const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
  const dataval = {
    json:decryptedData,
    a:"138589469db65ee29e1acb7a8c43087f"
  }  
   httpRequest.post('',dataval).then((res)=>{
    var resData = JSON.parse(sm4Util.decryptData_ECB(res));
    console.log(resData)
    if(resData.head.rtn_msg.Code == "000"){
      msg.value = resData.body.message;
      pubvisible.value = true;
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

const prtwszmFunc = (item : any) => {
  let obj = {
            "djxh": djxh.value,
            "dzsphm": item.dzsphm
          };
  var data = getReqInfo("com.neusoft.fs.getfswszm",obj); 
  const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
  const dataval = {
    json:decryptedData,
    a:"138589469db65ee29e1acb7a8c43087f"
  }  
   httpRequest.post('',dataval).then((res)=>{
    var resData = JSON.parse(sm4Util.decryptData_ECB(res));
    console.log(resData)
    if(resData.head.rtn_msg.Code == "000"){
      let obj = {
        url:resData.body.taxML.fileName,
        fileName:"",
        fileType:"jpg"
      }
      router.push({ name: 'picture', params: { data: JSON.stringify(obj) }});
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

const restart = () => {
  ssqq.value = new Date().getFullYear() + '-' + String(new Date().getMonth() + 1).padStart(2, '0') + '-' + String(new Date().getDate()).padStart(2, '0');
  ssqz.value = new Date().getFullYear() + '-' + String(new Date().getMonth() + 1).padStart(2, '0') + '-' + String(new Date().getDate()).padStart(2, '0');
}

const zonConfirm = (value: string) => {
  zvisible.value = false;
  ssqz.value = value;
}

const qonConfirm = (value: string) => {
  qvisible.value = false;
  ssqq.value = value;
}

const yzcsConfirm = () => {
    let params = "gt4://taxapp/home/open"
    SMGNativeJS.commonuseTypes.nativeRouter(params,(type:any, result:any, error:any) => {})
  }

const sure = () => {
  getXX()
}

// 初始化
onMounted(async ()=>{
    // try {
    //   let token = await getToken();
    //   if(token.ok == "N"){
    //     if(token.code == "9999"){
    //       yzcstext.value = token.msg;
    //       yzcsvisibel.value = true;
    //     }else{
    //       jktext.value = token.msg;
    //       showjkmsg.value = true;
    //     }
    //   }else{
    //     zjhm.value = token.nsrsbh;
    //     djxh.value = token.djxh;
    //   }
    //   // 这里可以使用 dlinfo 的值
    // } catch (error) {
    //   console.error('获取 token 出错：', error);
    // }
    // getXX()
  })

</script>

<style lang="less" scoped>
.box {
  width: 100%;
  display: flex;
  justify-content: space-between;
}
.textarea {
  height: 100px;
  width: 100%;
}
.button-group {
  background-color: var(--bg-color-demo, #fff);
  box-sizing: border-box;
  padding: 16px;
  display: flex;
  justify-content: space-between;
  position: relative;

  .t-button {
    height: 2.5rem;
    flex: 1;

    &:not(:last-child) {
      flex: 1;
      margin-right: 16px;
    }
  }
}
.newDiv{
  display: flex;
  flex-direction: column;
  align-items: center;
}
.newcenter{
    width:90%;
    background-color: #fff;
    padding:10px;
    margin: 10px 0;
    box-shadow: 2px 2px 5px 3px #eee;
    border-radius: 8px;
  }
  
  /* 险种头部样式 */
  .insurance-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 8px;
    cursor: pointer;
    transition: background-color 0.2s;
    
    &:hover {
      background-color: #f5f5f5;
    }
    
    &:active {
      background-color: #e8e8e8;
    }
  }
  
  .insurance-title {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 8px;
    
    span:first-child {
      font-weight: 500;
      color: #666;
    }
    
    .insurance-name {
      font-weight: 600;
      color: #333;
      font-size: 16px;
    }
  }
  
  .arrow-icon {
    font-size: 14px;
    color: #999;
    transition: transform 0.2s;
  }
  
  /* 详情内容区域 */
  .insurance-details {
    margin-top: 8px;
  }
  
  /* 分割线 */
  .divider {
    height: 1px;
    background: linear-gradient(90deg, #e0e0e0 0%, #e0e0e0 100%);
    margin: 8px 0 12px 0;
  }
  
  .inner-divider {
    height: 1px;
    background: #f0f0f0;
    margin: 12px 0;
  }
  
  .detail-item {
    padding: 4px 0;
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
    color: #666;
  }
  .newli{
    padding: 6px;
  }
  .header{
    padding: 10px;
  }
  .bodyli{
    padding: 10px;
  }
  .zffs{
    padding: 0 10px;
  }
  .img{
    widows: 1.5rem;
    height: 1.5rem;
  }
</style>