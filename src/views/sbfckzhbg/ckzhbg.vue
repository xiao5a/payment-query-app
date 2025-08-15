<template>
  <t-form v-show="mainPageShow" label-align="left">
    <h4 class="title" style="text-align: left">社会保险费缴费人存款账户账号报告</h4>
    <t-form-item label="纳税人识别号" labelWidth="7.5rem" content-align="right">
      <span class="cell">{{ nsrSbh }}</span>
    </t-form-item>
    <t-form-item label="纳税人名称" labelWidth="7.5rem">
      <t-input v-model="nsrMc" borderless readonly align="right"></t-input>
    </t-form-item>
    <t-form-item label="经办人" name="ckZhBgVo.jbr" requiredMark>
      <t-input v-model="ckZhBgVo.jbr" align="right" borderless placeholder="请输入经办人"></t-input>
    </t-form-item>
    <t-form-item arrow requiredMark labelWidth="7.5rem" label="报告日期" name="ckZhBgVo.bgRq1" content-align="right">
      <t-input
          v-model="ckZhBgVo.bgRq1"
          borderless
          align="right"
          placeholder="请选择报告日期"
          @click="showDatePicker1"
      ></t-input>
      <t-popup v-model="showDate1" placement="bottom">
        <t-date-time-picker
            :value="currentDate1"
            :mode="['date']"
            title="请选择报告日期"
            format="YYYY/MM/DD"
            @confirm="confirmAfter1" @cancel="cancelAfter1"
        />
      </t-popup>
    </t-form-item>
    <h5 class="title" style="text-align: left">
      银行账户信息
      <t-button theme="primary" @click="addYhZhXx" variant="outline" size="small"
                style="position:absolute ; right : 0.5rem">
        <icon name="add"/>
        新增记录
      </t-button>
    </h5>
    <t-collapse expand-mutex :value="collapseValue" @change="collapseChange">
      <t-collapse-panel
          v-for="(item, index) in this.ckZhBgVo.yhZhXxList"
          :key="item.rowId"
          :value="item.rowId"
          header="银行账户信息"
          :header-right-content="item.yhHbMc"
      >
        <div class="content">
          <t-form-item label="操作类型" labelWidth="8rem">
            <span class="cell">{{ item.czlxMc }}</span>
          </t-form-item>
          <t-form-item label="发放日期" labelWidth="8rem">
            <span class="cell">{{ item.ffRq }}</span>
          </t-form-item>
          <t-form-item label="行政区划" labelWidth="8rem">
            <span class="cell">{{ item.xzQhSzMc }}</span>
          </t-form-item>
          <t-form-item label="银行行别" labelWidth="8rem">
            <span class="cell">{{ item.yhHbMc }}</span>
          </t-form-item>
          <t-form-item label="开户银行" labelWidth="8rem">
            <span class="cell">{{ item.zhMc }}</span>
          </t-form-item>
          <t-form-item label="账号" labelWidth="8rem">
            <span class="cell">{{ item.yhZh }}</span>
          </t-form-item>
          <t-form-item label="币种" labelWidth="8rem">
            <span class="cell">{{ item.bz4Mc }}</span>
          </t-form-item>
          <t-form-item label="首选缴税账户标识" labelWidth="8rem">
            <span class="cell">{{ item.sxJsZhBzMc }}</span>
          </t-form-item>
          <t-form-item label="一般退税账户标识" labelWidth="8rem">
            <span class="cell">{{ item.ybTsZhBzMc }}</span>
          </t-form-item>
          <t-form-item label="出口退税账户标识" labelWidth="8rem">
            <span class="cell">{{ item.ckTsZhBzMc }}</span>
          </t-form-item>
          <t-form-item label="开户日期" labelWidth="8rem">
            <span class="cell">{{ item.khRq }}</span>
          </t-form-item>
          <t-form-item label="备注" labelWidth="8rem">
            <span class="cell" style="text-align: left">{{ item.bz }}</span>
          </t-form-item>
          <t-button theme="primary" @click="updateYhZhXx" variant="outline" size="small"
                    style="float: right;margin-bottom: 10px;margin-left: 0.5rem">
            <icon name="edit-2"/>
            修改
          </t-button>
          <t-button theme="danger" v-if="item.czlxDm === '1'" @click="removeYhZhXx" variant="outline" size="small"
                    style="float: right;margin-bottom: 10px">
            <icon name="delete-1"/>
            删除
          </t-button>
        </div>
      </t-collapse-panel>
    </t-collapse>
    <t-button theme="primary" size="large" @click="submitData" block class="rectangle-button" style="margin-top: 5rem">
      提交
    </t-button>

  </t-form>

  <div>
    <t-form v-show="showAddPage">
      <h5 style="text-align: left">新增银行账户信息</h5>
      <t-form-item label="操作类型" name="czlxMc" labelWidth="6rem" requiredMark>
        <t-input v-model="czlxMc" borderless readonly @click="showczlxSheet = true"
                 placeholder="请选择操作类型"></t-input>
      </t-form-item>
      <t-action-sheet
          v-model="showczlxSheet"
          :items="czlxDmbList"
          @selected="onSelectczlx"
          @cancel="showczlxSheet = false"
      />
      <t-form-item label="账户性质" name="yhZhXzMc" labelWidth="6rem" requiredMark>
        <t-input v-model="yhZhXzMc" borderless readonly @click="showyhZhXzSheet = true"
                 placeholder="请选择账户性质"></t-input>
      </t-form-item>
      <t-action-sheet
          v-model="showyhZhXzSheet"
          :items="yhZhXzDmbList"
          @selected="onSelectYhZhXz"
          @cancel="showyhZhXzSheet = false"
      />
      <t-form-item label="发放日期" name="ffRq" labelWidth="6rem" requiredMark>
        <t-input v-model="ffRq" borderless readonly @click="showDatePicker2" placeholder="请选择发放日期"></t-input>
      </t-form-item>
      <t-popup v-model="showDate2" placement="bottom">
        <t-date-time-picker
            :value="currentDate2"
            :mode="['date']"
            title="请选择发放日期"
            format="YYYY/MM/DD"
            @confirm="confirmAfter2" @cancel="cancelAfter2"
        />
      </t-popup>
      <t-form-item label="行政区划" name="xzQhSzMc" labelWidth="6rem" requiredMark>
        <t-input v-model="xzQhSzMc" borderless readonly @click="showxzQhSheet = true"
                 placeholder="请选择行政区划"></t-input>
      </t-form-item>
      <t-cascader v-if="showxzQhSheet" v-model:visible="showxzQhSheet" title="请选择行政区划" :options="xzQhDmbList" @close="xzqhCancelAfter"
                  @change="xzqhConfirmAfter"/>
      <t-form-item label="银行行别" labelWidth="6rem" requiredMark>
        <t-input v-model="yhHbMc" borderless readonly @click="yhHbIndexShow = true;showAddPage=false"
                 placeholder="请选择银行行别"></t-input>
      </t-form-item>
      <t-form-item label="开户银行" name="yhYyWdMc" labelWidth="6rem" requiredMark>
        <t-input v-model="yhYyWdMc" borderless readonly @click="showKhYhSheet = true"
                 placeholder="请选择开户银行"></t-input>
      </t-form-item>
      <t-popup v-model="showKhYhSheet" placement="bottom">
        <t-search placeholder="输入银行名称筛选" @change="onChange"></t-search>
        <t-picker
            :columns="khYhList"
            @confirm="selectKhYh"
            @cancel="showKhYhSheet = false"
        >
          <template #option="item">{{ item.label }}</template>
        </t-picker>
      </t-popup>
      <t-form-item label="账户名称" name="zhMc" labelWidth="6rem" requiredMark>
        <t-input v-model="zhMc" borderless placeholder="请输入账户名称"></t-input>
      </t-form-item>
      <t-form-item label="账号" labelAlign="left" name="yhZh" requiredMark>
        <t-input v-model="yhZh" borderless placeholder="请输入账号"></t-input>
      </t-form-item>
      <t-form-item label="币种" labelAlign="left" name="bz4Mc" requiredMark>
        <t-input v-model="bz4Mc" borderless readonly @click="showhbBzSheet = true" placeholder="请选择币种"></t-input>
      </t-form-item>
      <t-action-sheet
          v-model="showhbBzSheet"
          :items="hbBzDmbList"
          @selected="onSelecthbBz"
          @cancel="showKhYhSheet = false"
      />
      <t-form-item label="首选缴税账户标识" labelWidth="9.8rem" labelAlign="left" name="sxJsZhBzMc" requiredMark>
        <t-input v-model="sxJsZhBzMc" borderless readonly @click="showsxJsZhBzSheet = true"
                 placeholder="请选择首选缴税账户标识"></t-input>
      </t-form-item>
      <t-action-sheet
          v-model="showsxJsZhBzSheet"
          :items="sfbzDmbList"
          @selected="onSelectsxJsZhBzMc"
          @cancel="showsxJsZhBzSheet = false"
      />
      <t-form-item label="一般退税账户标识" labelWidth="9.8rem" labelAlign="left" name="ybTsZhBzMc" requiredMark>
        <t-input v-model="ybTsZhBzMc" borderless readonly @click="showybTsZhBzSheet = true"
                 placeholder="请选择一般退税账户标识"></t-input>
      </t-form-item>
      <t-action-sheet
          v-model="showybTsZhBzSheet"
          :items="sfbzDmbList"
          @selected="onSelectybTsZhBzMc"
          @cancel="showybTsZhBzSheet = false"
      />
      <t-form-item label="出口退税账户标识" labelWidth="9rem" labelAlign="left" name="ckTsZhBzMc">
        <t-input v-model="ckTsZhBzMc" borderless readonly @click="showckTsZhBzSheet = true"
                 placeholder="请选择出口退税账户标识"></t-input>
      </t-form-item>
      <t-action-sheet
          v-model="showckTsZhBzSheet"
          :items="sfbzDmbList"
          @selected="onSelectckTsZhBzMc"
          @cancel="showckTsZhBzSheet = false"
      />
      <t-form-item label="开户日期" labelAlign="left" name="khRq" labelWidth="6rem" requiredMark>
        <t-input v-model="khRq" borderless readonly @click="showDatePicker3" placeholder="请选择开户日期"></t-input>
      </t-form-item>
      <t-popup v-model="showDate3" placement="bottom">
        <t-date-time-picker
            :value="currentDate3"
            :mode="['date']"
            start="1950-1-1"
            title="请选择开户日期"
            format="YYYY/MM/DD"
            @confirm="confirmAfter3" @cancel="cancelAfter3"
        />
      </t-popup>

      <t-form-item label="备注" labelAlign="left" name="bz">
        <t-textarea class="textarea-sbckzhbg" placeholder="请输入备注" v-model="bz" indicator="true" maxlength="200"/>
      </t-form-item>
      <div class="row" style="margin-top: 2.5rem;text-align: center">
        <t-button theme="primary" @click="showAddPage=false;mainPageShow=true" shape="square" style="width: 8rem;margin-left: 1.6rem">
          <icon name="rollback"/>
          返回
        </t-button>
        <t-button theme="primary" @click="addYhZhXxData" shape="square" style="width: 8rem;margin-left: 1rem">
          <icon name="save"/>
          暂存
        </t-button>
      </div>
    </t-form>
  </div>
  <div class="component-wrap" v-if="yhHbIndexShow">
    <t-indexes :index-list="yhHbDmbIdx">
      <template v-for="(item,i) in yhHbDmbIndex" :key="item.index">
        <t-indexes-anchor :index="item.index"/>
        <t-cell-group>
          <t-cell v-for="(val, i) in item.children" :key="i" @click="selectYhHb(val.label,val.dm)" :title="val.label"/>
        </t-cell-group>
      </template>
    </t-indexes>
  </div>
  <t-dialog
      v-model:visible="noTitleDialogShow"
      confirm-btn="知道了"
      :close-on-overlay-click="false"
      :ononConfirm=dialogConfirmFunc
  >{{ dialogMsg }}
  </t-dialog>
  <div v-for="(item, index) in submitStatusList" :key="index" v-if="submitStatusShow"
       style="width: 100%;margin: auto;position: absolute;top: 30%">
    <t-result :theme="item.theme" :title="item.title" :description="item.description" class="space"/>
  </div>
  <div v-for="(item, index) in submitStatusFailList" :key="index" v-if="submitStatusFailShow"
       style="width: 100%;margin: auto;position: absolute;top: 30%">
    <t-result :theme="item.theme" :title="item.title" :description="item.description" class="space"/>
  </div>
