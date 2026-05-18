<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { default as SMGNativeJS } from '../../utils/gt4native.js'
import { useRouter,useRoute } from 'vue-router';
import { Toast } from 'tdesign-mobile-vue';

  const router = useRouter();
  const route = useRoute();
  const propData = JSON.parse(route.params.data);
  

  const wszmPicture : any = ref([]);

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
    wszmPicture.value.forEach(item =>{
      let params = {
          imageUrl: item.base64,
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
      // let params = {
      //           json: JSON.stringify({
      //               type: "image",
      //               params: {
      //                   fileName: "propData.fileName",
      //                   fileType: "jpg",
      //                   url:item.base64,
      //                   specDir: "download"
      //               }
      //           })
      //       }
      //       let routePath='gt4://taxapp/share/wx'

      //       SMGNativeJS?.commonuseTypes?.nativeRouter(
      //           routePath,
      //           params,
      //           (type, ret, err) => {
      //               if (err) {
      //                   console.log(err)
      //               } else { 
      //                   // 微信官方的分享策略目前是一律返回成功（防止分享滥用）
      //               }
      //           }

      //       )
    })
  }

  onMounted(()=>{
    wszmPicture.value = propData.url;
    console.log(propData.url)
  })
</script>

<template>
  <div>
    <img v-for="(item,index) in wszmPicture" :key="index" :src="item.base64" id="pictureUrl" style="width: 100%" data-preview-src="" data-preview-group="1" alt="加载失败"/>
  </div>
  <div class="button-group">
    <t-button class="tbtn" shape="round" type="submit" size="large" @click="save">保存并分享</t-button>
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
