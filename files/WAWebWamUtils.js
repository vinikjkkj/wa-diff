__d(
  "WAWebWamUtils",
  [
    "WABase64",
    "WABinary",
    "WALogger",
    "WAWebEnvironment",
    "WAWebPsIdUpdateWamEvent",
    "WAWebUserPrefsGeneral",
    "WAWebWamCodegenUtils",
    "WAWebWamConstants",
    "WAWebWamEnumAppBuildType",
    "WAWebWamEnumWebcEnvCode",
    "WAWebWamGlobals",
    "cr:9565",
    "err",
    "getErrorSafe",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = (e = n("cr:9565")) != null ? e : {},
      m = d.getWindowsAppBuild,
      p = 1,
      _ = 2;
    function f(e, t, n) {
      new (o("WAWebPsIdUpdateWamEvent").PsIdUpdateWamEvent)({
        psIdAction: e,
        psIdKey: t,
        psIdRotationFrequence: n,
      }).commit();
    }
    var g = null;
    function h(e) {
      g = e;
    }
    function y(e) {
      var t = e.name,
        n = e.payload,
        a = JSON.parse(n),
        i = o("WAWebWamCodegenUtils").events[t];
      if (i == null) {
        o("WALogger")
          .ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "WAM: commitWorkerWamEvent failed, ",
                " is not defined",
              ])),
            t,
          )
          .sendLogs("wam-worker-event-undefined-error");
        return;
      }
      new i(a).commit();
      try {
        g == null || g(e, a);
      } catch (e) {
        o("WALogger")
          .ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "WAM: worker event replay handler failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("wam-worker-replay-handler-failed");
      }
    }
    function C(e, t) {
      var n,
        r = JSON.parse(t),
        a = r.value;
      o("WAWebWamGlobals").Global.set(((n = {}), (n[e] = a), n));
    }
    function b(e) {
      var t = e.action,
        n = e.name,
        r = e.payload;
      return t === "commit" ? y(e) : C(n, r);
    }
    function v(e) {
      var t = !0;
      try {
        var n = new (o("WABinary").Binary)(o("WABase64").decodeB64(e));
        t = n.size() > o("WAWebWamConstants").WAM_MAX_BUFFER_SIZE_FOR_UPLOAD;
      } catch (e) {
        o("WALogger").ERROR(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "dropping invalid wam buffer",
            ])),
        );
      }
      return t;
    }
    function S(e) {
      return e === "regular"
        ? "regular"
        : e === "realtime"
          ? "realtime"
          : "private";
    }
    function R() {
      var e = m == null ? void 0 : m();
      return e != null
        ? e
        : r("gkx")("26258")
          ? o("WAWebUserPrefsGeneral").getWhatsAppWebExternalBetaJoinedIdb()
            ? o("WAWebWamEnumAppBuildType").APP_BUILD_TYPE.BETA
            : o("WAWebWamEnumAppBuildType").APP_BUILD_TYPE.RELEASE
          : o("WAWebWamEnumAppBuildType").APP_BUILD_TYPE.ALPHA;
    }
    function L() {
      if (r("gkx")("26259"))
        return o("WAWebWamEnumWebcEnvCode").WEBC_ENV_CODE.INTERN;
      if (r("gkx")("26258"))
        return o("WAWebWamEnumWebcEnvCode").WEBC_ENV_CODE.PROD;
      if (r("gkx")("26256"))
        return o("WAWebWamEnumWebcEnvCode").WEBC_ENV_CODE.E2E;
      throw r("err")("invalid env");
    }
    function E() {
      return o("WAWebUserPrefsGeneral").getWhatsAppWebExternalBetaJoinedIdb();
    }
    function k() {
      o("WAWebWamGlobals").Global.set({ appBuild: R(), appIsBetaRelease: E() });
    }
    function I(e) {
      if (r("gkx")("26256")) {
        var t = window.__je2e_recordWAMEvent;
        (t || typeof t == "function") &&
          t(babelHelpers.extends({ name: e.$className }, e.all));
      }
    }
    function T(e, t) {
      if (r("gkx")("26256")) {
        var n = window.__je2e_recordWAMEvent;
        (n || typeof n == "function") && n({ name: e, value: t });
      }
    }
    function D() {
      return r("WAWebEnvironment").isGuest
        ? p
        : o("WAWebWamConstants").WAM_IN_MEMORY_BUFFERING_DURATION_IN_SECS;
    }
    function x() {
      return r("WAWebEnvironment").isGuest
        ? _
        : o("WAWebWamConstants").WAM_BUFFER_ROTATE_INTERVAL_IN_SECS;
    }
    ((l.logPsIdUpdate = f),
      (l.setWorkerWamEventReplayHandler = h),
      (l.processWorkerWamDataRow = b),
      (l.isWamBufferTooBigToUpload = v),
      (l.getChannelFromBufferKey = S),
      (l.getAppBuild = R),
      (l.getWamEnv = L),
      (l.getAppIsBetaRelease = E),
      (l.refreshBetaWamGlobals = k),
      (l.maybeForwardWamEventToJestE2e = I),
      (l.maybeForwardWamAttributeToJestE2e = T),
      (l.getInMemoryBufferingDurationInSecs = D),
      (l.getBufferRotateIntervalInSecs = x));
  },
  98,
);
