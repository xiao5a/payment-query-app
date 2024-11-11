<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { default as SMGNativeJS } from '../../utils/gt4native.js'
import { useRouter,useRoute } from 'vue-router';
import { Toast } from 'tdesign-mobile-vue';

  const router = useRouter();
  const route = useRoute();
  const propData = JSON.parse(route.params.data);
  

  const wszmPicture : any = ref("");

  const save = () => {
    // const routePath = 'gt4://taxapp/share/download';
    // SMGNativeJS?.commonuseTypes?.nativeRouter(
    // routePath,
    // {
    //     url:propData.url,
    //     fileName:propData.fileName,
    //     fileType:propData.fileType,
    // },
    // (type, result, error) => {
    //     if (error) {
    //        console.log(error)
    //         // let message = JSON.parse(error)?.msg
    //         // Toast(message)
    //         Toast("保存失败")
    //     } else {
    //         console.log(result)
    //         // 分享图片
            
    //     }
    //   }
    // )
    let params = {
                json: JSON.stringify({
                    type: "image",
                    params: {
                        fileName: "propData.fileName",
                        fileType: "jpg",
                        url:propData.url,
                        specDir: "download"
                    }
                })
            }
            let routePath='gt4://taxapp/share/wx'

            SMGNativeJS?.commonuseTypes?.nativeRouter(
                routePath,
                params,
                (type, ret, err) => {
                    if (err) {
                        console.log(err)
                    } else { 
                        // 微信官方的分享策略目前是一律返回成功（防止分享滥用）
                    }
                }

            )
  }

  onMounted(()=>{
    wszmPicture.value = propData.url;
  })
</script>

<template>
  <div>
    <img :src="wszmPicture" id="pictureUrl" style="width: 100%" data-preview-src="" data-preview-group="1" alt="加载失败"/>
  </div>
  <div class="button-group">
    <t-button class="tbtn" theme="primary" type="submit" size="large" @click="save">保存到相册</t-button>
  </div>
</template>

<style scoped>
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
</style>
