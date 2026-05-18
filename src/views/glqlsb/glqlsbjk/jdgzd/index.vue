<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { sm4Util  } from '../../../../utils/smt4.js';
import { getReqInfo,getToken } from '../../../../utils/common.js'
import { default as SMGNativeJS } from '../../../../utils/gt4native.js'
import { Toast } from 'tdesign-mobile-vue';
import fkhcjdhttpRequestb from '../../../../utils/fkhcjdhttps';
import { useRouter } from 'vue-router';


const radio = ref('');   
const ydryList = ref([
  { id: 1, name: '' },
  { id: 2, name: '' }
])
const xzqhList = ref([
    {label:"",value:""},
    {label:"",value:""}
]);
const qxxzqhList = ref([
    {label:"",value:""},
    {label:"",value:""}
])
const dsvisible = ref(false);
const dsval = ref([]);
const dsText = ref("请选择");
const dsValue = ref("");
const qxvisible = ref(false);
const qxval = ref([]);
const qxText = ref("请选择");
const qxValue = ref("");
const qymc = ref("");
const nsrsbh = ref("");
const lxr = ref("");
const lxfs = ref("");
const ztpj = ref("");
const pj1 = ref("");
const pj2 = ref("");
const pj3 = ref("");
const pj4 = ref("");
const pj5 = ref("");
const pj6 = ref("");
const pj7 = ref("");
const pj8 = ref("");
const pj9 = ref("");
const pj10 = ref("");
const pj11 = ref("");
const pj12 = ref("");
const qtjy = ref("");
const image = ref("");
const key = ref("");
const yzm = ref("");
const sftj = ref(false)

// 添加核查人员
const addYdry = () => {
  if (ydryList.value.length >= 5) {
    Toast({
      message: '最多只能添加5条核查人员'
    })
    return
  }
  
  const newId = ydryList.value.length + 1
  ydryList.value.push({ 
    id: newId, 
    name: '' 
  })
}

// 删除核查人员
const removeYdry = () => {
  if (ydryList.value.length <= 1) {
    Toast({
      message: '最少要保留1条核查人员',
    })
    return
  }
  
  ydryList.value.pop()
}

const getXzqh = (dm:string) => {
    let obj = {
        oToken:`${Math.random()}`,
        xzqhdm:dm
    }
    var data = getReqInfo("HB.DZSWJ.FKHCJD.GETXZQH",obj); 
    const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
    const dataval = {
      json:decryptedData,
      method : 'ehboToken',
    }  
    fkhcjdhttpRequestb.post('',dataval).then((res)=>{
        var resData = JSON.parse(sm4Util.decryptData_ECB(res.mmdata));
        console.log(JSON.stringify(resData))
        if(resData.head.rtn_msg.code === "000"){
            if(dm == ""){
                xzqhList.value = resData.body.map((item:any) => ({
                    label:item.text,
                    value:item.value
                }));
            }else{
               qxxzqhList.value = resData.body.map((item:any) => ({
                    label:item.text,
                    value:item.value
                })); 
            }
        }else{
            Toast(resData.head.rtn_msg.reason || resData.head.rtn_msg.message)
        }
    })
}

const ondsConfirm = (val: string[], context: number[]) => {
    dsvisible.value = false;
    dsText.value = context.label[0];
    dsValue.value = val[0];
    qxText.value = "请选择";
    qxValue.value = "";
    getXzqh(val[0])
}

const onqxConfirm = (val: string[], context: number[]) => {
    qxvisible.value = false;
    qxText.value = context.label[0];
    qxValue.value = val[0];
}

const chooseDs = () => {
    dsvisible.value = true;
}

const chooseQx = () => {
    if(dsValue.value == ""){
        Toast("请先选择所属地市")
        return;
    }
    qxvisible.value = true;
}

