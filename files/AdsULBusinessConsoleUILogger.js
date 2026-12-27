__d(
  "AdsULBusinessConsoleUILogger",
  [
    "AdsPerfTiming",
    "AdsULConsoleListener",
    "AdsULContextMutator",
    "AdsULFalcoAdapter",
    "AdsULFieldAllowlistMutator",
    "AdsULFieldListener",
    "AdsULJSONListener",
    "AdsULLogger",
    "AdsULSessionMutator",
    "AdsULSizeListener",
    "AdsULSystemMutator",
    "AdsULTimeMutator",
    "AdsULWebSessionMutator",
    "AdsUnifiedLoggingConfig",
    "URIInitDataUtil",
    "adsULBusinessConsoleUIFields",
    "adsULUtils",
  ],
  function (t, n, r, o, a, i) {
    "use strict";
    function e(e) {
      throw new TypeError('"' + e + '" is read-only');
    }
    var l = n("adsULBusinessConsoleUIFields"),
      s = Object.keys(l).map(function (e) {
        return l[e];
      }),
      u = n("adsULUtils").convertAllowlistPathsToMap(s),
      c = (function (e) {
        function t(t) {
          var r,
            o = "business_console_ui",
            a = t || n("adsULUtils").emptyObject(),
            i =
              a.loggerContext || n("adsULUtils").createConsoleLoggerContext(o),
            l = a.adapter || new (n("AdsULFalcoAdapter"))(o);
          r = e.call(this, o, i, l, a.defaultData, a.shouldLogFn) || this;
          var s = function (t, n, o, a) {
            return r.log(t, n, o, a);
          };
          {
            var c = {
                enabled: !0,
                sessionID: n("AdsUnifiedLoggingConfig").sessionId,
              },
              d = new (n("AdsULSessionMutator"))(c);
            (r.addMutator(d), (r.$AdsULBusinessConsoleUILogger1 = d));
            var m = { enabled: !0 },
              p = new (n("AdsULWebSessionMutator"))(m);
            (r.addMutator(p), (r.$AdsULBusinessConsoleUILogger2 = p));
          }
          {
            var _ = { enabled: !0, startTime: n("AdsPerfTiming").start },
              f = new (n("AdsULTimeMutator"))(_);
            r.addMutator(f);
          }
          {
            var g = { enabled: !0, contextDataFn: a.contextDataFn },
              h = new (n("AdsULContextMutator"))(g);
            r.addMutator(h);
          }
          {
            var y = { enabled: !0, allowlistMap: u },
              C = new (n("AdsULFieldAllowlistMutator"))(y);
            (r.addMutator(C), (r.$AdsULBusinessConsoleUILogger3 = C));
          }
          {
            var b = { enabled: !0 },
              v = new (n("AdsULSystemMutator"))(b);
            r.addMutator(v);
          }
          {
            var S = n("URIInitDataUtil").getShowLog(),
              R = n("URIInitDataUtil").getShowLogCategory(),
              L = {
                enabled: !!S,
                shortName: "business_console_ui",
                startTime: n("AdsPerfTiming").start,
                modes: S != null ? S.split(",") : null,
                eventBlockList: [],
                categoryAllowList: R != null ? R.split(",") : null,
                eventContextFn: function (t, n, r) {
                  return "";
                },
              },
              E = new (n("AdsULConsoleListener"))(i, L);
            (r.addListener(E), (r.$AdsULBusinessConsoleUILogger4 = E));
          }
          {
            var k = { enabled: !0, allowlistMap: u },
              I = new (n("AdsULFieldListener"))(i, k);
            r.addListener(I);
          }
          {
            var T = { enabled: !0 },
              D = new (n("AdsULJSONListener"))(i, T);
            r.addListener(D);
          }
          {
            var x = {
                enabled: !0,
                eventBlocklistList: [],
                categoryBlocklistList: [],
                sizeThreshold: 2500,
              },
              $ = new (n("AdsULSizeListener"))(i, x);
            r.addListener($);
          }
          return r;
        }
        babelHelpers.inheritsLoose(t, e);
        var r = t.prototype;
        return (
          (r.__annotate = function (t, n, r, o) {
            var e = this.getFieldAllowlistMutator(),
              a = e.mutate(t, n, r);
            return a;
          }),
          (r.getSessionMutator = function () {
            return this.$AdsULBusinessConsoleUILogger1;
          }),
          (r.setSessionMutator = function (t) {
            (this.addMutator(t), (this.$AdsULBusinessConsoleUILogger1 = t));
          }),
          (r.getWebSessionMutator = function () {
            return this.$AdsULBusinessConsoleUILogger2;
          }),
          (r.setWebSessionMutator = function (t) {
            (this.addMutator(t), (this.$AdsULBusinessConsoleUILogger2 = t));
          }),
          (r.getWebSessionID = function () {
            var e = this.$AdsULBusinessConsoleUILogger2;
            return e.getSessionID();
          }),
          (r.getSessionID = function () {
            var e = this.$AdsULBusinessConsoleUILogger1;
            return e.getCombinedSessionID();
          }),
          (r.nextSubSession = function () {
            var e = this.$AdsULBusinessConsoleUILogger1,
              t = e.nextSubSession();
            return t;
          }),
          (r.getFieldAllowlistMutator = function () {
            return this.$AdsULBusinessConsoleUILogger3;
          }),
          (r.setFieldAllowlistMutator = function (t) {
            (this.addMutator(t), (this.$AdsULBusinessConsoleUILogger3 = t));
          }),
          (r.getConsoleListener = function () {
            return this.$AdsULBusinessConsoleUILogger4;
          }),
          (r.setConsoleListener = function (t) {
            (this.addListener(t), (this.$AdsULBusinessConsoleUILogger4 = t));
          }),
          t
        );
      })(n("AdsULLogger"));
    a.exports = c;
  },
  null,
);
