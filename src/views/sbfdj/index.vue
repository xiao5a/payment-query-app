<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { sm4Util } from '../../utils/sm4.js';
import { getReqInfo,getToken } from '../../utils/common.js'
import { default as SMGNativeJS } from '../../utils/gt4native.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequest from '../../utils/http'
import { Icon } from 'tdesign-icons-vue-next';
import { useRouter,useRoute } from 'vue-router';

// 获取人员信息
const getSbdjry = () => {
  const data = getReqInfo("HB.CX.GRSBZS.DZSWJ1CX.DAJIAOCX",{"xzlx":xzlx.value});
  const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));
  const dataval = {
    json: decryptedData,
    a: "138589469db65ee29e1acb7a8c43087f"
  }
  httpRequest.post('', dataval).then((res) => {
    var resData = JSON.parse(sm4Util.decryptData_ECB(res));
    console.log(resData)
    if (resData.head.rtn_msg.code == "000") {
      if (resData.body.ryxxsList.length > 0) {
        djryxxList.value = resData.body.ryxxsList;
        let add = resData.body.ryxxsList;
        var obj = {};
        var arr = [];
        for (var i = 0; i < add.length; i++) {
          var obj1 = add[i];
          var gxbqmc = obj1.gxbqmc;
          var isExist = false;
          for (var j = 0; j < bqdata.length; j++) {
            var obj2 = bqdata[j];
            var text = obj2.text;
            if (text == gxbqmc) {
              isExist = true;
              break;
            }
          }
          if (!isExist) {
            arr.push(obj1.gxbqmc);
          }
        }
        for (var k = 0; k < arr.length; k++) {
          console.log(arr[k])
          var obj = {}
          obj.text = arr[k];
          obj.value = '04'
          bqdata.push(obj)
        }
        // vm.showorhidden = false;
      } else {
        djryxxList.value = resData.body.ryxxsList;
      }
    } else if(resData.head.rtn_msg.code == "9999" || resData.head.rtn_msg.Code == "9999"){
            //如果超时,提示超时，弹框关闭页面回首页
            yzcstext.value = resData.head.rtn_msg.message || resData.head.rtn_msg.Message;
            yzcsvisibel.value = true;
        }else {
      jktext.value = resData.head.rtn_msg.message;
      showjkmsg.value = true;
    }
  })
}

const checkValues =  (indexValue, idxValue) => {
  for (const obj of value.value) {
    if (obj.index === indexValue && obj.idx === idxValue) {
      return true;
    }
  }
  return false;
}

const bqdata = [
  {
    value: "01",
    text: "家庭"
  },
  {
    value: "02",
    text: "其它"
  },
  {
    value: "04",
    text: "自定义"
  }
]

const router = useRouter();
const route = useRoute();
const propData = JSON.parse(route.params.data);
const djryxxList: any = ref(null);
const value : any = ref([]);
const delDialog : any = ref(false);
const delsuces : any = ref(false);
const xzlx : any = ref(null);
const showjkmsg = ref(false);
const jktext = ref("");
const yzcsvisibel = ref(false);
const yzcstext = ref("");

const onChange = (idx: number, context: { e: Event }, index: number) => {
  
  const existingIndex = value.value.findIndex(item => item.index === index && item.idx === idx);
  if (existingIndex > -1) {
    // 如果已经保存，则去掉
    value.value.splice(existingIndex, 1);
  } else {
    // 否则保存
    value.value.push({ index, idx });
  }
};

const delConfirm = () => {
  value.value = [];
  getSbdjry();
}

