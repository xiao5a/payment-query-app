<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { sm4Util  } from '../../../utils/sm4.js';
import { getReqInfo } from '../../../utils/common.js'
import { default as SMGNativeJS } from '../../../utils/gt4native.js'
import { Toast } from 'tdesign-mobile-vue';
import httpRequest from '../../../utils/http';
import { useRouter } from 'vue-router';
import html2canvas from 'html2canvas';

  const router = useRouter();
  const captureRef = ref<HTMLElement | null>(null)  // 使用 ref 引用 DOM

  // 打印/生成图片函数
const capture = async () => {
  if (!captureRef.value) {
    Toast({
      message: '未找到要生成图片的元素',
      theme: 'fail'
    })
    return
  }
  
  try {
    // 显示加载提示
    Toast({
      message: '正在生成图片...',
      theme: 'loading',
      duration: 1000
    })
    
    const canvas = await html2canvas(captureRef.value, {
      backgroundColor: '#ffffff',
      scale: 2,                   // 提高分辨率
      useCORS: true,              // 允许跨域图片
      allowTaint: true,           // 允许污染
      logging: false,
      // 完整页面截图配置
      width: captureRef.value.scrollWidth,
      height: captureRef.value.scrollHeight,
      windowWidth: captureRef.value.scrollWidth,
      windowHeight: captureRef.value.scrollHeight,
      scrollX: 0,
      scrollY: 0,
      // 去除 canvas 空白边距
      onclone: (clonedDoc) => {
        const element = clonedDoc.querySelector('div')
        if (element) {
          element.style.margin = '0'
          element.style.padding = '0'
        }
      }
    })
    
    const imgData = canvas.toDataURL('image/png')
    console.log(imgData)
    let params = {
          imageUrl: imgData,
          base64String: ''
      }
      SMGNativeJS.commonuseTypes.nativeSaveImageToGallery(params,(type, result, error) => {
        console.log(type)
        console.log(result)
        console.log(error)
        if(result == "存储成功"){
          Toast({
                theme: 'success',
                direction: 'column',
                message: "存储成功，请到相册查看",
            });
        }
      })
    
  } catch (error) {
    console.error('生成图片失败:', error)
    Toast({
      message: '生成图片失败，请重试',
      theme: 'fail'
    })
  }
}

  const next = (id : any) => {
    if(id == 'zj'){
        let obj = {
            type:id
        };
        router.push({ name: 'cxjmybjf', params: { data: JSON.stringify(obj) }});
    }else if(id == 'dj'){
        let obj = {
            djlj:'1'
        };
        router.push({ name: 'sbfdj', params: { data: JSON.stringify(obj) }});
    }else if(id == 'ck'){
        router.push({ name: 'cxybxxcx'});
    }else if(id == 'dy'){
      console.log('ehbAppJssdk:', ehbAppJssdk)
      // capture()  // 调用生成图片函数
    }
  } 

  onMounted(()=>{
    
  })
</script>

<template>
  <div ref="captureRef">
    <t-list >
      <t-cell align="middle" arrow @click="next('zj')">
        <div class="cell"><img src="../../../assets/icon_ip1@2x.png" alt=""><span>城乡居民医疗保险自缴</span></div>
      </t-cell>
      <t-cell align="middle" arrow @click="next('dj')">
        <div class="cell"><img src="../../../assets/icon_ip7@2x.png" alt=""><span>城乡居民医疗保险代缴</span></div>
      </t-cell>
      <t-cell align="middle" arrow @click="next('ck')">
        <div class="cell"><img src="../../../assets/icon_ip10@2x.png" alt=""><span>城乡居民医保缴费记录查询</span></div>
      </t-cell>
      <t-cell align="middle" arrow @click="next('dy')">
        <div class="cell"><img src="../../../assets/icon_ip10@2x.png" alt=""><span>打印图片测试</span></div>
      </t-cell>
    </t-list>
  </div>
</template>

<style scoped>
  .row{
    margin-top: 20px;
  }
  .cell{
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .cell img{
    width: 3rem;
    height: 3rem;
    margin-right: 1rem;
  }
</style>