</template>
<script lang="ts">
import pinyin from 'js-pinyin';
import * as qs from "qs";
import { Icon } from 'tdesign-icons-vue-next';
import { reactive, ref } from "vue";
import cssApp from '../../utils/css-app';
import dateUtil from "../../utils/css-dateUtil";
import httpRequest from '../../utils/css-http-dfts';

class ckZhBgVo {
  sbUuId = '';
  yzPzZlDm = '';
  jbr = '';
  bgRq1 = '';
  lrrDm = '';
  xgrDm = '';
  xgRq = '';
  yhZhXxList: any = [];
}

export default {
  name: 'sbfckzhbg',
  components: {Icon},
  data() {
    return {
      submitStatusList: ref([
        {
          title: '提交成功',
          theme: 'success',
          description: '',
        }
      ]),
      submitStatusFailList: ref([
        {
          title: '错误',
          theme: 'error',
          description: '',
        }
      ]),
      submitStatusShow: ref(false),
      submitStatusFailShow: ref(false),
      noTitleDialogShow: ref(false),
      dialogMsg: ref(''),
      dialogConfirmFunc: ref(function () {
      }),
      collapseValue: ref([0]),
      columnsArr: [],//picker数组
      ckZhBgVo: reactive(new ckZhBgVo()),
      showAddPage: ref(false),
      mainPageShow: ref(false),
      nsrSbh: ref(''),
      nsrMc: ref(''),
      pickerShow: ref(false),//显示
      pickerShow1: ref(false),//显示
      yhZhXzDmbList: reactive([]),
      showyhZhXzSheet: ref(false),
      showKhYhSheet: ref(false),
      xzQhDmbList: reactive([]),
      showxzQhSheet: ref(false),
      yhHbDmbList: reactive([]),
      yhHbDmbIdx: ref([]),
      yhHbDmbIndex: ref([]),
      yhHbIndexShow: ref(false),
      yhYeWdDmbList: reactive([]),
      showyhHbSheet: ref(false),
      khYhList: reactive([]),
      khYhListNew: reactive([]),
      khYhListOld: reactive([]),
      hbBzDmbList: reactive([]),
      showhbBzSheet: ref(false),
      czlxDmbList: reactive([]),
      showczlxSheet: ref(false),
      sfbzDmbList: reactive([]),
      yhZhXxList: reactive([]),
      showsxJsZhBzSheet: ref(false),
      showybTsZhBzSheet: ref(false),
      showckTsZhBzSheet: ref(false),
      jbr: ref(''),
      bgRq1: ref(''),
      czlxDm: ref(''),
      czlxMc: ref(''),
      yhZhXzDm: ref(''),
      yhZhXzMc: ref(''),
      yhKhDjZh: ref(''),
      ffRq: ref(''),
      xzQhSzDm: ref(''),
      xzQhSzMc: ref(''),
      yhHbDm: ref(''),
      yhHbMc: ref(''),
      yhYyWdMc: ref(''),
      yhYyWdDm: ref(''),
      zhMc: ref(''),
      yhZh: ref(''),
      bz4: ref(''),
      bz4Mc: ref(''),
      sxJsZhBz: ref(''),
      sxJsZhBzMc: ref(''),
      ybTsZhBz: ref(''),
      ybTsZhBzMc: ref(''),
      ckTsZhBz: ref(''),
      ckTsZhBzMc: ref(''),
      khRq: ref(''),
      bgRq: ref(''),
      zxRq: ref(''),
      bz: ref(''),
      ckZhUuId: ref(''),

      currentRow: ref(''),
      sxJsZhBzRow: ref(0),
      ybTsZhBzRow: ref(0),
      ckTsZhBzRow: ref(0),

      currentDate1: ref(new Date(2023, 0, 1)),
      currentDate2: ref(new Date(2023, 0, 1)),
      currentDate3: ref(new Date(2023, 0, 1)),
      currentDate4: ref(new Date(2023, 0, 1)),
      currentDate5: ref(new Date(2023, 0, 1)),
      minDateLxSsqq: ref(new Date(dateUtil.moment().subtract(50, 'years'))),
      maxDate: ref(new Date(2040, 0, 1)),
      minDateLxSsqz: ref(new Date(dateUtil.moment().subtract(50, 'years'))),
      showDate1: ref(false),
      showDate2: ref(false),
      showDate3: ref(false),
      showDate4: ref(false),
      showDate5: ref(false),

    }
  },
  created() {
    cssApp.showLoading();
    httpRequest.post('/swdj/xdj/sbfCkZhBgCsh.c').then((res: any) => {
      cssApp.closeLoading();
      if (res.success) {
        this.ckZhBgVo.sbUuId = res.repData.sbUuId;
        this.nsrSbh = res.repData.nsrSbh;
        this.nsrMc = res.repData.nsrMc;
        this.yhZhXzDmbList = this.getListName(this.yhZhXzDmbList, res.repData.yhZhXzDmbList, false);
        this.xzQhDmbList = res.repData.xzQhDmbList;
        this.convertXzQh(this.xzQhDmbList);
        this.yhHbDmbList = this.getListName(this.yhHbDmbList, res.repData.yhHbDmbList, false);
        this.assPYIndex(this.yhHbDmbList);
        this.hbBzDmbList = this.getListName(this.hbBzDmbList, res.repData.hbBzDmbList, false);
        this.czlxDmbList = this.getListName(this.czlxDmbList, res.repData.czlxDmbList, false);
        this.sfbzDmbList = this.getListName(this.sfbzDmbList, res.repData.sfbzDmbList, false);

        for (let index = 0; index < res.repData.yhZhXxList.length; index++) {
          const element = res.repData.yhZhXxList[index];
          element.rowId = cssApp.getUUID();
          element.yhZhXzMc = this.getMcByDm(element.yhZhXzDm, res.repData.yhZhXzDmbList);
          element.yhHbMc = this.getMcByDm(element.yhHbDm, res.repData.yhHbDmbList);
          element.bz4Mc = this.getMcByDm(element.bz4, res.repData.hbBzDmbList);
          element.czlxMc = this.getMcByDm(element.czlxDm, res.repData.czlxDmbList);

          this.ckZhBgVo.yhZhXxList.push(element);
        }
        this.mainPageShow = true;
      } else {
        this.showAddPage = false;
        this.mainPageShow = false;
        this.submitStatusFailList[0].description = res.msg;
        this.submitStatusFailShow = true;
      }
    })
  },
  methods: {
    alertDig(message: string, thenFunc?: any) {
      this.dialogMsg = message;
      if (thenFunc) this.dialogConfirmFunc = thenFunc;
      else this.dialogConfirmFunc = function () {
      }
      this.noTitleDialogShow = true;
    },
    assPYIndex(inList: any) {
      if (!inList) return [];
      const sortArr = ['Z', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'W', 'X', 'Y']
      for (let sortLetter of sortArr) {
        for (let i = 0; i < inList.length; i++) {
          let firstLetter = pinyin.getCamelChars(inList[i].mc).substring(0, 1);
          if (firstLetter === sortLetter) {
            let hasLetterFlag = false;
            for (let item of this.yhHbDmbIndex) {
              if (item.index === sortLetter) {
                hasLetterFlag = true;
                break;
              }
            }
            if (hasLetterFlag) {
              for (let item of this.yhHbDmbIndex) {
                if (item.index === sortLetter) {
                  item.children.push(inList[i]);
                  break;
                }
              }
            } else {
              this.yhHbDmbIndex.push({
                index: sortLetter,
                children: [inList[i]]
              });
            }
          }
        }
      }
      this.yhHbDmbIdx = this.yhHbDmbIndex.map((item: any) => item.index);
    },
    // 在行政区划中增加label适应tdesign
    convertXzQh(xzQhDmList: any) {
      if (xzQhDmList)
        for (let i = 0; i < xzQhDmList.length; i++) {
          xzQhDmList[i].label = xzQhDmList[i].text;
          this.convertXzQh(xzQhDmList[i].children);
        }
    },
    getMcByDm(code: any, array: any) {
      for (let index = 0; index < array.length; index++) {
        const element = array[index];
        if (element.dm === code) {
          return element.mc;
        }
      }
      return "";
    },
    getListName(list: any, reqList: any, flag: boolean) {
      list = reqList;
      for (let index = 0; index < reqList.length; index++) {
        if (flag) {
          list[index].name = (reqList[index].DM == null ? reqList[index].dm : reqList[index].DM) + ' | ' + (reqList[index].MC == null ? reqList[index].mc : reqList[index].MC);
        } else {
          list[index].name = reqList[index].MC == null ? reqList[index].mc : reqList[index].MC;
        }
        list[index].label = list[index].name;
      }
      return list;
    },
    changeKey(reqList: any) {
      let list = reqList;
      for (let index = 0; index < reqList.length; index++) {
        // list[index].mc = reqList[index].MC
        // list[index].dm = reqList[index].DM
        list[index].label = reqList[index].MC
        list[index].value = reqList[index].DM
      }
      return list;
    },
    baseCheck() {
      if (!cssApp.checkObjValue(this.ckZhBgVo.jbr)) {
        this.alertDig('请填写经办人!')
        return false;
      }
      if (!cssApp.isChineseAndLetters(this.ckZhBgVo.jbr)) {
        this.alertDig('经办人信息填写有误,请核对后重试!')
        return false;
      }
      if (!cssApp.checkObjValue(this.ckZhBgVo.bgRq1)) {
        this.alertDig('请填写报告日期!')
        return false;
      }
      this.sxJsZhBzRow = 0;
      this.ybTsZhBzRow = 0;
      this.ckTsZhBzRow = 0;
      for (let index = 0; index < this.ckZhBgVo.yhZhXxList.length; index++) {
        const element = this.ckZhBgVo.yhZhXxList[index];
        if (element.czlxDm != "3" && element.sxJsZhBz == "Y") {
          this.sxJsZhBzRow++;
        }
        if (element.czlxDm != "3" && element.ybTsZhBz == "Y") {
          this.ybTsZhBzRow++;
        }
        if (element.czlxDm != "3" && element.ckTsZhBz == "Y") {
          this.ckTsZhBzRow++;
        }
        if (this.sxJsZhBzRow > 1) {
          this.alertDig('首选缴税账户标识必须唯一，请核对账户信息!')
          return false;
        }
        if (this.ybTsZhBzRow > 1) {
          this.alertDig('一般退税账户标识必须唯一，请核对账户信息!')
          return false;
        }
        if (this.ckTsZhBzRow > 1) {
          this.alertDig('出口退税账户标识必须唯一，请核对账户信息!')
          return false;
        }
      }
      return true;
    }, submitData() {
      if (this.baseCheck()) {
        cssApp.showLoading(10000);
        httpRequest.post('/swdj/xdj/sbfCkZhBgSave.c', this.ckZhBgVo).then((res: any) => {
          cssApp.clearToast();
          if (res.success) {
            this.showAddPage = false;
            this.mainPageShow = false;
            this.submitStatusShow = true;
            // this.$router.push('/success/' + res.msg);
          } else {
            cssApp.errToast(res.msg);
          }
        });
      }
    }, showDatePicker1() {
      this.showDate1 = true;
    }, cancelAfter1() {
      this.showDate1 = false;
    }, confirmAfter1(value: any) {
      this.ckZhBgVo.bgRq1 = dateUtil.getFormatDateStr(value, 'YYYY/MM/DD');
      this.showDate1 = false;
    }, showDatePicker2() {
      if (this.ffRq == "") {
        this.ffRq = new Date(2040, 0, 1);
      }
      this.showDate2 = true;
    }, cancelAfter2() {
      this.showDate2 = false;
    }, confirmAfter2(value: any) {
      this.ffRq = dateUtil.getFormatDateStr(value, 'YYYY/MM/DD');
      this.showDate2 = false;
    }, showDatePicker3() {
      this.showDate3 = true;
    }, cancelAfter3() {
      this.showDate3 = false;
    }, confirmAfter3(value: any) {
      this.khRq = dateUtil.getFormatDateStr(value, 'YYYY/MM/DD');
      this.showDate3 = false;
    }, showDatePicker4() {
      this.showDate4 = true;
    }, cancelAfter4() {
      this.showDate4 = false;
    }, confirmAfter4(value: any) {
      this.bgRq = dateUtil.getFormatDateStr(value, 'YYYY/MM/DD');
      this.showDate4 = false;
    }, showDatePicker5() {
      this.showDate5 = true;
    }, cancelAfter5() {
      this.showDate5 = false;
    }, confirmAfter5(value: any) {
      this.zxRq = dateUtil.getFormatDateStr(value, 'YYYY/MM/DD');
      this.showDate5 = false;
    }, selectYhHb(mc: any, dm: any) {
      this.yhHbIndexShow = false;
      this.showAddPage = true;
      this.yhHbMc = mc;
      this.yhHbDm = dm;
      this.jdInitData(true);
    }, selectKhYh(value: any, context: any) {
      this.showKhYhSheet = false;
      this.yhYyWdMc = context.label;
      this.yhYyWdDm = value[0];
    }, xzqhConfirmAfter(value: any, options: any) {
      let index = options.length;
      if (1 == index) {
        this.xzQhSzMc = options[0].text;
        this.xzQhSzDm = options[0].value;
      } else if (2 == index) {
        this.xzQhSzMc = options[0].text + "(" + options[1].text + ")";
        this.xzQhSzDm = options[0].value + "|" + options[1].value;
      }
      this.showxzQhSheet = false;
      this.jdInitData(true);
    }, xzqhCancelAfter() {
      this.showxzQhSheet = false;
    }, jdInitData(resetFlag: boolean) {
      if (this.xzQhSzDm != "" && this.yhHbDm != "") {
        httpRequest.post('/swdj/xdj/queryKhYhByXzQh.c', qs.stringify({
          xzQhSzDm: this.xzQhSzDm,
          yhHbDm: this.yhHbDm
        })).then((res: any) => {
          this.khYhList = [];
          cssApp.clearToast();
          if (res.success) {
            this.khYhList = this.changeKey(this.getListName(this.yhYeWdDmbList, res.repData.yhYeWdDmbList));
            this.khYhListOld = this.khYhList;
            if (resetFlag) {
              this.yhYyWdMc = "";
              this.yhYyWdDm = "";
            }
          }
        })
      }

    }, addYhZhXx(item: any) {
      if (cssApp.checkObjValue(item.yhZhXzDm)) {
        if (item.czlxDm == "1") {
          this.czlxDmbList = [{dm: "1", mc: "新增", name: "新增", label: "新增"}];
          this.czlxDm = "1";
          this.czlxMc = "新增";
        } else {
          this.czlxDmbList = [{dm: "2", mc: "修改", name: "修改", label: "修改"}, {
            dm: "3",
            mc: "删除",
            name: "删除",
            label: "删除"
          }];
          this.czlxDm = item.czlxDm;
          this.czlxMc = item.czlxMc;
        }

        this.yhZhXzDm = item.yhZhXzDm;
        this.yhZhXzMc = item.yhZhXzMc;
        this.yhKhDjZh = item.yhKhDjZh;
        this.ffRq = item.ffRq;
        this.xzQhSzDm = item.xzQhSzDm;
        this.xzQhSzMc = item.xzQhSzMc;
        this.yhHbDm = item.yhHbDm;
        this.yhHbMc = item.yhHbMc;
        this.yhYyWdDm = item.yhYyWdDm;
        this.yhYyWdMc = item.yhYyWdMc;
        this.zhMc = this.nsrMc;
        this.yhZh = item.yhZh;
        this.bz4 = item.bz4;
        this.bz4Mc = item.bz4Mc;
        this.sxJsZhBz = item.sxJsZhBz;
        this.ybTsZhBz = item.ybTsZhBz;
        this.ckTsZhBz = item.ckTsZhBz;
        this.sxJsZhBzMc = item.sxJsZhBzMc;
        this.ybTsZhBzMc = item.ybTsZhBzMc;
        this.ckTsZhBzMc = item.ckTsZhBzMc;
        this.khRq = item.khRq;
        this.bgRq = item.bgRq;
        this.zxRq = item.zxRq;
        this.bz = item.bz;
        this.ckZhUuId = item.ckZhUuId;
        this.yhZhXzMc = item.yhZhXzMc;
        this.yhYyWdMc = item.yhYyWdMc;
      } else {
        this.czlxDmbList = [{dm: "1", mc: "新增", name: "新增", label: "新增"}];
        this.czlxDm = "1";
        this.czlxMc = "新增";
        this.yhZhXzDm = "";
        this.yhZhXzMc = "";
        this.yhKhDjZh = "0";
        this.ffRq = "";
        this.xzQhSzDm = "";
        this.xzQhSzMc = "";
        this.yhHbDm = "";
        this.yhHbMc = "";
        this.yhYyWdDm = "";
        this.zhMc = this.nsrMc;
        this.yhZh = "";
        this.bz4 = "";
        this.bz4Mc = "";
        this.sxJsZhBz = "Y";
        this.ybTsZhBz = "Y";
        this.ckTsZhBz = "N";
        this.sxJsZhBzMc = "是";
        this.ybTsZhBzMc = "是";
        this.ckTsZhBzMc = "否";
        this.khRq = "";
        this.bgRq = "";
        this.zxRq = "";
        this.bz = "";
        this.ckZhUuId = "";
        this.yhZhXzMc = "";
        this.yhYyWdMc = "";
      }
      this.jdInitData(false);
      this.showAddPage = true;
      this.mainPageShow = false;
    }, addYhZhXxData() {
      if (this.baseCheckYhZhXx()) {
        let uuid = cssApp.getUUID();
        this.ckZhBgVo.yhZhXxList.map((item: any, index: number) => {
          if (item.rowId === this.currentRow && item.ckZhUuId === this.ckZhUuId) {
            this.ckZhBgVo.yhZhXxList.splice(index, 1);
          }
        });
        this.ckZhBgVo.yhZhXxList.unshift({
          rowId: uuid,
          "czlxDm": this.czlxDm,
          "czlxMc": this.czlxMc,
          "yhZhXzDm": this.yhZhXzDm,
          "yhZhXzMc": this.yhZhXzMc,
          "yhKhDjZh": this.yhKhDjZh,
          "ffRq": this.ffRq,
          "xzQhSzDm": this.xzQhSzDm,
          "xzQhSzMc": this.xzQhSzMc,
          "yhHbDm": this.yhHbDm,
          "yhHbMc": this.yhHbMc,
          "yhYyWdDm": this.yhYyWdDm,
          "zhMc": this.zhMc,
          "yhZh": this.yhZh,
          "bz4": this.bz4,
          "bz4Mc": this.bz4Mc,
          "sxJsZhBz": this.sxJsZhBz,
          "ybTsZhBz": this.ybTsZhBz,
          "ckTsZhBz": this.ckTsZhBz,
          "sxJsZhBzMc": this.sxJsZhBzMc,
          "ybTsZhBzMc": this.ybTsZhBzMc,
          "ckTsZhBzMc": this.ckTsZhBzMc,
          "khRq": this.khRq,
          "bgRq": this.bgRq,
          "zxRq": this.zxRq,
          "bz": this.bz,
          "ckZhUuId": this.ckZhUuId,
          "yhYyWdMc": this.yhYyWdMc,
        });
        this.showAddPage = false;
        this.mainPageShow = true;
        this.currentRow = uuid;
      }

    }, onSelectczlx(item: any) {
      this.showczlxSheet = false;
      this.czlxMc = item.mc;
      this.czlxDm = item.dm;
    }, onSelectYhZhXz(item: any) {
      this.showyhZhXzSheet = false;
      this.yhZhXzMc = item.mc;
      this.yhZhXzDm = item.dm;
    }, onSelecthbBz(item: any) {
      this.showhbBzSheet = false;
      this.bz4Mc = item.mc;
      this.bz4 = item.dm;
    }, onSelectsxJsZhBzMc(item: any) {
      this.showsxJsZhBzSheet = false;
      this.sxJsZhBzMc = item.mc;
      this.sxJsZhBz = item.dm;
    }, onSelectybTsZhBzMc(item: any) {
      this.showybTsZhBzSheet = false;
      this.ybTsZhBzMc = item.mc;
      this.ybTsZhBz = item.dm;
    }, onSelectckTsZhBzMc(item: any) {
      this.showckTsZhBzSheet = false;
      this.ckTsZhBzMc = item.mc;
      this.ckTsZhBz = item.dm;
    }, baseCheckYhZhXx() {
      const nowDate = dateUtil.getFormatDateStr(new Date(), "YYYYMMDD");
      const mrDate = dateUtil.getFormatDateStr(new Date(), "YYYY/MM/DD");
      if (!cssApp.checkObjValue(this.czlxDm)) {
        this.alertDig('请选择操作类型!')
        return false;
      }
      if (!cssApp.checkObjValue(this.yhZhXzDm)) {
        this.alertDig('请选择账户性质!')
        return false;
      }
      if (!cssApp.checkObjValue(this.yhKhDjZh)) {
        this.alertDig('请填写银行开户登记证号!')
        return false;
      }
      if (!cssApp.checkObjValue(this.ffRq)) {
        this.alertDig('请填写发放日期!')
        return false;
      }
      if (nowDate < this.ffRq.replace("/", "").replace("-", "")) {
        this.alertDig('发放日期应小于当前日期!')
        return false;
      }
      if (!cssApp.checkObjValue(this.xzQhSzDm)) {
        this.alertDig('请选择行政区划!')
        return false;
      }
      if (!cssApp.checkObjValue(this.yhHbDm)) {
        this.alertDig('请选择银行行别!')
        return false;
      }
      if (!cssApp.checkObjValue(this.yhYyWdDm)) {
        this.alertDig('请选择开户银行!')
        return false;
      }
      if (!cssApp.checkObjValue(this.zhMc)) {
        this.alertDig('请填写账户名称!')
        return false;
      }
      if (this.zhMc != this.nsrMc) {
        this.alertDig('账户名称应与纳税人名称保持一致!')
        return false;
      }
      if (!cssApp.checkObjValue(this.yhZh)) {
        this.alertDig('请填写账号!')
        return false;
      }
      if (!cssApp.isNumeric(this.yhZh)) {
        this.alertDig('银行账号填写有误，请核对后重试!')
        return false;
      }

      if (!cssApp.checkObjValue(this.bz4)) {
        this.alertDig('请填写币种!')
        return false;
      }
      if (!cssApp.checkObjValue(this.sxJsZhBz)) {
        this.alertDig('请选择首选缴税账户标识!')
        return false;
      }
      if (!cssApp.checkObjValue(this.ybTsZhBz)) {
        this.alertDig('请选择一般退税账户标识!')
        return false;
      }
      if (!cssApp.checkObjValue(this.khRq)) {
        this.alertDig('请填写开户日期!')
        return false;
      }
      if (!cssApp.checkObjValue(this.bgRq) && this.czlxDm != "1") {
        this.bgRq = mrDate;
      }
      if (!cssApp.checkObjValue(this.zxRq) && this.czlxDm == "3") {
        this.zxRq = mrDate;
      }
      if (this.czlxDm != "3") {
        this.zxRq = "";
      }
      return true;
    }, updateYhZhXx() {
      this.ckZhBgVo.yhZhXxList.map((item: any) => {
        if (item.rowId === this.currentRow) {
          this.addYhZhXx(item);
        }
      });
    }, removeYhZhXx() {
      this.ckZhBgVo.yhZhXxList.map((item: any, index: number) => {
        if (item.rowId === this.currentRow) {
          this.ckZhBgVo.yhZhXxList.splice(index, 1);
        }
      });
    },
    collapseChange(val: any) {
      this.collapseValue = val;
    },
    onChange(val: any) {
      this.khYhListNew = [];
      this.khYhList = this.khYhListOld;
      for (let i = 0; i < this.khYhList.length; i++) {
        if (this.khYhList[i].name.includes(val)) {
          this.khYhListNew.push(this.khYhList[i]);
        }
      }
      this.khYhList = this.khYhListNew;
    },
  }
}

</script>
<style lang="less">
.t-demo-iconfont {
  .t-icon {
    margin-right: 24px;
  }
}

.--td-collapse-content-line-height {
  line-height: 20px;
}

.component-wrap {
  height: calc(100vh - 50px);
}

.row {
  display: flex;
  padding: 0 16px;
}

.row + .row {
  margin-top: 16px;
}

.t-button + .t-button {
  margin-left: 16px;
}

.textarea-sbckzhbg {
  height: 128px;
}

.t-result__description {
  max-width: 300px;
}

.t-button + .t-button {
  margin-left: 0;
}
</style>
