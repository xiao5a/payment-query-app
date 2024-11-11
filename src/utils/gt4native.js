const d = function() {
  const h = "gt4/taxapp", s = function() {
    const e = navigator.userAgent;
    return {
      versions: function() {
        return {
          ios: !!e.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/),
          android: e.indexOf("Android") > -1,
          harmonyos: e.indexOf("Harmony") > -1 || e.indexOf("harmony") > -1
        };
      }(),
      language: (navigator.browserLanguage || navigator.language).toLowerCase(),
      isGtApp() {
        const t = e && e.toLowerCase();
        return !!(t && t.indexOf(h) !== -1);
      },
      isMyApp(t) {
        const n = e && e.toLowerCase();
        return t = t && t.toLowerCase(), !!(t && n && n.indexOf(t) !== -1);
      }
    };
  }();
  function l(e) {
    if (typeof e == "string")
      try {
        const t = JSON.parse(e);
        return !!(typeof t == "object" && t);
      } catch (t) {
        return console.log(`error：${e}!!!${t}`), !1;
      }
  }
  const m = {
    version: "1.2.0"
  }, p = {};
  let S = 0;
  const u = {}, c = {
    set(e, t) {
      this[e] = t;
    },
    get(e) {
      return this[e];
    },
    delete(e) {
      delete this[e];
    }
  };
  function v(e, t) {
    p[e] = t;
  }
  function w(e) {
    f("onPageBackHandler"), v("onPageBackHandler", e);
  }
  function f(e, t, n) {
    if (n && !(s.versions.ios || s.versions.android || s.versions.harmonyos)) {
      n(e, "", {
        msg: "nativeFunction方法不支持在pc端调用,请在app内调用",
        code: "1001"
      });
      return;
    }
    g({
      type: e,
      argument: t
    }, n);
  }
  function y(e, t, n, i) {
    if (e && e.length > 0) {
      const a = u[e];
      if (a) {
        l(i) && (i = JSON.parse(i)), i && i.msg && i.msg.length > 0 ? a(t, n, i) : a(t, n), delete u[e];
        const o = t + e;
        c.get(o) && c.delete(o);
      }
    }
  }
  function b(e, t, n) {
    const i = e;
    c.get(i) && (c.get(i)(e, t, n), c.delete(i));
  }
  function R(e, t, n) {
    let i;
    e && e.length > 0 ? i = function(o) {
      g({
        responseId: e,
        type: t,
        argument: o
      });
    } : i = function() {
    };
    const a = p[t];
    a && a(n, i);
  }
  function B(e) {
    return e || (e = {}), Object.entries(e).map(([t, n]) => `${encodeURIComponent(t)}=${encodeURIComponent(typeof n == "object" ? JSON.stringify(n) : n)}`).join("&");
  }
  const C = /* @__PURE__ */ function() {
    return {
      nativeRouter(e, t, n) {
        const i = B(t), o = {
          data: e.indexOf("?") === -1 ? `${e}?${i}` : `${e}&${i}`
        };
        f("nativeRouter", o, n);
      },
      nativeSaveData(e, t) {
        this.nativeRouter("/commonService/nativeSaveData", e, t);
      },
      nativeGetData(e, t) {
        this.nativeRouter("/commonService/nativeGetData", e, t);
      },
      callPhone(e, t) {
        this.nativeRouter("/commonService/callPhone", e, t);
      },
      openView(e, t) {
        const n = {};
        Object.assign(n, e);
        const i = n.url;
        delete n.url, this.nativeRouter(i, n, t);
      },
      closeView(e, t) {
        this.nativeRouter("/commonService/closeView", e, t);
      },
      navBarTitle(e, t) {
        this.nativeRouter("/commonService/navBarTitle", e, t);
      },
      navBarControl(e, t) {
        this.nativeRouter("/commonService/navBarControl", e, t);
      },
      navBarHidden(e, t) {
        this.nativeRouter("/commonService/navBarHidden", e, t);
      },
      navBarVisibility(e, t) {
        this.nativeRouter("/commonService/navBarVisibility", e, t);
      },
      orientationChange(e, t) {
        this.nativeRouter("/commonBiz/orientationChange", e, t);
      },
      getStatusBarHeight(e, t) {
        this.nativeRouter("/commonService/getStatusBarHeight", e, t);
      },
      checkApp(e, t) {
        this.nativeRouter("/commonService/checkApp", e, t);
      },
      openApp(e, t) {
        this.nativeRouter("/commonService/openApp", e, t);
      },
      openURLWithExternalBrowser(e, t) {
        this.nativeRouter("/commonService/openURLWithExternalBrowser", e, t);
      },
      nativeGetAppVersion(e, t) {
        this.nativeRouter("/commonService/nativeGetAppVersion", e, t);
      },
      nativeSaveImageToGallery(e, t) {
        this.nativeRouter("/commonService/nativeSaveImageToGallery", e, t);
      }
    };
  }(), G = /* @__PURE__ */ function() {
    return {
      previewBack(e) {
        v(_regiseredJSTypes.RegiseredJSTypePreviewBack, e);
      }
    };
  }();
  function J() {
    return m;
  }
  function g(e, t) {
    let { argument: n } = e;
    l(n) && (n = JSON.parse(n)), e.argument = n || "", e.callback = "", e.metaInfo = m, O(e, t);
  }
  function O(e, t) {
    const n = `SMGJS_${S++}_${(/* @__PURE__ */ new Date()).getTime()}`;
    e.callBackId = n, t && (c.set(e.type + n, t), u[n] = t);
    let i = JSON.stringify(e);
    const a = JSON.stringify(e.metaInfo);
    let o = e.argument;
    if (typeof o != "string" && typeof o == "object" && (o = JSON.stringify(o)), s.versions.android)
      try {
        android.exec(e.callBackId, e.type, o, a, e.responseId);
      } catch (r) {
        android.exec(e.type, o);
      }
    else if (s.versions.ios)
      if (i = encodeURI(i), window.webkit)
        window.webkit.messageHandlers.webkitpostnotification.postMessage(i);
      else {
        let r;
        const k = `webkitpostnotification:${i}`;
        r = document.createElement("iframe"), r.setAttribute("src", k), r.setAttribute("style", "display:none;"), r.setAttribute("height", "0px"), r.setAttribute("width", "0px"), r.setAttribute("frameborder", "0"), document.body.appendChild(r), r.parentNode.removeChild(r), r = null;
      }
    else
      s.versions.harmonyos && harmonyJSI.exec(e.type, o, e.callBackId, e.responseId, a);
  }
  return {
    registerHandler: v,
    registerPageBackHandler: w,
    SMGNativeCallback: b,
    nativeCallback: y,
    nativeFunction: f,
    nativeCallRegisteredJs: R,
    commonuseTypes: C,
    commonJSTypes: G,
    getNativeMetaInfo: J,
    isGtApp: s.isGtApp,
    isMyApp: s.isMyApp,
    mobilePlatform: s.versions
  };
}();
window.nativeCallback || (window.nativeCallback = d.SMGNativeCallback);
window.SMGNativeJS || (window.SMGNativeJS = d);
export {
  d as default
};
