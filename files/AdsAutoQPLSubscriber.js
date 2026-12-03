__d(
  "AdsAutoQPLSubscriber",
  [
    "CometSSRInitData",
    "FBLogger",
    "QPLUserFlow",
    "QuickPerformanceLogger",
    "clearTimeout",
    "getErrorSafe",
    "qpl",
    "setTimeout",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("qpl")._(440808414, "1381"),
      u = 6e5,
      c = /\/(?:automation|adscreativestudio)\/([^/?#]+)/,
      d = !1;
    function m(e) {
      r("QPLUserFlow").start(
        s,
        babelHelpers.extends({ cancelExisting: !0, enableE2ETracing: !0 }, e),
      );
    }
    function p() {
      var e = o("CometSSRInitData").getSSRInitData();
      return e == null ? "absent" : e.enabled ? "on" : "off";
    }
    function _(e, t, n, r, o) {
      var a = {
          ad_account_id: n != null ? n : "",
          entry_point: e == null ? "" : String(e),
          media_format: t != null ? t : "",
          session_id: r,
          flow_kind: "session",
          ssr: p(),
        },
        i = o == null ? void 0 : o.tip_name;
      i != null && i !== "" && (a.tip_name = i);
      var l = o == null ? void 0 : o.channel;
      (l != null && l !== "" && (a.channel = l),
        m({ timeoutInMs: u, annotations: { string: a } }),
        (d = !0));
    }
    function f() {
      (r("QPLUserFlow").endCancel(s), (d = !1));
    }
    function g() {
      return d;
    }
    function h() {
      return (e || (e = r("QuickPerformanceLogger"))).currentTimestamp();
    }
    var y = "";
    function C(e) {
      var t, n;
      y =
        (t = e == null || (n = e.match(c)) == null ? void 0 : n[1]) != null
          ? t
          : "";
    }
    function b(e) {
      return babelHelpers.extends({}, e, {
        string: babelHelpers.extends({}, e == null ? void 0 : e.string, {
          url_stub: y,
        }),
      });
    }
    function v(e, t, n) {
      var o = b(t);
      n != null
        ? r("QPLUserFlow").addPoint(s, e, { data: o, timestamp: n })
        : r("QPLUserFlow").addPoint(s, e, { data: o });
    }
    var S = 1,
      R = new Set();
    function L(e) {
      try {
        e();
      } catch (e) {
        r("FBLogger")("ads_automation2")
          .catching(r("getErrorSafe")(e))
          .warn("Operation QPL logging failed");
      }
    }
    function E(e, t, n, o) {
      for (o === void 0 && (o = u); R.has(S); )
        S = S === 2147483647 ? 1 : S + 1;
      var a = S;
      ((S = a === 2147483647 ? 1 : a + 1), R.add(a));
      var i = babelHelpers.extends({}, t, {
          flow_kind: "operation",
          operation_name: e,
          url_stub: y,
        }),
        l = !0,
        c = null,
        d = function (t, o) {
          if ((o === void 0 && (o = {}), !l)) return !1;
          ((l = !1), r("clearTimeout")(c), R.delete(a));
          var e = { string: babelHelpers.extends({}, o, i, { outcome: t }) };
          return (
            L(function () {
              var n = { instanceKey: a, annotations: e };
              switch (t) {
                case "success":
                  r("QPLUserFlow").endSuccess(s, n);
                  break;
                case "fail":
                  r("QPLUserFlow").endFailure(s, "operation_failed", n);
                  break;
                case "cancel":
                  r("QPLUserFlow").endCancel(s, n);
                  break;
                case "timeout":
                  r("QPLUserFlow").endTimeout(s, n);
                  break;
              }
            }),
            n(),
            !0
          );
        };
      return (
        o != null &&
          (c = r("setTimeout")(function () {
            return d("timeout", { terminal_reason: "timeout" });
          }, o)),
        L(function () {
          (m(
            babelHelpers.extends(
              { instanceKey: a },
              o == null ? {} : { timeoutInMs: o },
              { cancelOnUnload: !1, annotations: { string: i } },
            ),
          ),
            r("QPLUserFlow").addPoint(s, e + "_start", {
              instanceKey: a,
              data: { string: i },
            }));
        }),
        {
          addPoint: function (t, n) {
            l &&
              L(function () {
                return r("QPLUserFlow").addPoint(s, t, {
                  instanceKey: a,
                  data: babelHelpers.extends({}, n, {
                    string: babelHelpers.extends(
                      {},
                      n == null ? void 0 : n.string,
                      i,
                    ),
                  }),
                });
              });
          },
          end: d,
        }
      );
    }
    ((l.addPoint = v),
      (l.currentTimestamp = h),
      (l.endSessionCancel = f),
      (l.isSessionActive = g),
      (l.startSession = _),
      (l.startOperation = E),
      (l.updateUrlStub = C));
  },
  98,
);