const prepareSubmitData = () => {
  // 提取有效的核查人员
  const ydryNames = ydryList.value
    .filter(item => item.name?.trim())
    .map(item => item.name.trim())
    .join(',');
  
  // 构建提交数据对象
    var paramsData = {
    oToken:`${Math.random()}`,
    nsrmc: qymc.value.trim(),
    nsrsbh: nsrsbh.value.trim(),
    lxr: lxr.value.trim(),
    lxfs: lxfs.value.trim(),
    ssds: dsValue.value,
    ssqx: qxValue.value,
    ydry: ydryNames,
    ztpj: ztpj.value,
    pj1: pj1.value,
    pj2: pj2.value,
    pj3: pj3.value,
    pj4: pj4.value,
    pj5: pj5.value,
    pj6: pj6.value,
    pj7: pj7.value,
    pj8: pj8.value,
    pj9: pj9.value,
    pj10: pj10.value,
    pj11: pj11.value,
    pj12: pj12.value,
    qtjy: qtjy.value?.trim(),
    yzm:yzm.value,
    key:key.value
  };

  if (pj12.value === 'Y') {
    paramsData.qtjy = qtjy.value?.trim();
  }

  return paramsData;
}

const tj = async () => {
    // 1. 执行校验
    
  const validationResult = validateForm();
  
  if (!validationResult.isValid) {
    Toast({
      message: validationResult.message,
    });
    return;
  }

  queryPd(nsrsbh.value)

}

const reset = () => {
    ydryList.value = [
      { id: 1, name: '' },
      { id: 2, name: '' }
    ];
    dsvisible.value = false;
    dsval.value = [];
    dsText.value = "请选择";
    dsValue.value = "";
    qxvisible.value = false;
    qxval.value = [];
    qxText.value = "请选择";
    qxValue.value = "";
    qymc.value = "";
    nsrsbh.value = "";
    lxr.value = "";
    lxfs.value = "";
    ztpj.value = "";
    pj1.value= "";
    pj2.value= "";
    pj3.value= "";
    pj4.value= "";
    pj5.value= "";
    pj6.value= "";
    pj7.value= "";
    pj8.value= "";
    pj9.value= "";
    pj10.value = "";
    pj11.value = "";
    pj12.value = "";
    qtjy.value = "";
    yzm.value = "";
    getYzm();
}

// 表单校验函数
const validateForm = () => {
  // 基本字段校验
  if (!qymc.value?.trim()) {
    return { isValid: false, message: '请填写企业名称' };
  }
  
  if (!nsrsbh.value?.trim()) {
    return { isValid: false, message: '请填写纳税人识别号' };
  }

  if (nsrsbh.value?.length < 8) {
    return { isValid: false, message: '纳税人识别号不能小于八位字符' };
  }
  
  if (!lxr.value?.trim()) {
    return { isValid: false, message: '请填写联系人姓名' };
  }

  if (!lxfs.value?.trim()) {
    return { isValid: false, message: '请填写联系方式' };
  }
  
  if (!dsValue.value) {
    return { isValid: false, message: '请选择所属地市' };
  }
  
  if (!qxValue.value) {
    return { isValid: false, message: '请选择所属县区' };
  }

  if (!yzm.value) {
    return { isValid: false, message: '请输入验证码' };
  }
  
  // 核查人员校验
  const validYdry = ydryList.value.filter(item => item.name?.trim());
  if (validYdry.length < 1) {
    return { isValid: false, message: '请至少填写1条有效的核查人员姓名' };
  }
  
  // 校验是否所有必须的核查人员都填写了
  for (let i = 0; i < ydryList.value.length; i++) {
    if (!ydryList.value[i].name?.trim()) {
      return { isValid: false, message: `请填写核查人员${i + 1}姓名` };
    }
  }
  
  // 单选按钮校验
  const requiredRadioFields = [
    { value: ztpj.value, name: '核查人员税务检查规范度总体评价' },
    { value: pj1.value, name: '若涉及实地核查，是否出示应对通知单、检查通知书、检查证' },
    { value: pj2.value, name: '若涉及实地核查、询问，是否由两人及以上开展调查、询问' },
    { value: pj3.value, name: '对涉及补税事项，是否有明确的政策法规依据' },
    { value: pj4.value, name: '是否存在无正当理由重复要求提供涉税资料' },
    { value: pj5.value, name: '核查人员是否索取或收受你单位赠送的礼金、礼品、消费卡、有价证券、股权（股份）、其他金融产品等财物' },
    { value: pj6.value, name: '核查人员是否接受你单位宴请、旅游、健身、娱乐等活动安排，或借用你单位钱款、车辆、住房等贵重物品，以及在你单位报销应由个人支付的各种费用' },
    { value: pj7.value, name: '核查人员是否干预或者插手企业经营活动，利用职权向你单位压价购买商品、赊欠货款、推销或搭车销售产品和服务' },
    { value: pj8.value, name: '核查人员是否参加你单位组织的各类庆典活动，或以提供税收政策咨询、纳税辅导等名义收取报酬' },
    { value: pj9.value, name: '核查人员是否为涉税专业服务机构及其从业人员介绍客户或者招揽业务提供帮助' },
    { value: pj10.value, name: '核查人员是否强制、指定或者变相强制、指定你单位接受特定涉税专业服务机构提供的涉税服务' },
    { value: pj11.value, name: '核查人员是否存在在你单位兼职、参股等行为' },
    { value: pj12.value, name: '是否有其他不廉洁、不合规行为及对税务部门的意见' }
  ];
  
  for (const field of requiredRadioFields) {
    if (!field.value) {
      return { isValid: false, message: `请选择${field.name}` };
    }
  }

  // 条件校验：如果pj12选择了"是"，则需要填写其他意见
  if (pj12.value === 'Y' && !qtjy.value?.trim()) {
    return { isValid: false, message: '请填写其他不廉洁、不合规行为及对税务部门的意见建议' };
  }
  
  return { isValid: true, message: '校验通过' };
}



