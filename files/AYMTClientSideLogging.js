__d(
  "AYMTClientSideLogging",
  [
    "AYMTTipDismissalNotifier",
    "AYMTTipImpressionNotifier",
    "AsyncRequest",
    "ThisControllerNoLongerExists",
    "XAYMTMultiTipAsyncClickControllerRouteBuilder",
    "XAYMTTipImpressionLoggerAsyncControllerRouteBuilder",
    "XAYMTTipTourCompleteLoggerAsyncControllerRouteBuilder",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var a = r("XAYMTTipImpressionLoggerAsyncControllerRouteBuilder").buildUri(
        {
          tip_id: e,
          channel_id: t != null ? t : void 0,
          extra_data: n != null ? n : void 0,
        },
      );
      (new (r("AsyncRequest"))()
        .setURI(a)
        .setAllowCrossPageTransition(!0)
        .send(),
        o("AYMTTipImpressionNotifier").notifyTipImpression(e));
    }
    function s(e, t) {
      var n = r("XAYMTMultiTipAsyncClickControllerRouteBuilder").buildUri({
        tip_id: e,
        channel_id: t != null ? t : void 0,
        target: "xout",
        handled_delete: !0,
      });
      (new (r("AsyncRequest"))()
        .setURI(n)
        .setAllowCrossPageTransition(!0)
        .send(),
        o("AYMTTipDismissalNotifier").notifyTipDismissal(e));
    }
    function u(e, t, n) {
      var o = r("XAYMTMultiTipAsyncClickControllerRouteBuilder").buildUri({
        tip_id: e,
        channel_id: t != null ? t : void 0,
        target: "click",
        extra_data: n != null ? n : void 0,
      });
      new (r("AsyncRequest"))()
        .setURI(o)
        .setAllowCrossPageTransition(!0)
        .send();
    }
    function c(e, t) {
      var n = o("ThisControllerNoLongerExists")
        .__DEADBUILDER__("12a2ms04p")
        .setString("tip_id", e)
        .setString("channel_id", t)
        .getURI();
      new (r("AsyncRequest"))()
        .setURI(n)
        .setAllowCrossPageTransition(!0)
        .send();
    }
    function d(e, t) {
      var n, o;
      if (e != null) {
        var a = r("XAYMTMultiTipAsyncClickControllerRouteBuilder").buildUri({
          tip_id: (n = e.tip_id) != null ? n : void 0,
          channel_id: (o = e.channel_id) != null ? o : void 0,
          aymt_data: JSON.stringify(e),
          target: "click",
          message: t != null ? t : void 0,
        });
        new (r("AsyncRequest"))()
          .setURI(a)
          .setAllowCrossPageTransition(!0)
          .send();
      }
    }
    function m(e, t) {
      var n, a;
      if (e != null) {
        var i = r(
          "XAYMTTipImpressionLoggerAsyncControllerRouteBuilder",
        ).buildUri({
          tip_id: (n = e.tip_id) != null ? n : void 0,
          channel_id: (a = e.channel_id) != null ? a : void 0,
          aymt_data: JSON.stringify(e),
          message: t != null ? t : void 0,
        });
        (new (r("AsyncRequest"))()
          .setURI(i)
          .setAllowCrossPageTransition(!0)
          .send(),
          o("AYMTTipImpressionNotifier").notifyTipImpression(e.tip_id));
      }
    }
    function p(e, t, n) {
      (n === void 0 && (n = !0),
        f(e, { message: t, shouldNotifyTipDismissal: n }));
    }
    function _(e, t) {
      (t === void 0 && (t = !0),
        f(e, { shouldLogXout: !1, shouldNotifyTipDismissal: t }));
    }
    function f(e, t) {
      var n,
        a,
        i = t.message,
        l = t.shouldLogXout,
        s = l === void 0 ? !0 : l,
        u = t.shouldNotifyTipDismissal,
        c = u === void 0 ? !0 : u;
      if (e != null) {
        var d = r("XAYMTMultiTipAsyncClickControllerRouteBuilder").buildUri({
          tip_id: (n = e.tip_id) != null ? n : void 0,
          channel_id: (a = e.channel_id) != null ? a : void 0,
          aymt_data: JSON.stringify(e),
          target: "xout",
          handled_delete: !0,
          log_xout: s ? void 0 : !1,
          message: i != null ? i : void 0,
        });
        (new (r("AsyncRequest"))()
          .setURI(d)
          .setAllowCrossPageTransition(!0)
          .send(),
          c && o("AYMTTipDismissalNotifier").notifyTipDismissal(e.tip_id));
      }
    }
    function g(e) {
      var t, n;
      if (e != null) {
        var o = r("XAYMTMultiTipAsyncClickControllerRouteBuilder").buildUri({
          tip_id: (t = e.tip_id) != null ? t : void 0,
          channel_id: (n = e.channel_id) != null ? n : void 0,
          aymt_data: JSON.stringify(e),
          target: "conversion",
        });
        new (r("AsyncRequest"))()
          .setURI(o)
          .setAllowCrossPageTransition(!0)
          .send();
      }
    }
    function h(e) {
      var t,
        n,
        o = r("XAYMTTipTourCompleteLoggerAsyncControllerRouteBuilder").buildUri(
          {
            tip_id: (t = e.tip_id) != null ? t : void 0,
            channel_id: (n = e.channel_id) != null ? n : void 0,
            aymt_data: JSON.stringify(e),
          },
        );
      new (r("AsyncRequest"))()
        .setURI(o)
        .setAllowCrossPageTransition(!0)
        .send();
    }
    function y(e, t) {
      var n,
        o,
        a = r("XAYMTTipImpressionLoggerAsyncControllerRouteBuilder").buildUri({
          tip_id: (n = e.tip_id) != null ? n : void 0,
          channel_id: (o = e.channel_id) != null ? o : void 0,
          aymt_data: JSON.stringify(e),
          reason: "tour_step",
          message: t.toString(),
        });
      new (r("AsyncRequest"))()
        .setURI(a)
        .setAllowCrossPageTransition(!0)
        .send();
    }
    ((l.logImpression = e),
      (l.logXout = s),
      (l.logClick = u),
      (l.logConversion = c),
      (l.logClickNew = d),
      (l.logImpressionNew = m),
      (l.logXoutNew = p),
      (l.suppressTipNew = _),
      (l.logConversionNew = g),
      (l.logTourCompleteNew = h),
      (l.logTourStepImpressionNew = y));
  },
  98,
);
