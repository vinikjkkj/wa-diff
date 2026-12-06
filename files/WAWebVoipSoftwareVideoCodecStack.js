__d(
  "WAWebVoipSoftwareVideoCodecStack",
  [
    "WALogger",
    "WAWebVoipSoftwareVideoCodecPreference",
    "WAWebVoipStackInterface",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = !1,
      d = 670015,
      m = 3,
      p = !1,
      _ = 0,
      f = [];
    function g(e) {
      return L(function () {
        return R(e);
      }, 0);
    }
    function h(e) {
      var t = e && !p;
      ((p = e), t && k(!0));
    }
    function y() {
      (_++, (p = !1), k(!1));
    }
    async function C() {
      var e = o(
        "WAWebVoipSoftwareVideoCodecPreference",
      ).getSoftwareVideoCodecPreference();
      (await S(e))
        ? e ===
            o(
              "WAWebVoipSoftwareVideoCodecPreference",
            ).getSoftwareVideoCodecPreference() && (c = !1)
        : (c = !0);
    }
    function b() {
      c && C();
    }
    function v() {
      c = !1;
    }
    async function S(t) {
      try {
        var n = await o("WAWebVoipStackInterface").getVoipStackInterface();
        return (n == null ? void 0 : n.type) !== "web"
          ? !1
          : (await n.setSoftwareVideoCodecPreference(t), !0);
      } catch (n) {
        return (
          o("WALogger").ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "voip: setting the OpenH264 preference ",
                " failed: ",
                "",
              ])),
            t,
            n,
          ),
          !1
        );
      }
    }
    async function R(e) {
      try {
        var t = await o("WAWebVoipStackInterface").getVoipStackInterface();
        return (t == null ? void 0 : t.type) !== "web"
          ? null
          : await (function (e) {
              if (
                ((typeof e == "object" && e !== null) ||
                  typeof e == "function") &&
                e.codec === "decoder"
              )
                return t.requestSoftwareVideoDecoder();
              if (
                ((typeof e == "object" && e !== null) ||
                  typeof e == "function") &&
                e.codec === "encoder" &&
                "source" in e
              ) {
                var n = e.source;
                return t.requestSoftwareVideoEncoder(n);
              }
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })(e);
      } catch (t) {
        return (
          o("WALogger").ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "voip: OpenH264 ",
                " request failed: ",
                "",
              ])),
            e.codec,
            t,
          ),
          null
        );
      }
    }
    async function L(e, t) {
      var n = _,
        r = await e();
      return r !== d || t === m || n !== _
        ? r
        : (o("WALogger").WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "voip: an OpenH264 request waits for the call to connect",
              ])),
          ),
          (await E(t === 0)) ? L(e, t + 1) : r);
    }
    function E(e) {
      return e && p
        ? Promise.resolve(!0)
        : new Promise(function (e) {
            f.push(e);
          });
    }
    function k(e) {
      var t = f;
      f = [];
      for (var n of t) n(e);
    }
    ((l.requestSoftwareCodecOnStack = g),
      (l.updateCallConnectionForSoftwareCodecRequests = h),
      (l.endCallForSoftwareCodecRequests = y),
      (l.pushSoftwareVideoCodecPreference = C),
      (l.retryFailedSoftwareVideoCodecPreferencePush = b),
      (l.resetSoftwareVideoCodecPreferencePushForTests = v));
  },
  98,
);