const queryPd = (val : any) => {
    if(val.length < 15){
        Toast("纳税人识别号不得小于15位数！");
        return;
    }
    let obj = {
        oToken:`${Math.random()}`,
        nsrsbh:val
    }
    var data = getReqInfo("HB.DZSWJ.FKHCJD.CHECKNSR",obj); 
    const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
    const dataval = {
      json:decryptedData,
      method : 'ehboToken',
    }  
    fkhcjdhttpRequestb.post('',dataval).then((res)=>{
        var resData = JSON.parse(sm4Util.decryptData_ECB(res.mmdata));
        console.log(resData)
        if(resData.head.rtn_msg.code === "000"){
            if(resData.body.sfcz == "Y"){
                const submitData = prepareSubmitData();
                var data = getReqInfo("HB.DZSWJ.FKHCJD.SAVEGZD",submitData); 
                const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
                  const dataval = {
                    json:decryptedData,
                    method : 'ehboToken',
                  }  
                  fkhcjdhttpRequestb.post('',dataval).then((res)=>{
                      var resData = JSON.parse(sm4Util.decryptData_ECB(res.mmdata));
                      console.log(resData)
                      if(resData.head.rtn_msg.code === "000"){
                          reset();
                          Toast("提交成功！");
                          setTimeout(()=>{
                            sftj.value = true;
                          },500)
                      }else{
                        Toast(resData.head.rtn_msg.reason || resData.head.rtn_msg.message)
                          yzm.value = "";
                          setTimeout(()=>{
                            getYzm();
                          },500)
                      }
                  })
            }else{
                 Toast(resData.head.rtn_msg.reason || resData.head.rtn_msg.message);
                yzm.value = "";
                setTimeout(()=>{
                            getYzm();
                          },500)
            }
        }else{
            Toast(resData.head.rtn_msg.reason || resData.head.rtn_msg.message);
            yzm.value = "";
            setTimeout(()=>{
                            getYzm();
                          },500)
        }
    })
}

