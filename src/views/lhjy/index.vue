<script setup lang="ts">
import { onMounted, ref, reactive } from 'vue';
import { sm4Util  } from '../../utils/sm4.js';
import { Toast } from 'tdesign-mobile-vue';
import { default as SMGNativeJS } from '../../utils/gt4native.js'
import httpRequest from '../../utils/http';
import { Icon } from 'tdesign-icons-vue-next';
import { getReqInfo,getToken } from '../../utils/common.js';
import { useRouter,useRoute } from 'vue-router';

  const getCxjmHd = () => {
    var data = getReqInfo("HB.CX.GRSBZS.DZSWJ1CZ.LHJYCSH",{})

  const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));

  const dataval = {
    json:decryptedData,
    a:"138589469db65ee29e1acb7a8c43087f"
  }
  httpRequest.post('',dataval).then((res)=>{
    var resData = JSON.parse(sm4Util.decryptData_ECB(res));
    console.log(resData)
    if(resData.head.rtn_msg.code == "000"){
      jfxzOptions.value = resData.body.zsxm.map((item)=>({
        label:item.text,
        value:item.value
      }));
    }else if(resData.head.rtn_msg.code == "999" || resData.head.rtn_msg.Code == "999"){
            //如果超时,提示超时，弹框关闭页面回首页
            yzcstext.value = resData.head.rtn_msg.message || resData.head.rtn_msg.Message;
            yzcsvisibel.value = true;
        }else{
      if(resData.head.rtn_msg.reason){
          jktext.value = resData.head.rtn_msg.reason;
          showjkmsg.value = true;
        }else{
          jktext.value = resData.head.rtn_msg.message;
          showjkmsg.value = true;
        }
    }
    // jk(resData.body.bussinessid)
  })
  }

  //获取缴费年度
  const getJfnd = () => {
    var data = getReqInfo("HB.QT.MDZSWJ.DZSWJ1CZ.LHJYCXJFLX",{"zsxmDm":jfxzValue.value});

    const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));

    const dataval = {
      json:decryptedData,
      a:"138589469db65ee29e1acb7a8c43087f"
    }
    httpRequest.post('',dataval).then((res)=>{
      var resData = JSON.parse(sm4Util.decryptData_ECB(res));
      console.log(resData)
      if(resData.head.rtn_msg.code == "000"){
        jfndOptions.value = resData.body.jflxBodies.map((item)=>({
        label:item.lxdm,
        value:item.lxmc
      }));
        jfnd.value = resData.body.jflxBodies[0].lxdm;
        jfndValue.value = resData.body.jflxBodies[0].lxmc;
        getNewCbxx()
      }else if(resData.head.rtn_msg.code == "999" || resData.head.rtn_msg.Code == "999"){
            //如果超时,提示超时，弹框关闭页面回首页
            yzcstext.value = resData.head.rtn_msg.message || resData.head.rtn_msg.Message;
            yzcsvisibel.value = true;
        }else{
        if(resData.head.rtn_msg.reason){
          jktext.value = resData.head.rtn_msg.reason;
          showjkmsg.value = true;
        }else{
          jktext.value = resData.head.rtn_msg.message;
          showjkmsg.value = true;
        }
      }
      // jk(resData.body.bussinessid)
    })
  }

  //获取参保登记信息
  const getNewCbxx = () => {
    var obj = {"zsxmdm":jfxzValue.value,"lxdm":jfndValue.value};
    console.log(propData.item)
    if(propData.type == "dj"){
      obj["xm"] = propData.item.bdjxm;
      obj["zjhm"] = propData.item.bdjzjhm;
      obj["zjlx"] = propData.item.bdjzjlxDm;
    }else{
     obj["xm"] = dlInfo.value.nsrmc;
      obj["zjhm"] = dlInfo.value.nsrsbh;
      obj["zjlx"] = dlInfo.value.sfzjlx;
    }
    var data = getReqInfo("HB.QT.MDZSWJ.DZSWJ1CZ.CXSBDJXX",obj);

    const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));

    const dataval = {
      json:decryptedData,
      a:"138589469db65ee29e1acb7a8c43087f"
    }
    httpRequest.post('',dataval).then((res)=>{
      var resData = JSON.parse(sm4Util.decryptData_ECB(res));
      console.log(resData)
      if(resData.head.rtn_msg.code == "000"){
        if(resData.body.grcbxxList.length == 0){
          Toast("暂无参保信息")
        };
        cbxxzsbz.value = '1';
        cbxxList.value = resData.body.grcbxxList;
        grinfo.value = resData.body.grinfo;
        uuid.value = cbxxList.value[0].uuid;
      }else if(resData.head.rtn_msg.code == "999" || resData.head.rtn_msg.Code == "999"){
            //如果超时,提示超时，弹框关闭页面回首页
            yzcstext.value = resData.head.rtn_msg.message || resData.head.rtn_msg.Message;
            yzcsvisibel.value = true;
        }else{
        if(resData.head.rtn_msg.reason){
          jktext.value = resData.head.rtn_msg.reason;
          showjkmsg.value = true;
        }else{
          jktext.value = resData.head.rtn_msg.message;
          showjkmsg.value = true;
        }
      }
      // jk(resData.body.bussinessid)
    })
  }

  //
  const gethdcbxx = (rybh:any,sbjbjgdm:any) => {
    var qddm = "hdjf";
    var obj = {"zsxmdm":jfxzValue.value,"qddm":qddm,"xh":xh.value}
    if(propData.type == "dj"){
      obj["xm"] = propData.item.bdjxm;
      obj["zjhm"] = propData.item.bdjzjhm;
      obj["zjlx"] = propData.item.bdjzjlxDm;
    }else{
      obj["xm"] = dlInfo.value.nsrmc;
      obj["zjhm"] = dlInfo.value.nsrsbh;
      obj["zjlx"] = dlInfo.value.sfzjlx;
    }
    if(rybh && sbjbjgdm){
      qddm = "dqndjf";
      obj['rybh'] = rybh;
      obj['sbjbjgdm'] = sbjbjgdm;
    }
    var data = getReqInfo("HB.QT.MDZSWJ.DZSWJ1CZ.LHJYCXHDDJCB",obj);

    const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));

    const dataval = {
      json:decryptedData,
      a:"138589469db65ee29e1acb7a8c43087f"
    }
    httpRequest.post('',dataval).then((res)=>{
      var resData = JSON.parse(sm4Util.decryptData_ECB(res));
      console.log(resData)
      if(resData.head.rtn_msg.code == "000"){
        cbxxzsbz.value = '2';
        cbxxList.value = resData.body.grcbxxList;
        grinfo.value = resData.body.grinfo;
        uuid.value = cbxxList.value[0].uuid;
        if(rybh && sbjbjgdm){
					uuid.value = resData.body.grcbxxList[0].uuid;
				}
      }else if(resData.head.rtn_msg.code == "999" || resData.head.rtn_msg.Code == "999"){
            //如果超时,提示超时，弹框关闭页面回首页
            yzcstext.value = resData.head.rtn_msg.message || resData.head.rtn_msg.Message;
            yzcsvisibel.value = true;
        }else{
        if(resData.head.rtn_msg.reason){
          jktext.value = resData.head.rtn_msg.reason;
          showjkmsg.value = true;
        }else{
          jktext.value = resData.head.rtn_msg.message;
          showjkmsg.value = true;
        }
      }
      // jk(resData.body.bussinessid)
    })
  }

  //判断有没有核定单
  const sfyHdd = () => {
    let cbxxArr = []
		cbxxList.value.forEach(item => {
			if(item.uuid == uuid.value){
				cbxxArr.push(item);
			}
		})
    let obj = {"zsxmdm":jfxzValue.value,"xm":dlInfo.value.nsrmc,"zjhm":dlInfo.value.nsrsbh,"zjlx":dlInfo.value.sfzjlx,"rybh":cbxxArr[0].sbbm,"tcqdm":cbxxArr[0].tcqbm};
    // let obj = {"zsxmdm":jfxzValue.value,"xm":"刘胜","zjhm":"420104199603242413","zjlx":"201","rybh":cbxxArr[0].sbbm,"tcqdm":cbxxArr[0].tcqbm};
    if(propData.type == "dj"){
      obj["xh"] = xh.value
    }
    var data = getReqInfo("HB.QT.MDZSWJ.DZSWJ1CZ.LHJYCXHDTQ",obj);
    const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));

    const dataval = {
      json:decryptedData,
      a:"138589469db65ee29e1acb7a8c43087f"
    }
    httpRequest.post('',dataval).then((res)=>{
      var resData = JSON.parse(sm4Util.decryptData_ECB(res));
      console.log(resData)
      if(resData.head.rtn_msg.code == "000"){
        if(jfndValue.value == "lhjy998" && resData.body.hdbz == "Y"){
						Toast(resData.body.hdmessage)
						for(var i = 0;i<jfndOptions.value.length;i++){
						    if(jfndOptions.value[i].lxmc == "lhjy005"){
						      jfnd.value = jfndOptions.value[i].lxdm;
						    }
						}
						jfndValue.value = "lhjy005";
						uuid.value = "";
						gethdcbxx(resData.body.lhjyGzHdtqinfos[0].rybh,resData.body.lhjyGzHdtqinfos[0].sbjbjgdm)
				}else if(jfndValue.value == "lhjy999" && jfndValue.value == "Y"){
						Toast(resData.body.hdmessage)
						for(var i = 0;i<jfndOptions.value.length;i++){
						    if(jfndOptions.value[i].lxmc == "lhjy004"){
						        jfnd.value = jfndOptions.value[i].lxdm;
						    }
						}
						jfndValue.value = "lhjy004";
						uuid.value = "";
						gethdcbxx(resData.body.lhjyGzHdtqinfos[0].rybh,resData.body.lhjyGzHdtqinfos[0].sbjbjgdm)
				}else if((jfndValue.value == "lhjy004" || jfndValue.value == "lhjy005") && resData.body.hdbz == "N"){
					Toast(resData.body.hdmessage)
				}else{
						//带参跳转新灵活核定缴款页面
						let xzobj = {
							xzlx:jfxz.value,
							xzlxValue:jfxzValue.value
						}
						let cbxxArr = []
						cbxxList.value.forEach(item => {
							if(item.uuid == uuid.value){
								cbxxArr.push(item);
							}
						})
						if(jfndValue.value == "lhjy998" || jfndValue.value == "lhjy999" || jfndValue.value == "lhjy997"){
							if(!cbxxArr[0].zcndyf || cbxxArr[0].zcndyf.length == 0){
							        Toast(cbxxArr[0].zcndyfMessage);
							        return;
							    }
						}
            const obj = {
                jfndVal:jfndValue.value,
                newCbxxArr:cbxxArr,
                xzobj:xzobj,
                newInfo:grinfo.value,
                item:propData.item,
                type:propData.type
             }
						 router.push({ name: 'lhjyjf', params: { data: JSON.stringify(obj) } });
					}
      }else if(resData.head.rtn_msg.code == "999" || resData.head.rtn_msg.Code == "999"){
            //如果超时,提示超时，弹框关闭页面回首页
            yzcstext.value = resData.head.rtn_msg.message || resData.head.rtn_msg.Message;
            yzcsvisibel.value = true;
        }else{
        if(resData.head.rtn_msg.reason){
          jktext.value = resData.head.rtn_msg.reason;
          showjkmsg.value = true;
        }else{
          jktext.value = resData.head.rtn_msg.message;
          showjkmsg.value = true;
        }
      }
    })
  }


  //缴款
  const next = () => {
    if(jfndValue.value == "lhjy998" || jfndValue.value == "lhjy999" || jfndValue.value == "lhjy997"){
      sfyHdd();
    }else{
      //跳转缴费页面
      //带参跳转新灵活核定缴款页面
						let xzobj = {
							xzlx:jfxz.value,
							xzlxValue:jfxzValue.value
						}
						let cbxxArr = []
						cbxxList.value.forEach(item => {
							if(item.uuid == uuid.value){
								cbxxArr.push(item);
							}
						})
						if(jfndValue.value == "lhjy998" || jfndValue.value == "lhjy999" || jfndValue.value == "lhjy997"){
							if(!cbxxArr[0].zcndyf || cbxxArr[0].zcndyf.length == 0){
							        Toast(cbxxArr[0].zcndyfMessage);
							        return;
							    }
						}
            const obj = {
                jfndVal:jfndValue.value,
                newCbxxArr:cbxxArr,
                xzobj:xzobj,
                newInfo:grinfo.value,
                item:propData.item,
                type:propData.type
             }
						 router.push({ name: 'lhjyjf', params: { data: JSON.stringify(obj) } });
    }
  }

  const router = useRouter();
  const route = useRoute();
  const propData = JSON.parse(route.params.data);
  const xh : any = ref(null);
  const xm : any = ref(null);
  const zjhm : any = ref(null);
  const ybxxList : any = ref(null);
  const jfxz : any = ref("请选择险种");
  const jfxzValue : any = ref(null);
  const jfnd :any = ref(null);
  const jfndValue : any = ref(null);
  const cbxxList : any = ref([]);
  const grinfo : any = ref(null);
  //判断核定单缴费还是社保年度缴费，前端参保信息展示开关
  const cbxxzsbz : any = ref("1");
  const radio : any = ref(0);
  const uuid : any = ref("");
  const cbxxArr : any = ref([]);
  const loading = ref(false);
  const dlInfo : any = ref({});
  const showjkmsg = ref(false);
  const jktext = ref("");
  const yzcsvisibel = ref(false);
  const yzcstext = ref("");

  const jfxzState = reactive({
    show: false,
    jfxzData: [],
  });
  const jfndState = reactive({
    show: false,
    jfndData: [],
  });


  const jfxzOptions = ref([]);
  const jfndOptions = ref([]);

  const yzcsConfirm = () => {
    let params = "gt4://taxapp/home/open"
    SMGNativeJS.commonuseTypes.nativeRouter(params,(type:any, result:any, error:any) => {})
  }

  const jfxzConfirm = (val: string[], context: number[]) => {
    jfxzState.show = false;
    jfxz.value = context.label[0];
    jfxzValue.value = val[0];
    getJfnd()
    if(jfxzValue.value == "10201"){
      getLhcfxx();
    }
  };
  
  const jfndConfirm = (val: string[], context: number[]) => {
    jfndState.show = false;
    jfnd.value = context.label[0];
    jfndValue.value = val[0];
    if(jfndValue.value == "lhjy998" || jfndValue.value == "lhjy999" || jfndValue.value == "lhjy997"){
      getNewCbxx()
    }else if(jfndValue.value == "lhjy004" || jfndValue.value == "lhjy005"){
      gethdcbxx(null,null)
    }
  };

  const onChange = (value: any, context: { e: Event }) => {
    radio.value = value;
    uuid.value = cbxxList.value[value].uuid;
  };

   const getLhcfxx = () => {
         let obj = {
            // "zjhm":"42102219941110062X",
			      // "xm":"周敏",
			      // "zjlx":"201",
			      // "djxh":"20124200920055298995"
			      "djxh":dlInfo.value.djxh
         }
         if(propData.type == "dj"){
            obj["xm"] = propData.item.bdjxm;
            obj["zjhm"] = propData.item.bdjzjhm;
            obj["zjlx"] = propData.item.bdjzjlxDm;
          }else{
           obj["xm"] = dlInfo.value.nsrmc;
            obj["zjhm"] = dlInfo.value.nsrsbh;
            obj["zjlx"] = dlInfo.value.sfzjlx;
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
                  jktext.value = resData.body.wxts;
                  showjkmsg.value = true;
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


  onMounted(async ()=>{
     try {
      dlInfo.value = await getToken();
      if(dlInfo.value.ok == "N"){
        if(dlInfo.value.code == "999"){
          yzcstext.value = dlInfo.value.msg;
          yzcsvisibel.value = true;
        }else{
          jktext.value = dlInfo.value.msg;
          showjkmsg.value = true;
        }
      }else{
        if(propData.type == "dj"){
          xm.value = propData.item.bdjxm;
          zjhm.value = propData.item.bdjzjhm;
          xh.value = propData.item.xh;
        }else{
          xm.value = dlInfo.value.nsrmc;
          zjhm.value = dlInfo.value.nsrsbh;
        }
      }
    } catch (error) {
      console.error('获取 token 出错：', error);
    }
    getCxjmHd();
  })
</script>

<template>
  <div>
    <div class="list">
      <t-list>
      <div class="lxTitle">
        <b></b>灵活就业人员社保自主择档申报信息
      </div>
      <t-cell align="middle" arrow @click="jfxzState.show = true">
        <span>缴费险种：</span>
        <span>{{ jfxz }}</span>
      </t-cell>
    </t-list>
    <t-list v-if="jfxzValue">
      <div class="lxTitle">
        <b></b>基本信息
      </div>
      <t-cell align="middle">
        <span>姓名：</span>
        <span>{{ xm }}</span>
      </t-cell>
      <t-cell align="middle">
        <span>证件号码：</span>
        <span>{{ zjhm }}</span>
      </t-cell>
      <t-cell align="middle" arrow @click="jfndState.show = true">
        <span>缴费年度：</span>
        <span>{{ jfnd }}</span>
      </t-cell>
    </t-list>
    <t-list class="cbxxlist" v-if="cbxxList.length > 0">
      <div class="lxTitle">
        <b></b>参保信息
      </div>
       <t-list>
        <t-radio-group :value="radio" @change="onChange">
            <div align="middle"  v-for="(item,index) in cbxxList" :key="index" :class="`card ${radio == index ? 'card--active' : ''}`">
              <Icon v-if="radio == index" name="check" class="card__icon" />
              <t-radio :value="index" icon="none" borderless />
              <div class="cellbody">
                <div class="pcell" v-if="cbxxzsbz == '2'">
                  <span class="cell">人员编号：</span>
                  <span class="celllast">{{ item.sbbm }}</span>
                </div>
                <div class="pcell">
                  <span class="cell">社保经办机构：</span>
                  <span class="celllast">{{ item.sbjbjgmc }}</span>
                </div>
                <div class="pcell" v-if="cbxxzsbz == '1'">
                  <span class="cell">参保有效期：</span>
                  <span class="celllast">{{ item.cbyxq }}</span>
                </div>
              </div>
            </div>
        </t-radio-group>
      </t-list>
    </t-list>
    <div class="row" v-if="cbxxList.length > 0">
      <t-button size="large" theme="primary" block @click="next">下一步</t-button>
    </div>
    </div>
    <t-popup v-model="jfxzState.show" placement="bottom">
      <t-picker
        v-model="jfxzState.jfxzData"
        :columns="jfxzOptions"
        @confirm="jfxzConfirm"
        @cancel="jfxzState.show = false"
      >
        <template #option="item">{{ item.label }}</template></t-picker
      >
    </t-popup>
    <t-popup v-model="jfndState.show" placement="bottom">
      <t-picker
        v-model="jfndState.jfndData"
        :columns="jfndOptions"
        @confirm="jfndConfirm"
        @cancel="jfndState.show = false"
      >
        <template #option="item">{{ item.label }}</template></t-picker
      >
    </t-popup>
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
    <div class="wxts">
				<p>温馨提示:</p>
				<p>
					1.养老保险档次金额,依据当地人力资源与社会保障部门公布为准。
				</p>
				<p>
					2.社保年度：社保年度为每年的7月份至次年6月份为一个社会保障缴费年度。
				</p>
				<p v-show="jfxzValue == '10201'">
					3.根据社保费缓缴政策规定，允许参保人员在2024年6月30日前缴纳属期为2022年7月至2023年6月的"灵活就业人员养老保险"社保费。
				</p>
			</div>
  </div>
</template>

<style scoped>
  .row{
    margin-top: 20px;
  }

.list{
  padding: 10px;
  background-color: #fff;
}

.cbxxlist{
  padding: 10px;
}

.cellbody {
  width: 100%;
}

.pcell {
  display: flex;
  /* align-items: center; */
  justify-content: space-between;
  padding: 0.6rem;
}

.cell{
  width: 40%;
  margin-right: 0.2rem;
}

.celllast{
  flex: 1;
}

.card {
  display: flex;
  position: relative;
  border-radius: 6px;
  overflow: hidden;
  box-sizing: border-box;
  border: 1.5px solid #fff;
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
  border: 1.5rem solid #0052d9;
  border-bottom-color: transparent;
  border-right-color: transparent;
}

.card__icon {
  display: block;
  color: #fff;
  position: absolute;
  left: 0.2rem;
  top: 0;
  z-index: 10;
  font-size: 1.5rem;
}

.t-radio--block{
  padding: var(--td-radio-vertical-padding, 8px);
}

.wxts{
  padding: 10px;
}
</style>
