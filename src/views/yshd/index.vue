<template>
   <t-radio-group :value="radio" @change="onChange">
    <view key="CCB" :class="`card ${radio == 'CCB' ? 'card--active' : ''}`">
      <icon v-if="radio == 'CCB'" name="check" class="card__icon" />
      <t-radio value="CCB" class="radio" label="中国建设银行"  icon="none"  />
    </view>
    <view key="PAB" :class="`card ${radio == 'PAB' ? 'card--active' : ''}`">
      <icon v-if="radio == 'PAB'" name="check" class="card__icon" />
      <t-radio value="PAB" class="radio" label="平安银行"  icon="none"  />
    </view>
    <view key="CMB" :class="`card ${radio == 'CMB' ? 'card--active' : ''}`">
      <icon v-if="radio == 'CMB'" name="check" class="card__icon" />
      <t-radio value="CMB" class="radio" label="招商银行"  icon="none"  />
    </view>
    <view key="ABC" :class="`card ${radio == 'ABC' ? 'card--active' : ''}`">
      <icon v-if="radio == 'ABC'" name="check" class="card__icon" />
      <t-radio value="ABC" class="radio" label="农业银行" icon="none"  />
    </view>
    <view key="BOC" :class="`card ${radio == 'BOC' ? 'card--active' : ''}`">
      <icon v-if="radio == 'BOC'" name="check" class="card__icon" />
      <t-radio value="BOC" class="radio" label="中国银行" icon="none"  />
    </view>
    <view key="HBC" :class="`card ${radio == 'HBC' ? 'card--active' : ''}`">
      <icon v-if="radio == 'HBC'" name="check" class="card__icon" />
      <t-radio value="HBC" class="radio" label="湖北银行" icon="none"  />
    </view>
    <view key="CIB" :class="`card ${radio == 'CIB' ? 'card--active' : ''}`">   
      <icon v-if="radio == 'CIB'" name="check" class="card__icon" />
        <t-radio value="CIB" class="radio" label="兴业银行" icon="none"  />
    </view>
    <view key="ZBANK" :class="`card ${radio == 'ZBANK' ? 'card--active' : ''}`">
      <icon v-if="radio == 'ZBANK'" name="check" class="card__icon" />
      <t-radio value="ZBANK" class="radio" label="武汉众邦银行" icon="none"  />
      </view>
    <view key="HBXH" :class="`card ${radio == 'HBXH' ? 'card--active' : ''}`">
      <icon v-if="radio == 'HBXH'" name="check" class="card__icon" />
      <t-radio value="HBXH" class="radio" label="农商银行" icon="none"  />
    </view>
    <view key="10" :class="`card ${radio == 'PSBC' ? 'card--active' : ''}`">
      <icon v-if="radio == 'PSBC'" name="check" class="card__icon" />
      <t-radio value="PSBC" class="radio" label="邮政银行" icon="none"  />
    </view>
    <view key="HKB" :class="`card ${radio == 'HKB' ? 'card--active' : ''}`">
      <icon v-if="radio == 'HKB'" name="check" class="card__icon" />
      <t-radio value="HKB" class="radio" label="汉口银行" icon="none"  />
    </view>
    <view key="CGB" :class="`card ${radio == 'CGB' ? 'card--active' : ''}`">
      <icon v-if="radio == 'CGB'" name="check" class="card__icon" />
      <t-radio value="CGB" class="radio" label="广发银行" icon="none"  />
    </view>
    <view key="ICBC" :class="`card ${radio == 'ICBC' ? 'card--active' : ''}`">
      <icon v-if="radio == 'ICBC'" name="check" class="card__icon" />
      <t-radio value="ICBC" class="radio" label="工商银行" icon="none"  />
    </view>
    <view key="BOCOM" :class="`card ${radio == 'BOCOM' ? 'card--active' : ''}`">
      <icon v-if="radio == 'BOCOM'" name="check" class="card__icon" />
      <t-radio value="BOCOM" class="radio" label="交通银行" icon="none"  />
    </view>
    <view key="CMBC" :class="`card ${radio == 'CMBC' ? 'card--active' : ''}`">
      <icon v-if="radio == 'CMBC'" name="check" class="card__icon" />
      <t-radio value="CMBC" class="radio" label="民生银行" icon="none"  />
    </view>
    <view key="CEB" :class="`card ${radio == 'CEB' ? 'card--active' : ''}`">
      <icon v-if="radio == 'CEB'" name="check" class="card__icon" />
      <t-radio value="CEB" class="radio" label="光大银行" icon="none"  />
    </view>
    <view key="WHRCB" :class="`card ${radio == 'WHRCB' ? 'card--active' : ''}`">
      <icon v-if="radio == 'WHRCB'" name="check" class="card__icon" />
      <t-radio value="WHRCB" class="radio" label="武汉农村商业银行" icon="none"  />
    </view>
    <view key="CITIC" :class="`card ${radio == 'CITIC' ? 'card--active' : ''}`">
      <icon v-if="radio == 'CITIC'" name="check" class="card__icon" />
      <t-radio value="CITIC" class="radio" label="中信银行" icon="none"  />
    </view>
    <view key="SPDB" :class="`card ${radio == 'SPDB' ? 'card--active' : ''}`">         
      <icon v-if="radio == 'SPDB'" name="check" class="card__icon" />
      <t-radio value="SPDB" class="radio" label="浦发银行" icon="none"  />
    </view>
    <view key="WSYH" :class="`card ${radio == 'WSYH' ? 'card--active' : ''}`">
      <icon v-if="radio == 'WSYH'" name="check" class="card__icon" />
      <t-radio value="WSYH" class="radio" label="网商银行" icon="none"  />
    </view>
    <view key="CBHB" :class="`card ${radio == 'CBHB' ? 'card--active' : ''}`">
      <icon v-if="radio == 'CBHB'" name="check" class="card__icon" />
      <t-radio value="CBHB" class="radio" label="渤海银行" icon="none"  />
    </view>
    <view key="WEBANK" :class="`card ${radio == 'WEBANK' ? 'card--active' : ''}`">
      <icon v-if="radio == 'WEBANK'" name="check" class="card__icon" />
      <t-radio value="WEBANK" class="radio" label="微众银行" icon="none"  />
    </view>
    <view key="CZB" :class="`card ${radio == 'CZB' ? 'card--active' : ''}`">
      <icon v-if="radio == 'CZB'" name="check" class="card__icon" />
      <t-radio value="CZB" class="radio" label="浙商银行" icon="none"  />
    </view>
    <view key="XWBANK" :class="`card ${radio == 'XWBANK' ? 'card--active' : ''}`">
      <icon v-if="radio == 'XWBANK'" name="check" class="card__icon" />
      <t-radio value="XWBANK" class="radio" label="新网银行" icon="none"  />
    </view>
    <view key="HXB" :class="`card ${radio == 'HXB' ? 'card--active' : ''}`">
      <icon v-if="radio == 'HXB'" name="check" class="card__icon" />
      <t-radio value="HXB" class="radio" label="华夏银行" icon="none"  />
    </view>
    <view key="KCB" :class="`card ${radio == 'KCB' ? 'card--active' : ''}`">
      <icon v-if="radio == 'KCB'" name="check" class="card__icon" />
      <t-radio value="KCB"  class="radio" label="金城银行" icon="none"  />
    </view>
  </t-radio-group>

  <t-button theme="primary" size="large" block class="rectangle-button"  @click="qrsq" >确认授权</t-button>

  <t-dialog
    v-model:visible="isShowDialog1"
    title="提示"
    content="请先选择需要授权的银行！"
    confirm-btn="知道了"
    :close-on-overlay-click="false"
  >
  </t-dialog>

 

  <t-dialog
    v-model:visible="isShowDialog5"
    class="isShowDialog5"
    title="温馨提醒"
    content="如果您同意授权，国家税务总局湖北省税务局将下列信息推送给您授权的银行，您可以向授权的银行申请贷款！您授权通过后，可以从授权之日起1年内查询下列数据，数据时间范围为您在银行申请贷款之日起前24个月到贷款截止日期！纳税人基本信息：登记序号、登记注册类型代码、法定代表人信息、财务负责人信息、办税人信息、行业代码、纳税人名称、纳税人识别号、纳税人状态代码、生产经营地址、
            主管税务局代码、注册地址、组织机构代码、登记日期、登记机关代码、跨区财产主体登记标志、税务代理人名称、增值税企业类型代码、办税方式代码、总分机构类型代码、固定工人数纳税人其他信息：批准机构信息、投资方信息、变更登记明细、税收违法行为登记、信用等级、纳税人申报信息、纳税人资料报送采集信息、应缴税费、纳税人资格认定信息"
    cancel-btn="取消"
    confirm-btn="确认"
    @confirm="onConfirm"
    @cancel="onCancel"
  >
  </t-dialog>

 
  <div class="btn-gap"></div>