const getYzm = () => {
    var data = getReqInfo("HB.SB.MDZSWJ.DZSWJ.FSYZM.TXYZM",{ oToken:`${Math.random()}`}); 
    const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
      const dataval = {
        json:decryptedData,
        method : 'ehboToken',
      }  
      fkhcjdhttpRequestb.post('',dataval).then((res)=>{
          var resData = JSON.parse(sm4Util.decryptData_ECB(res.mmdata));
          console.log(resData)
          if(resData.head.rtn_msg.code === "000"){
              image.value = 'data:image/jpeg;base64,' + resData.body.base64Image;
              key.value = resData.body.key;
          }else{
              Toast(resData.head.rtn_msg.reason || resData.head.rtn_msg.message)
          }
      })
}

const jyNsr = () => {
    if(nsrsbh.value.length < 15){
        Toast("纳税人识别号不得小于15位数！");
        return;
    }
    let obj = {
        oToken:`${Math.random()}`,
        nsrsbh:nsrsbh.value
    }
    var data = getReqInfo("HB.DZSWJ.FKHCJD.CHECKNSR",obj); 
    const decryptedData = sm4Util.encryptData_ECB(JSON.stringify(data));    
    const dataval = {
      json:decryptedData,
      method : 'ehboToken',
    }  
    fkhcjdhttpRequestb.post('',dataval).then((res)=>{
        var resData = JSON.parse(sm4Util.decryptData_ECB(res.mmdata));
        if(resData.head.rtn_msg.code === "000"){
            if(resData.body.sfcz == "Y"){
                
            }else{
                
                Toast(resData.head.rtn_msg.reason || resData.head.rtn_msg.message);
            }
        }else{
            Toast(resData.head.rtn_msg.reason || resData.head.rtn_msg.message);
        }
    })
}

const czYzm = () => {
    getYzm()
}

onMounted(()=>{
    getXzqh("");
    getYzm();
})

</script>

