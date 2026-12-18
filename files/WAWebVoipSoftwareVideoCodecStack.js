__d(
  "WAWebVoipSoftwareVideoCodecStack",
  [
    "WALogger",
    "WAWebBoolFunc",
    "WAWebVoipSoftwareVideoCodecPreference",
    "WAWebVoipStackInterface",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d = !1,
      m = 670015,
      p = 3,
      _ = !1,
      f = 0,
      g = [],
      h = new Map(),
      y = "source_capture";
    function C(e, t) {
      var n = x(e);
      return (
        h.set(n, new Set([t])),
        D(
          n,
          function () {
            return T(e);
          },
          0,
        )
      );
    }
    function b(e, t) {
      var n,
        r = x(e),
        o = (n = h.get(r)) != null ? n : new Set();
      (o.add(t), h.set(r, o));
    }
    function v(e, t) {
      var n = h.get(x(e));
      n == null || !n.delete(t) || n.size > 0 || S(e);
    }
    function S(e) {
      var t = x(e);
      (h.delete(t),
        N(!1, function (e) {
          return e.request === t;
        }));
    }
    function R(e) {
      var t = e && !_;
      ((_ = e), t && N(!0));
    }
    function L() {
      (f++, (_ = !1), h.clear(), N(!1));
    }
    async function E() {
      var e = o(
        "WAWebVoipSoftwareVideoCodecPreference",
      ).getSoftwareVideoCodecPreference();
      (await I(e))
        ? e ===
            o(
              "WAWebVoipSoftwareVideoCodecPreference",
            ).getSoftwareVideoCodecPreference() && (d = !1)
        : (d = !0);
    }
    function k() {
      d && E();
    }
    async function I(t) {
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
    async function T(e) {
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
    async function D(e, t, n) {
      var r = f,
        a = await t();
      return a !== m || n === p || r !== f
        ? a
        : (o("WALogger").WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "voip: an OpenH264 request waits for the call to connect",
              ])),
          ),
          (await P(e, n === 0)) && $(e) ? D(e, t, n + 1) : a);
    }
    function x(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.codec === "decoder"
        )
          return "decoder";
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.codec === "encoder" &&
          "source" in e
        ) {
          var t = e.source;
          return "encoder_" + t;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function $(e) {
      var t,
        n,
        r =
          ((t = (n = h.get(e)) == null ? void 0 : n.size) != null ? t : 0) > 0;
      return (
        r ||
          o("WALogger").WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "voip: dropped an OpenH264 request that waited for the call to connect: no requester needs it",
              ])),
          ),
        r
      );
    }
    function P(e, t) {
      return t && _
        ? Promise.resolve(!0)
        : new Promise(function (t) {
            g.push({ request: e, resolve: t });
          });
    }
    function N(e, t) {
      t === void 0 && (t = o("WAWebBoolFunc").returnTrue);
      var n = g;
      g = n.filter(function (e) {
        return !t(e);
      });
      for (var r of n) t(r) && r.resolve(e);
    }
    ((l.SOURCE_CAPTURE_REQUESTER = y),
      (l.requestSoftwareCodecOnStack = C),
      (l.holdSoftwareCodecRequest = b),
      (l.releaseSoftwareCodecRequest = v),
      (l.withdrawSoftwareCodecRequest = S),
      (l.updateCallConnectionForSoftwareCodecRequests = R),
      (l.endCallForSoftwareCodecRequests = L),
      (l.pushSoftwareVideoCodecPreference = E),
      (l.retryFailedSoftwareVideoCodecPreferencePush = k));
  },
  98,
);
