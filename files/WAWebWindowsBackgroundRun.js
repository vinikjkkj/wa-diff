__d(
  "WAWebWindowsBackgroundRun",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebABPropsCache",
    "WAWebEnvironment",
    "WAWebProtobufsWa6.pb",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = "backgroundRun",
      c = {
        1: o("WAWebProtobufsWa6.pb").ClientPayload$ConnectReason.PUSH,
        2: o("WAWebProtobufsWa6.pb").ClientPayload$ConnectReason.USER_ACTIVATED,
      },
      d = !1,
      m = o("WAWebProtobufsWa6.pb").ClientPayload$ConnectReason.PUSH,
      p = null,
      _ = null,
      f = null,
      g = null,
      h = 0,
      y = new Set();
    function C() {
      return !d && b();
    }
    function b() {
      var e;
      return (
        r("WAWebEnvironment").isWindows &&
        new URLSearchParams((e = self.location.search) != null ? e : "").get(
          u,
        ) === "1"
      );
    }
    async function v() {
      if (C()) return null;
      try {
        return (
          await o("WAWebABPropsCache").waitForABPropConfigsReady(),
          o("WAWebABProps").getABPropConfigValue(
            "win_hybrid_background_message_sync",
          ),
          o("WAWebABPropsCache").getABPropExpoKey(
            "win_hybrid_background_message_sync",
          )
        );
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "WindowsBackgroundRun: background message sync exposure failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("windows-bgrun-exposure-failed"),
          null
        );
      }
    }
    function S() {
      return C() ? m : null;
    }
    function R(e) {
      var t = c[e];
      return t == null ? !1 : ((m = t), !0);
    }
    function L() {
      ((d = !0),
        f != null || (f = Date.now()),
        g != null || (g = h),
        y.forEach(function (e) {
          try {
            e();
          } catch (e) {
            o("WALogger").WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[background-run] end listener failed",
                ])),
            );
          }
        }));
    }
    function E(e) {
      return (
        y.add(e),
        function () {
          y.delete(e);
        }
      );
    }
    function k(e) {
      ((p = e), (_ = Date.now()), h++);
    }
    function I() {
      return h;
    }
    function T() {
      var e;
      return (
        p != null &&
        p !==
          ((e = S()) != null
            ? e
            : o("WAWebProtobufsWa6.pb").ClientPayload$ConnectReason
                .USER_ACTIVATED)
      );
    }
    function D() {
      var e = _,
        t = f;
      return {
        lastLoginAgeMs: e == null ? null : Date.now() - e,
        lastLoginAtMs: e,
        lastLoginReason: p,
        loadedForRun: b(),
        loginCount: h,
        loginsSinceRunEnd: g == null ? null : h - g,
        runEndAgeMs: t == null ? null : Date.now() - t,
        runEnded: d,
      };
    }
    ((l.isWindowsBackgroundRun = C),
      (l.wasPageLoadedForWindowsBackgroundRun = b),
      (l.logBackgroundMessageSyncExposureInUserSession = v),
      (l.getWindowsBackgroundRunConnectReason = S),
      (l.applyWindowsBackgroundRunConnectReason = R),
      (l.endWindowsBackgroundRun = L),
      (l.onWindowsBackgroundRunEnd = E),
      (l.recordWindowsLoginConnectReason = k),
      (l.getWindowsLoginCount = I),
      (l.hasLoggedInWithOtherConnectReason = T),
      (l.getWindowsBackgroundRunLogContext = D));
  },
  98,
);