<template>
  <div class="layui-fluid">
    <div v-if="sftj == false">
        <div class="layui-card">
        <div class="layui-card-body">
            <div class="title">
                国家税务总局湖北省税务局
                <br>
                风控核查监督告知单
            </div>
            <div class="layui-elem-quote layui-quote-nm">
                尊敬的纳税人缴费人：
                <br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;您好！
                <br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;感谢您长期以来对湖北税务局风控核查工作的关心和支持！为进一步畅通社会监督渠道，提高风控核查工作的严肃性、规范性，湖北税务局开通了“码上监督”渠道，可以通过微信、支付宝扫描“二维码”，对实施风控核查部门及其工作人员履行职责、规范执法、文明服务、遵纪守法等情况进行监督。对您反映的问题，我们将依规依纪处理，谢谢！
                <br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;您反映的情况将直接传递至市税务局，我们将对您反馈的情况进行保密。 
            </div>
        </div>
    </div>
    <div class="mid"></div>
    <div class="layui-card">
        <div class="layui-card-header"><span class="required-mark">*</span>统一社会信用代码：</div>
        <div class="layui-card-body layui-row layui-col-space10">
            <div class="layui-col-md12">
                <textarea id="nsrsbh" v-model="nsrsbh" name="nsrsbh" @blur="jyNsr" lay-verify="required" lay-filter="nsrsbh" placeholder="请输入" class="layui-textarea"></textarea>
            </div>
        </div>
    </div>
    <div class="layui-card">
        <div class="layui-card-header"><span class="required-mark">*</span>企业名称：</div>
        <div class="layui-card-body layui-row layui-col-space10">
            <div class="layui-col-md12">
                <textarea id="qymc" v-model="qymc"  name="qymc" lay-verify="required" lay-filter="qymc" placeholder="请输入" class="layui-textarea"></textarea>
            </div>
        </div>
    </div>
    <div class="layui-card">
        <div class="layui-card-header"><span class="required-mark">*</span>联系人姓名：</div>
        <div class="layui-card-body layui-row layui-col-space10">
            <div class="layui-col-md12">
                <textarea id="lxr" v-model="lxr" name="lxr" lay-verify="required" lay-filter="lxr" placeholder="请输入" class="layui-textarea"></textarea>
            </div>
        </div>
    </div>
    <div class="layui-card">
        <div class="layui-card-header"><span class="required-mark">*</span>联系人联系方式：</div>
        <div class="layui-card-body layui-row layui-col-space10">
            <div class="layui-col-md12">
                <textarea id="lxr" v-model="lxfs" name="lxfs" lay-verify="required" lay-filter="lxfs" placeholder="请输入" class="layui-textarea"></textarea>
            </div>
        </div>
    </div>
	<div class="layui-card layui-form">
		<div class="layui-card-header"><span class="required-mark">*</span>
		所属地市：
		</div>
        <div class="layui-card-body layui-row layui-col-space10" @click="chooseDs">
            <div class="layui-col-md12">
                <t-cell arrow :title="dsText" style="width:100%;margin:0;border: 1px solid #d9d9d9;padding: 4px 15px;border-radius: 4px;"/>
                 <t-popup v-model="dsvisible" placement="bottom">
                  <t-picker v-model="dsval" :columns="xzqhList" @confirm="ondsConfirm" @cancel="dsvisible = false" />
                </t-popup>
            </div>
        </div>
	</div>
	<div class="layui-card layui-form">
		<div class="layui-card-header"><span class="required-mark">*</span>
		所属县区：
		</div>
		<div class="layui-card-body layui-row layui-col-space10" @click="chooseQx">
            <div class="layui-col-md12">
                <t-cell arrow :title="qxText" style="width:100%;margin:0;border: 1px solid #d9d9d9;padding: 4px 15px;border-radius: 4px;"/>
                <t-popup v-model="qxvisible" placement="bottom">
                  <t-picker v-model="qxval" :columns="qxxzqhList" @confirm="onqxConfirm" @cancel="qxvisible = false" />
                </t-popup>
            </div>
        </div>
	</div>
    <!-- 动态核查人员列表 -->
    <div v-for="(item, index) in ydryList" :key="item.id" class="layui-card">
        <div class="layui-card-header">
            <span class="required-mark">*</span>核查人员{{ index + 1 }}姓名：
        </div>
        <div class="layui-card-body layui-row layui-col-space10">
            <div class="layui-col-md12">
                <textarea 
                    v-model="item.name" 
                    :placeholder="`请输入核查人员${index + 1}姓名`" 
                    class="layui-textarea"
                ></textarea>
            </div>
        </div>
    </div>
    <div class="layui-form-item" style="margin:15px">
             
	         <button  id='add-btn' class="layui-btn" @click="addYdry"><t-icon name="user-add" />添加核查人员</button>
	         <button  id='remove-btn' class="layui-btn layui-btn-danger" @click="removeYdry"><t-icon name="delete" />减少核查人员</button>
         </div>
		<div class="layui-card layui-form">
            <div class="layui-card-header"><span class="required-mark">*</span>核查人员税务检查规范度总体评价</div>
            <div class="layui-card-body layui-row layui-col-space10">
                <div class="layui-col-md12">
                     <t-radio-group :default-value="radio" class="radio" v-model="ztpj">
                      <t-radio name="ztpj" value="A" label="好" />
                      <t-radio name="ztpj" value="B" label="一般" />
                      <t-radio name="ztpj" value="C" label="差" />
                    </t-radio-group>
                </div>
            </div>
        </div> 
        
        <div class="layui-card layui-form">
        	<b>核查人员在开展税务检查过程中是否存在以下行为（请在对应栏目中勾选）：</b>
            <div class="layui-card-header"><span class="required-mark">*</span>1、若涉及实地核查，是否出示应对通知单、检查通知书、检查证？</div>
            <div class="layui-card-body layui-row layui-col-space10">
                <div class="layui-col-md12">
                    <t-radio-group :default-value="radio" class="radio" v-model="pj1">
                      <t-radio name="pj1" value="Y" label="是" />
                      <t-radio name="pj1" value="N" label="否" />
                    </t-radio-group>
                </div>
            </div>
        </div>
        <div class="layui-card layui-form">
            <div class="layui-card-header"><span class="required-mark">*</span>2、若涉及实地核查、询问，是否由两人及以上开展调查、询问？</div>
            <div class="layui-card-body layui-row layui-col-space10">
                <div class="layui-col-md12">
                    <t-radio-group :default-value="radio" class="radio" v-model="pj2">
                      <t-radio name="pj2" value="Y" label="是" />
                      <t-radio name="pj2" value="N" label="否" />
                    </t-radio-group>
                </div>
            </div>
        </div>
        <div class="layui-card layui-form">
            <div class="layui-card-header"><span class="required-mark">*</span>3、对涉及补税事项，是否有明确的政策法规依据？</div>
            <div class="layui-card-body layui-row layui-col-space10">
                <div class="layui-col-md12">
                    <t-radio-group :default-value="radio" class="radio" v-model="pj3">
                      <t-radio name="pj3" value="Y" label="是" />
                      <t-radio name="pj3" value="N" label="否" />
                    </t-radio-group>
                </div>
            </div>
        </div>
        <div class="layui-card layui-form">
            <div class="layui-card-header"><span class="required-mark">*</span>4、是否存在无正当理由重复要求提供涉税资料？</div>
            <div class="layui-card-body layui-row layui-col-space10">
                <div class="layui-col-md12">
                    <t-radio-group :default-value="radio" class="radio" v-model="pj4">
                      <t-radio name="pj4" value="Y" label="是" />
                      <t-radio name="pj4" value="N" label="否" />
                    </t-radio-group>
                </div>
            </div>
        </div>
        <div class="layui-card layui-form">
            <div class="layui-card-header"><span class="required-mark">*</span>5、核查人员是否索取或收受你单位赠送的礼金、礼品、消费卡、有价证券、股权（股份）、其他金融产品等财物？</div>
            <div class="layui-card-body layui-row layui-col-space10">
                <div class="layui-col-md12">
                    <t-radio-group :default-value="radio" class="radio" v-model="pj5">
                      <t-radio name="pj5" value="Y" label="是" />
                      <t-radio name="pj5" value="N" label="否" />
                    </t-radio-group>
                </div>
            </div>
        </div>
        <div class="layui-card layui-form">
            <div class="layui-card-header"><span class="required-mark">*</span>6、核查人员是否接受你单位宴请、旅游、健身、娱乐等活动安排，或借用你单位钱款、车辆、住房等贵重物品，以及在你单位报销应由个人支付的各种费用？</div>
            <div class="layui-card-body layui-row layui-col-space10">
                <div class="layui-col-md12">
                    <t-radio-group :default-value="radio" class="radio" v-model="pj6">
                      <t-radio name="pj6" value="Y" label="是" />
                      <t-radio name="pj6" value="N" label="否" />
                    </t-radio-group>
                </div>
            </div>
        </div>
        <div class="layui-card layui-form">
            <div class="layui-card-header"><span class="required-mark">*</span>7、核查人员是否干预或者插手企业经营活动，利用职权向你单位压价购买商品、赊欠货款、推销或搭车销售产品和服务？</div>
            <div class="layui-card-body layui-row layui-col-space10">
                <div class="layui-col-md12">
                    <t-radio-group :default-value="radio" class="radio" v-model="pj7">
                      <t-radio name="pj7" value="Y" label="是" />
                      <t-radio name="pj7" value="N" label="否" />
                    </t-radio-group>
                </div>
            </div>
        </div>
        <div class="layui-card layui-form">
            <div class="layui-card-header"><span class="required-mark">*</span>8、核查人员是否参加你单位组织的各类庆典活动，或以提供税收政策咨询、纳税辅导等名义收取报酬？</div>
            <div class="layui-card-body layui-row layui-col-space10">
                <div class="layui-col-md12">
                    <t-radio-group :default-value="radio" class="radio" v-model="pj8">
                      <t-radio name="pj8" value="Y" label="是" />
                      <t-radio name="pj8" value="N" label="否" />
                    </t-radio-group>
                </div>
            </div>
        </div>
        <div class="layui-card layui-form">
            <div class="layui-card-header"><span class="required-mark">*</span>9、核查人员是否为涉税专业服务机构及其从业人员介绍客户或者招揽业务提供帮助？</div>
            <div class="layui-card-body layui-row layui-col-space10">
                <div class="layui-col-md12">
                    <t-radio-group :default-value="radio" class="radio" v-model="pj9">
                      <t-radio name="pj9" value="Y" label="是" />
                      <t-radio name="pj9" value="N" label="否" />
                    </t-radio-group>
                </div>
            </div>
        </div>
         <div class="layui-card layui-form">
            <div class="layui-card-header"><span class="required-mark">*</span>10、核查人员是否强制、指定或者变相强制、指定你单位接受特定涉税专业服务机构提供的涉税服务？</div>
            <div class="layui-card-body layui-row layui-col-space10">
                <div class="layui-col-md12">
                    <t-radio-group :default-value="radio" class="radio" v-model="pj10">
                      <t-radio name="pj10" value="Y" label="是" />
                      <t-radio name="pj10" value="N" label="否" />
                    </t-radio-group>
                </div>
            </div>
        </div>  
       <div class="layui-card layui-form">
            <div class="layui-card-header"><span class="required-mark">*</span>11、核查人员是否存在在你单位兼职、参股等行为？</div>
            <div class="layui-card-body layui-row layui-col-space10">
                <div class="layui-col-md12">
                    <t-radio-group :default-value="radio" class="radio" v-model="pj11">
                      <t-radio name="pj11" value="Y" label="是" />
                      <t-radio name="pj11" value="N" label="否" />
                    </t-radio-group>
                </div>
            </div>
        </div>  
        <div class="layui-card layui-form">
            <div class="layui-card-header"><span class="required-mark">*</span>12、是否有其他不廉洁、不合规行为及对税务部门的意见？</div>
            <div class="layui-card-body layui-row layui-col-space10">
                <div class="layui-col-md12">
                    <t-radio-group :default-value="radio" class="radio" v-model="pj12">
                      <t-radio name="pj12" value="Y" label="是" />
                      <t-radio name="pj12" value="N" label="否" />
                    </t-radio-group>
                </div>
            </div>
        </div>  
        <div class="layui-card" v-show="pj12 == 'Y'">
            <div class="layui-card-header"><span class="required-mark">*</span>其他不廉洁、不合规行为及对税务部门的意见建议：</div>
            <div class="layui-card-body layui-row layui-col-space10">
                <div class="layui-col-md12">
                    <textarea  id="qtyjjy" v-model="qtjy" name="qtyjjy" lay-filter="qtyjjy" placeholder="请输入" class="layui-textarea"></textarea>
                </div>
            </div>
        </div>
        <div class="layui-card">
            <div class="layui-card-header"><span class="required-mark">*</span>验证码：</div>
            <div class="layui-card-body layui-row layui-col-space10">
                <div class="layui-col-md12" style="display: flex;align-items: center;">
                    <input type="text" v-model="yzm" style="margin-right: 10px;">
                    <img :src="image" alt="" style="cursor: pointer;" @click="czYzm">
                </div>
            </div>
        </div>
        <div class="layui-form-item layui-layout-admin" >
            <div class="layui-input-block">
                <div class="layui-footer" style="background:white;height:10%;width:100%;">
                    <button  type="button" @click="tj" class="layui-btn layui-btn-normal" lay-submit="" lay-filter="component-form-element">立即提交</button>
                    <button  type="reset" @click="reset" class="layui-btn layui-btn-primary">重置</button>
                </div>
            </div>
        </div>
    </div>
        <div style="height: 100%;width: 100%;display: flex;justify-content: center;font-size: 28px;font-weight: bold;color: #4caf50;" v-else>
            提交成功，感谢您对税收工作的理解与支持！
        </div>
  </div>
