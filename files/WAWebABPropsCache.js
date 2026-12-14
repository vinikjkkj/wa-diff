__d(
  "WAWebABPropsCache",
  [
    "WALogger",
    "WAWebABPropExposureCandidate",
    "WAWebABProps",
    "WAWebABPropsConfigs",
    "WAWebABPropsGlobals",
    "WAWebABPropsParseConfigValue",
    "WAWebABPropsReadyState",
    "WAWebABPropsUrlOverrideParam",
    "WAWebApiAbPropConfig",
    "WAWebBackendWorkerInitState",
    "WAWebEnvironment",
    "WAWebGroupABPropsCache",
    "WAWebRuntimeEnvironmentUtils",
    "err",
    "getErrorSafe",
    "gkx",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m = null;
    function p() {
      var e = window.location.search;
      if (m == null || m.search !== e) {
        var t = new Map();
        (new URLSearchParams(e).forEach(function (e, n) {
          t.has(n) || t.set(n, e);
        }),
          (m = { search: e, params: t }));
      }
      return m.params;
    }
    var _ = 10,
      f = new Map();
    function g() {
      var e,
        t = r("err")("");
      return (e = t.stack) != null ? e : "";
    }
    var h = new Map(),
      y = null,
      C;
    function b(e) {
      return (
        C == null &&
          ((C = {}),
          Object.keys(o("WAWebABPropsConfigs").ABPropConfigs).forEach(
            function (e) {
              var t = o("WAWebABPropsConfigs").ABPropConfigs[e],
                n = t[0];
              C[n] = e;
            },
          ),
          Object.freeze(C)),
        C[e]
      );
    }
    function v(e) {
      y = e;
    }
    function S(e, t) {
      var n = o("WAWebABPropsConfigs").ABPropConfigs[e],
        r = n[2],
        a = n[3];
      return t ? a : r;
    }
    function R() {
      (o("WAWebABProps").setGetABPropConfigValueImpl(I, P),
        o("WAWebGroupABPropsCache").initializeGroupABPropsCache());
    }
    function L() {
      return (r("gkx")("16539") || r("WAWebEnvironment").getIsShowroom()) &&
        !o("WAWebRuntimeEnvironmentUtils").isWorker()
        ? p()
        : null;
    }
    function E(e, t) {
      var n =
        t == null
          ? null
          : o("WAWebABPropsUrlOverrideParam").getABPropUrlOverrideParam(t, e);
      if (n == null || n === "") return null;
      var r = o("WAWebABPropsConfigs").ABPropConfigs[e],
        a = r[1],
        i = r[2],
        l = r[3],
        s = i;
      return o("WAWebABPropsParseConfigValue").parseConfigValue(n, a, s);
    }
    function k(e) {
      var t = L();
      t == null ||
        t.size === 0 ||
        Object.keys(o("WAWebABPropsConfigs").ABPropConfigs).forEach(
          function (n) {
            var r = E(n, t);
            r != null &&
              (e[String(o("WAWebABPropsConfigs").ABPropConfigs[n][0])] = r);
          },
        );
    }
    function I(e, t) {
      var n = E(e, L());
      if (n != null) return n;
      var r = o("WAWebABPropsConfigs").ABPropConfigs[e],
        a = r[0],
        i = r[2],
        l = r[3],
        c = i;
      if (!o("WAWebABPropsReadyState").isABPropConfigsReady()) {
        if (!o("WAWebABProps").usedBeforeInitializationConfigs.includes(e)) {
          var d,
            m = (d = f.get(e)) != null ? d : 0;
          m < _ &&
            (f.set(e, m + 1),
            m === 0
              ? o("WALogger").WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[abprops] config accessed before init: ",
                      " stack: ",
                      "",
                    ])),
                  e,
                  g(),
                )
              : o("WALogger").WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[abprops] config accessed before init: ",
                      "",
                    ])),
                  e,
                ));
        }
        return c;
      }
      return x(a, t);
    }
    function T(e) {
      return e == null && r("justknobx")._("6581");
    }
    function D(e, t) {
      var n = o("WAWebABPropExposureCandidate").getABPropExposureCandidate(
        h.get(e),
        t,
      );
      if (n != null && !o("WAWebABPropsGlobals").accessedConfigs.has(e)) {
        var r = n.configExpoKey;
        if (T(r)) return;
        (r != null &&
          !o("WAWebABPropsGlobals").exposureKeys.has(r) &&
          (o("WAWebABPropsGlobals").exposureKeys.add(r),
          o("WAWebABPropsGlobals").updateGlobalExpoKey()),
          o("WAWebABPropsGlobals").accessedConfigs.add(e),
          self.setTimeout(function () {
            return o("WAWebApiAbPropConfig").setConfigAccessed(e);
          }, 0));
      }
    }
    function x(e, t) {
      D(e, t);
      var n = h.get(e);
      return r("gkx")("16539") &&
        (n == null ? void 0 : n.overriddenConfigValue) != null
        ? n.overriddenConfigValue
        : n == null
          ? void 0
          : n.configValue;
    }
    function $(e) {
      var t = E(e, L());
      if (t != null) return { value: t, source: "url_override" };
      var n = o("WAWebABPropsConfigs").ABPropConfigs[e],
        a = n[0],
        i = n[2],
        l = n[3],
        s = o("WAWebABPropsReadyState").isABPropConfigsReady()
          ? h.get(a)
          : null;
      return r("gkx")("16539") &&
        (s == null ? void 0 : s.overriddenConfigValue) != null
        ? { value: s.overriddenConfigValue, source: "local_override" }
        : (s == null ? void 0 : s.configValue) != null
          ? { value: s.configValue, source: "server" }
          : { value: i, source: "default" };
    }
    function P(e) {
      var t = E(e, L()),
        n = o("WAWebABPropsConfigs").ABPropConfigs[e],
        a = n[0],
        i = o("WAWebABPropsReadyState").isABPropConfigsReady()
          ? h.get(a)
          : null,
        l =
          r("gkx")("16539") &&
          (i == null ? void 0 : i.overriddenConfigValue) != null;
      return {
        isOverridden: t != null || l,
        hasServerValue: (i == null ? void 0 : i.configValue) != null,
      };
    }
    function N(e) {
      var t,
        n = o("WAWebABPropsConfigs").ABPropConfigs[e],
        r = n[0];
      return o("WAWebABPropsGlobals").accessedConfigs.has(r)
        ? (t = h.get(r)) == null
          ? void 0
          : t.configExpoKey
        : null;
    }
    function M() {
      return Array.from(h.values());
    }
    function w() {
      return h;
    }
    var A = 256 * 1024;
    function F(e, t, n) {
      var r = b(e);
      return r == null ? !1 : t === S(r, n);
    }
    function O(e, t) {
      var n = {};
      return (
        Object.keys(e).forEach(function (r) {
          var o = e[r];
          F(Number(r), o, t) || (n[r] = o);
        }),
        n
      );
    }
    function B() {
      try {
        var e = y;
        if (
          !r("justknobx")._("6120") ||
          !o("WAWebABPropsReadyState").isABPropConfigsReady() ||
          e == null ||
          h.size === 0
        )
          return null;
        var t = r("gkx")("16539"),
          n = {};
        (h.forEach(function (e, r) {
          var o =
            t && e.overriddenConfigValue != null
              ? e.overriddenConfigValue
              : e.configValue;
          o != null && (n[String(r)] = o);
        }),
          k(n));
        var a = O(n, e);
        if (Object.keys(a).length === 0) return null;
        var i = JSON.stringify(a);
        return new Blob([i]).size > A
          ? (o("WALogger")
              .ERROR(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "ABProps exceed ",
                    "B, skipping bug report attachment",
                  ])),
                A,
              )
              .sendLogs("abprops-bug-report-too-large"),
            null)
          : i;
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "ABProps bug report serialization failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("abprops-bug-report-serialization-fail"),
          null
        );
      }
    }
    function W(e) {
      var t = !1;
      if (
        (e.forEach(function (e) {
          (h.set(e.configCode, e),
            e.hasAccessed === !0 &&
              !T(e.configExpoKey) &&
              (o("WAWebABPropsGlobals").accessedConfigs.add(e.configCode),
              e.configExpoKey != null &&
                (o("WAWebABPropsGlobals").exposureKeys.add(e.configExpoKey),
                (t = !0))));
        }),
        t && o("WAWebABPropsGlobals").updateGlobalExpoKey(),
        o("WAWebABPropsReadyState").markABPropConfigsReady(),
        !o("WAWebRuntimeEnvironmentUtils").isWorker())
      ) {
        var n = w(),
          a = r("gkx")("16539"),
          i = Array.from(n.values()).map(function (e) {
            return {
              configCode: e.configCode,
              configValue:
                a && e.overriddenConfigValue != null
                  ? e.overriddenConfigValue
                  : e.configValue,
              awaitingExpoKey: T(e.configExpoKey),
            };
          });
        o("WAWebBackendWorkerInitState").recordInitAbProps({
          configs: i,
          urlSearch: window.location.search,
        });
      }
    }
    function q() {
      o("WAWebRuntimeEnvironmentUtils").isWorker() ||
        o("WAWebBackendWorkerInitState").recordInitAbPropsLoadFailed(
          window.location.search,
        );
    }
    function U() {
      (h.clear(),
        o("WAWebABPropsGlobals").accessedConfigs.clear(),
        o("WAWebABPropsGlobals").exposureKeys.clear(),
        o("WAWebABPropsReadyState").resetABPropConfigsReady(),
        (y = null));
    }
    ((l.getABPropConfigNameFromCode = b),
      (l.recordABPropsServedDevDefaults = v),
      (l.initializeABPropsCache = R),
      (l.saveExposure = D),
      (l.peekABPropConfigValue = $),
      (l.getABPropExpoKey = N),
      (l.getAllABPropConfigs = M),
      (l.getAllABPropsMap = w),
      (l.MAX_BUG_REPORT_ABPROPS_BYTES = A),
      (l.getABPropsJsonForBugReport = B),
      (l.bulkCreateOrReplaceABPropConfigs = W),
      (l.recordABPropsLoadFailed = q),
      (l.isABPropConfigsReady = o(
        "WAWebABPropsReadyState",
      ).isABPropConfigsReady),
      (l.waitForABPropConfigsReady = o(
        "WAWebABPropsReadyState",
      ).waitForABPropConfigsReady),
      (l.clearABPropConfigs = U));
  },
  98,
);
