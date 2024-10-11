function getuuid(len, radix) {
    if (len == null) {
        len = 32;

    }
    if (radix == null) radix = 16;
    var chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'.split('');
    var uuid = [],
        i;
    radix = radix || chars.length;

    if (len) {
        // Compact form
        for (i = 0; i < len; i++) uuid[i] = chars[0 | Math.random() * radix];
    } else {
        // rfc4122, version 4 form
        var r;

        // rfc4122 requires these characters
        uuid[8] = uuid[13] = uuid[18] = uuid[23] = '-';
        uuid[14] = '4';

        // Fill in random data.  At i==19 set the high bits of clock sequence as
        // per rfc4122, sec. 4.1.5
        for (i = 0; i < 36; i++) {
            if (!uuid[i]) {
                r = 0 | Math.random() * 16;
                uuid[i] = chars[(i == 19) ? (r & 0x3) | 0x8 : r];
            }
        }
    }

    return uuid.join('');
}

Date.prototype.format = function(fmt) {
    var o = {
        "M+": this.getMonth() + 1, //月份
        "d+": this.getDate(), //日
        "h+": this.getHours(), //小时
        "m+": this.getMinutes(), //分
        "s+": this.getSeconds(), //秒
        "q+": Math.floor((this.getMonth() + 3) / 3), //季度
        "S": this.getMilliseconds() //毫秒
    };
    if (/(y+)/.test(fmt)) {
        fmt = fmt.replace(RegExp.$1, (this.getFullYear() + "").substr(4 - RegExp.$1.length));
    }
    for (var k in o) {
        if (new RegExp("(" + k + ")").test(fmt)) {
            fmt = fmt.replace(RegExp.$1, (RegExp.$1.length == 1) ? (o[k]) : (("00" + o[k]).substr(("" + o[k]).length)));
        }
    }
    return fmt;
}

export function getReqInfo(tran_id, taxML) {
    var reqInfo = {
        "head": {
            "tran_id": tran_id,
            "channel_id": "HBSW.NFWB.DZSWJ",
            "tran_seq": getuuid(),
            "tran_date": new Date().format('yyyyMMdd'),
            "tran_time": parseInt(new Date().getTime() / 10000),
            "expand": [{
                    "name": "identityType",
                    "value": "Hbswwb#476"
                },
                {
                    "name": "sjry",
                    "value": "mobile2021"
                },
                {
                    "name": "sjjg",
                    "value": "14200000000"
                },
                {
                    "name": "lrry",
                    "value": "DZSWJ2022021"
                }
            ]
        },
        "body": taxML
    };
    return reqInfo;
}