</template>

<style scoped>
    .layui-fluid{
        min-height: calc(100vh - 30px);
        padding: 15px;
        position: relative;
        margin: 0 auto;
        background-color: #fff;
        color: rgba(0, 0, 0, .65);
        font-size: 14px;
    }
    .layui-card{
        margin-bottom: 15px;
        background-color: #fff;
        border-radius: 5px;
        box-shadow: 0 1px 2px 0 rgba(0, 0, 0, .05);
    }
    .layui-card-body{
        position: relative;
        padding: 10px 15px;
        line-height: 24px;
        border-radius: 5px;
    }
    .title{
        text-align: center;
        color: rgb(29, 98, 126);
        font-weight: bold;
        font-size: 1.1rem;
        line-height: 1.7rem;
        padding-top: 1rem !important;
        padding-bottom: 1rem !important; 
    }
    .layui-elem-quote{
        font-size: 14px !important;
        font-weight: normal !important;
        border-color: #c0c0c0;
        border-left: 5px solid #df7334;
        border-radius: 5px 5px 5px 5px;
        margin-bottom: 10px;
        padding: 15px;
        line-height: 22px;
    }
    .layui-quote-nm {
        border-style: solid;
        border-width: 1px 1px 1px 5px;
        background: 0 0;
    }
    .mid{
      text-align: center;
        color: rgb(29, 98, 126);
        font-weight: bold;
        font-size: 1.1rem;
        line-height: 1.7rem;
        padding-top: 1rem !important;
        padding-bottom: 1rem !important;  
    }
    .layui-card-header{
        border-radius: 5px 5px 0 0;
        height: auto;
        line-height: 1.5rem;
        padding: 10px;
        background-image: linear-gradient(to bottom, rgba(198, 225, 252, 1), rgba(198, 225, 252, 0));
        color: rgb(38, 89, 109);
        font-weight: bold;
        border-bottom: 1px solid #f6f6f6;
        font-size: 14px;
    }
    .required-mark {
        color: #FF5722;
        margin-right: 4px;
    }
    .layui-card-body, .layui-card {
        border-radius: 5px;
    }
    .layui-card-body {
        position: relative;
        padding: 10px 15px;
        line-height: 24px;
    }
    .layui-col-space10 {
        margin: -5px;
    }
    .layui-row:after, .layui-row:before {
        content: '';
        display: block;
        clear: both;
    }
    .layui-col-md12{
        position: relative;
        display: block;
        box-sizing: border-box;
    }
    .layui-col-space10>* {
        padding: 5px;
    }
    .layui-textarea {
        box-sizing: border-box; /* 让边框和内边距包含在宽度内 */
    width: 100%; /* 占满父容器 */
    max-width: 100%; /* 防止溢出 */
        height: 61px;
        border-color: #c0c0c0;
        min-height: 48px;
        line-height: 20px;
        padding: 6px 10px;
        resize: vertical;
        display: block;
        width: 100%;
        border-width: 1px;
        border-style: solid;
        background-color: #fff;
        border-radius: 2px;
        overflow: auto;
        outline: none; /* 移除浏览器默认的蓝色轮廓线 */
    }
    .layui-textarea:focus {
        border-color: #c0c0c0; /* 保持和普通状态一样的颜色 */
        border-width: 1px; /* 保持和普通状态一样的宽度 */
    }
    .layui-btn {
        background-color: #4f97b5;
        
        display: inline-block;
        height: 38px;
        line-height: 38px;
        padding: 0 18px;
        color: #fff;
        white-space: nowrap;
        text-align: center;
        font-size: 14px;
        border: none;
        cursor: pointer;
        outline: 0;
        -webkit-appearance: none;
        -webkit-transition: all .3s;
        box-sizing: border-box;
        border-radius: 5px;
    }
    .radio{
        display: flex;
    }
    .layui-btn-danger{
        margin-left: 10px;
        background-color: #FF5722;
    }
    .layui-form-item {
    margin-bottom: 15px;
    clear: both;
}
.layui-input-block {
    min-height: 36px;
}
.layui-layout-admin .layui-footer {
    box-shadow: 0 -1px 2px 0 rgba(0, 0, 0, .05);
    padding: 10px 0;
    text-align: center;
}
.layui-btn-normal {
    background-color: #1E9FFF;
    border-radius: 5px;
}
.layui-btn-primary {
    border: 1px solid #C9C9C9;
    background-color: #fff;
    color: #555;
    margin-left: 10px;
}
</style>
