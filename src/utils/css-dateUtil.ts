/**
 * 时间日期工具类
 */
import moment from 'moment';
import cssApp from './css-app';

export default {
    moment,
    /**
     * 获取格式化的日期字符串
     * @param {String} format 默认YYYY-MM-DD
     * @returns 格式化后的日期字符串
     */
    getCurrentDateStr(format: string) {
        if (!cssApp.checkObjValue(format)) {
            format = "YYYY/MM/DD";
        }
        return moment().format(format);
    },

    /****
     * 获取本月最后一天
     */
    getLastDayForMonth() {
        return moment().endOf("month").format("YYYY/MM/DD");
    },

    getFormatDateStr(date: any, format: string) {
        if (!cssApp.checkObjValue(format)) {
            format = "YYYY/MM/DD";
        }
        return moment(date).format(format);
    },


    /***
     * 根据当前日期获取所属期
     * @returns 字符数组，0 所属期起 1所属期止
     */
    getSsq() {
        let arr = new Array();
        let n = 1;
        if (new Date().getMonth() == 0 || new Date().getMonth() == 3 || new Date().getMonth() == 6 || new Date().getMonth() == 9) {
            n = 3;
        }
        arr.push(moment(new Date()).subtract(n, 'months').startOf("month").format("YYYY/MM/DD"));
        arr.push(moment(new Date()).subtract(n, 'months').endOf("month").format("YYYY/MM/DD"));
        return arr;
    },

    /**
     * 获取本年1月1号
     * @returns XXX年1月1日期 字符类型
     */
    getFirstDayOfThisYer() {
        return moment().startOf("year").format("YYYY/MM/DD");
    },

    /**
     * 获取本周周一和周日日期
     */
    getCurrentWeekStartAndEnd() {
        const start = moment().weekday(1).format('YYYY-MM-DD') // 本周一
        const end = moment().weekday(7).format('YYYY-MM-DD') // 本周日
        return [start, end]
    },

    /**
     * 根据日期获取所在周的开始和结束日期
     * @param date
     * @returns {string[]}
     */
    getWeekStartAndEndByDate(date: string) {
        const nowData = new Date(date)
        // 获取今天的是周几
        let currentDay = nowData.getDay()
        // 把currentDay == 0赋值给周日
        if (currentDay === 0) {
            currentDay = 7
        }
        // 获取周一的时间戳
        const monDayTime = nowData.getTime() - (currentDay - 1) * 24 * 60 * 60 * 1000
        // 获取周日的时间戳
        const sunDayTime = nowData.getTime() + (7 - currentDay) * 24 * 60 * 60 * 1000

        return [moment(monDayTime).format('YYYY-MM-DD'), moment(sunDayTime).format('YYYY-MM-DD')]
    },

    /**
     * 获取前 i 周的周一和周日日期，并以数组的方式返回。
     * 当 i=1，获取的是上周一和上周日的日期；
     * 当 i=2，获取的是上上周一和上上周日的日期
     * ...以此类推
     * @param i
     */
    getLastWeek(i: number) {
        const weekOfDay = parseInt(moment().format('E'))// 计算今天是这周第几天
        const last_monday = moment().subtract(weekOfDay + 7 * i - 1, 'days').format('YYYY-MM-DD')// 周一日期
        const last_sunday = moment().subtract(weekOfDay + 7 * (i - 1), 'days').format('YYYY-MM-DD')// 周日日期
        return [last_monday, last_sunday]
    },

    /**
     * 获取后 i 周的周一和周日日期，并以数组的方式返回。
     * 当 i=1，获取的是下周一和下周日的日期；
     * 当 i=2，获取的是下下周一和下下周日的日期
     * ...以此类推
     * @param i
     */
    getNextWeek(i: number) {
        const weekOfDay = parseInt(moment().format('E'))// 计算今天是这周第几天
        const next_monday = moment().add((7 - weekOfDay) + 7 * (i - 1) + 1, 'days').format('YYYY-MM-DD')// 周一日期
        const next_sunday = moment().add((7 - weekOfDay) + 7 * i, 'days').format('YYYY-MM-DD')// 周日日期
        return [next_monday, next_sunday]
    },

    /**
     * 获取本周所有日期
     * @returns {*[]}
     */
    getCurrentWeekDates() {
        // 本周、下一周日期
        const nowDate = new Date()
        let currentFirstDate = new Date(nowDate)
        const addDate = function (date: any, n: number) {
            date.setDate(date.getDate() + n)
            return date
        }
        const setDate = function (date: any) {
            let week = date.getDay() - 1
            date = addDate(date, week * -1)
            currentFirstDate = new Date(date)
            let weekList: any[] = [];
            for (let i = 0; i < 7; i++) {
                weekList[i] = moment(i === 0 ? date : addDate(date, 1)).format('YYYY-MM-DD')
            }
            return weekList
        }
        // 本周
        return setDate(addDate(currentFirstDate, 0))
    },

    /**
     * 根据日期获取星期几字符串
     * @param date 日期字符串（如：2020-05-02）
     * @returns {String}
     */
    getWeekStr(date: string) {
        const weekDay = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
        const myDate = new Date(Date.parse(date))
        return weekDay[myDate.getDay()]
    },


    /**
     * 获取两个日期间的所有日期
     * @param start
     * @param end
     * @returns {*[]}
     */
    getAllDate(start: any, end: any) {
        // 初始化日期列表，数组
        const diffdate: any[] = []
        let i = 0
        // 开始日期小于等于结束日期,并循环
        while (start <= end) {
            diffdate[i] = start

            // 获取开始日期时间戳
            const stime_ts = new Date(start).getTime()

            // 增加一天时间戳后的日期
            const next_date = stime_ts + (24 * 60 * 60 * 1000)

            // 拼接年月日，这里的月份会返回（0-11），所以要+1
            const next_dates_y = new Date(next_date).getFullYear() + '-'
            const next_dates_m = (new Date(next_date).getMonth() + 1 < 10) ? '0' + (new Date(next_date).getMonth() + 1) + '-' : (new Date(next_date).getMonth() + 1) + '-'
            const next_dates_d = (new Date(next_date).getDate() < 10) ? '0' + new Date(next_date).getDate() : new Date(next_date).getDate()

            start = next_dates_y + next_dates_m + next_dates_d

            // 增加数组key
            i++
        }
        return diffdate
    }


}
