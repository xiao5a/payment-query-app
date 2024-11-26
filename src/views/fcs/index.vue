<script setup lang="ts">
import { onMounted, ref, reactive } from 'vue'
import { sm4Util  } from '../../utils/sm4.js';
import { getReqInfo,getToken } from '../../utils/common.js'
import { default as SMGNativeJS } from '../../utils/gt4native.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequest from '../../utils/http';
import { useRouter } from 'vue-router';

    const newGetCxjmyb = () => {
      Toast("暂无数据")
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
    }


    const router = useRouter();
    const ssqq : any = ref(null);
    const ssqz : any = ref(null);
    const nsrxm : any = ref(null);
    const nsrsbh : any = ref(null);
    const sqqvisible : any = ref(false);
    const sqzvisible : any = ref(false);

  //  onMounted(async ()=>{
  //   try {
  //     let token = await getToken();
  //     nsrxm.value = token.fullName;
  //       nsrsbh.value = token.idCard;
  //     // 这里可以使用 dlinfo 的值
  //   } catch (error) {
  //     console.error('获取 token 出错：', error);
  //   }
  // })
</script>

<template>
  <div>
    <t-form
      ref="form"
      reset-type="empty"
      show-error-message
      label-align="top"
      scroll-to-first-error="auto"
    >
        <t-form-item label="纳税人姓名" name="nsrxm">
          <t-input v-model="nsrxm" borderless readonly></t-input>
        </t-form-item>
        <t-form-item label="纳税人识别号" name="nsrsbh">
          <t-input v-model="nsrsbh" borderless readonly></t-input>
        </t-form-item>
        <t-form-item label="税款所属期起" arrow name="ssqq" @click="sqqvisible = true">
          <t-input v-model="ssqq" borderless placeholder="请选择税款所属期起" readonly></t-input>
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
        <t-form-item label="税款所属期止" arrow name="ssqz" @click="sqzvisible = true">
          <t-input v-model="ssqz" borderless placeholder="请选择税款所属期止" readonly></t-input>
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
        <div class="button-group">
          <t-button class="tbtn" theme="primary" type="submit" size="large" @click="newGetCxjmyb">下一步</t-button>
        </div>
    </t-form>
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
    width: 90%;
  }
</style>