const onConfirm = () => {
  let xhList = [];
  for (const item of value.value) {
    const targetObject = djryxxList.value[item.index];
    if (targetObject && targetObject.ryxxList && targetObject.ryxxList[item.idx]) {
      xhList.push(targetObject.ryxxList[item.idx].xh);
    }
  }
  var data = getReqInfo("HB.QT.GRSBZS.DZSWJ1CX.DAJIAODEL",{"xh":xhList , "xzlx":xzlx.value});
  const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));

  const dataval = {
    json:decryptedData,
    a:"138589469db65ee29e1acb7a8c43087f"
  }
  httpRequest.post('',dataval).then((res)=>{
    var resData = JSON.parse(sm4Util.decryptData_ECB(res));
    console.log(resData)
    if(resData.head.rtn_msg.code == "000"){
      delsuces.value = true;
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

const delet = () => {
  if(value.value.length == 0){
    Toast("请选择至少一个代缴人删除");
    return;
  }
  delDialog.value = true;
}

const add = () => {
  let obj = {
    xzlx : xzlx.value
  }
  router.push({ name: 'adddjr', params: { data: JSON.stringify(obj) }});
}

const next = () => {
  // 在这里可以处理下一步的逻辑
  if (value.value.length == 0) {
		Toast('请选择代缴人')
		return
	}
  if (value.value.length > 1) {
		Toast('代缴人同时只能选中一个')
		return
	}
  if (propData.djlj == '2') {
    let obj = {
      type:"dj",
      item:djryxxList.value[value.value[0].index].ryxxList[value.value[0].idx]
    }
    router.push({ name: 'cxjmyljf', params: { data: JSON.stringify(obj) }});
		// pageUtils.openNewWindow('/buss/a1zrr/cxyl/cxyl/cxyl.html', {
		// 	'item': item
		// })
	} else if (propData.djlj == '1') {
    let obj = {
      type:"dj",
      item:djryxxList.value[value.value[0].index].ryxxList[value.value[0].idx]
    }
    router.push({ name: 'cxjmybjf', params: { data: JSON.stringify(obj) }});
		// pageUtils.openNewWindow('/buss/a1zrr/cxyb/cxyb/cxybhd.html', {
		// 	'item': item
		// })
	} else if (propData.djlj == '3') {
    let obj = {
      type:"dj",
      item:djryxxList.value[value.value[0].index].ryxxList[value.value[0].idx]
    }
    router.push({ name: 'lhjydj', params: { data: JSON.stringify(obj) }});
		// pageUtils.openNewWindow('/buss/a1zrr/sbf/grsb/grsbhdxx.html', {
		// 	'item': item
		// })
	}
};

onMounted(async () => {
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
      }
    } catch (error) {
      console.error('获取 token 出错：', error);
    }
  if(propData.djlj == "3"){
    xzlx.value = "02";
  }else{
    xzlx.value = "01";
  }
  getSbdjry();
});

// watch(() => router,newRoute=> {
//  console.log(newRoute, '234');
//  console.log(newRoute.options.history.state.back, '上一页面路由');
// },{immediate: true,deep:true})

</script>

<template>
  <div class="out">
    <div class="gnbtn">
      <div class="gndiv" @click="add">
        <img class="img" src="../../assets/add.png" alt="">
        <span>添加代缴人员</span>
      </div>
      <t-divider layout="vertical" />
      <div class="gndiv" @click="delet">
        <img class="img" src="../../assets/delete.png" alt="">
        <span>删除代缴人员</span>
      </div>
    </div>
    <t-list v-for="(item, index) in djryxxList" :key="index" class="djryxxList">
      <div class="lxTitle">
        <b></b>{{ item.gxbqmc }}
      </div>
      <t-checkbox-group v-model:value="value">
        <div align="middle" v-for="(element, idx) in item.ryxxList" :key="idx"
                :class="`card ${checkValues(index,idx) ? 'card--active' : ''}`" @click="(e) => onChange(idx, e, index)">
          <Icon name="check" class="card__icon" :aria-hidden="true"/>
          <t-checkbox :value="idx" icon="none" borderless/>
          <div class="cellbody">
            <div class="pcell">
              <span class="cell">姓名：</span>
              <span class="cell">{{ element.bdjxm }}</span>
            </div>
            <div class="pcell">
              <span class="cell">证件号码：</span>
              <span class="cell">{{ element.bdjzjhm }}</span>
            </div>
          </div>
        </div>
      </t-checkbox-group>
    </t-list>
    <div class="row">
      <!-- <div class="addordelet">
        <t-button class="adbtn" size="large" theme="primary" @click="add">增加</t-button>
        <t-button class="adbtn" size="large" theme="primary" @click="delet">删除</t-button>
      </div> -->
      <div class="tbtndiv">
         <t-button  class="tbtn" size="large"  shape="round" block @click="next">下一步</t-button>
      </div>
    </div>
    <t-dialog
      v-model:visible="delDialog"
      close-on-overlay-click
      content="是否要删除"
      cancel-btn="取消"
      confirm-btn="确认"
      @confirm="onConfirm"
    >
    </t-dialog>
    <t-dialog
      v-model:visible="delsuces"
      content="删除成功"
      confirm-btn="确定"
      @confirm="delConfirm"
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
.out{
  min-height: 100%;
  padding-top: 2.5rem;
  padding-bottom: 4.5rem;
}
.row{
  width: 100%;
  position: fixed;
  bottom: 0;
  left: 0;
  z-index: 12;
  padding: 1rem 0;
  background-color: #fff;
}

.djryxxList{
  padding: 10px;
}

.cellbody {
  width: 100%;
  background-color: #fff;
}

.pcell {
  display: flex;
  /* align-items: center; */
  justify-content: space-between;
  padding: 0.6rem;
}

.card {
  display: flex;
  position: relative;
  border-radius: 6px;
  overflow: hidden;
  box-sizing: border-box;
  border: 1.5px solid #eee;
  margin-bottom: 0.3rem;
  box-shadow: 2px 2px 5px 3px #eee;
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

.addordelet{
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-around;
  margin: 10px 0;
}
.adbtn{
  width: 45%;
}
.tonext{
  display: flex;
  justify-content: center;
}
.nextbtn{
  width: 95%;
}
.gnbtn{
  width: 100%;
  display: flex;
  justify-content: space-around;
  padding: 10px 0;
  position: fixed;
  top: 0;
  left: 0;
  background: #fff;
  z-index: 10;
}
.gndiv{
  display: flex;
  align-items: center;
}
.img{
  width: 1.5rem;
  height: 1.5rem;
  padding-right: 0.3rem;
}
</style>