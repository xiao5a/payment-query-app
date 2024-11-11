<template>
  <div>
    <div class="steps-horizontal-demo-block">
      <t-steps :current="options.value" @change="onFirstChange">
        <t-step-item v-for="(item,index) in count" :key="index" :title="item.title" content="辅助信息" />
      </t-steps>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue';

const options = reactive({
  value: 1
});
const count = [
    {title:"选择办税大厅",value:"1"},
    {title:"选择业务类型",value:"2"},
    {title:"选择预约时间",value:"3"},
    {title:"预约提交",value:"4"},
];
const onFirstChange = (current: number) => {
    console.log(current)
  options.value = current;
};
</script>

<style scoped>
  
</style>