</template>

<script lang="ts" setup>
import { h, ref } from 'vue';
import httpRequest from '../../utils/css-http-dfts';
import cssApp from '../../utils/css-app.js';

const radio = ref('0');
const isShowDialog1 = ref(false);
const isShowDialog5 = ref(false);


const onConfirm = () => {
   cssApp.showLoading(10000);
   httpRequest.post('/yshd/appSq.c?yhdm='+radio.value, "")
    .then(response => {
      cssApp.clearToast();
      if (response.success) {
        cssApp.successToast("授权成功！");
      }else{
        cssApp.errToast(response.msg);
      }
    })
    .catch(error => {
      console.log(error);
      cssApp.errToast(response.msg);
    });

};

const onCancel = () => {
};

const onChange = (value: string) => {
  radio.value = value;
};

function qrsq () :void {
  let yhdm = radio.value;
  if (yhdm == '0') {
    isShowDialog1.value = true;
  } else{
    isShowDialog5.value = true;
  }
}

</script>

<style scoped lang="less">
.card {
  padding: 1rem;
}

.radio {
  margin-top: -27px;
}
.demo-desc {
  font-size: 14px;
  color: rgba(0, 0, 0, 0.6);
  margin-bottom: 16px;
}

.card {
  display: block;
  position: relative;
  margin: 16px;
  border-radius: 6px;
  overflow: hidden;
  box-sizing: border-box;
  border: 1.5px solid #e9e6e6;
  height: 40px;
  text-align: center;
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
  border: 14px solid #0052d9;
  border-bottom-color: transparent;
  border-right-color: transparent;
}

.card__icon {
  display: block;
  color: #fff;
  position: absolute;
  left: 1.5px;
  top: 1.5px;
  z-index: 1;
  font-size: 14px;
}

/* 横向布局 */
.horizontal-box {
  width: calc(100% - 32px);
  display: flex;
  align-items: center;
  margin: 16px;
}

.horizontal-box .card {
  flex: 1;
  margin: 0;
}

.horizontal-box .card + .card {
  margin-left: 12px;
}

.t-navbar {
  margin-bottom: 16px;
}

.custom-title {
  margin-left: 12px;
  font-size: 18px;
  font-weight: 600;
}

.t-icon-home {
  margin-right: 8px;
}

</style>
