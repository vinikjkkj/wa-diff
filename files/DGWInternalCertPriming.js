__d(
  "DGWInternalCertPriming",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = new Set(["gateway.internalfb.com", "gateway.internalmeta.com"]),
      l = 4e3,
      s = new Map(),
      u = new Map();
    function c(t) {
      try {
        var n = new URL(t);
        return n.protocol === "wss:" && e.has(n.hostname) ? n.host : null;
      } catch (e) {
        return null;
      }
    }
    function d(e) {
      return c(e) != null;
    }
    function m(e) {
      var t = e.replace(/^wss:/i, "https:");
      return new Promise(function (e) {
        var n = Reflect.get(globalThis, "clearTimeout"),
          r = Reflect.get(globalThis, "setTimeout"),
          o = !1,
          a = function (r) {
            o || ((o = !0), n(i), e(r));
          },
          i = r(function () {
            return a(!1);
          }, l);
        try {
          var s = new XMLHttpRequest();
          ((s.onloadend = function () {
            return a(!0);
          }),
            s.open("GET", t),
            (s.withCredentials = !0),
            s.send());
        } catch (e) {
          a(!1);
        }
      });
    }
    async function p(e) {
      var t = c(e);
      if (t == null) return !1;
      var n = s.get(t);
      if (n != null) return (await n, !1);
      var r = m(e);
      s.set(t, r);
      var o = await r;
      return (!o && s.get(t) === r && s.delete(t), !0);
    }
    async function _(e) {
      var t = c(e);
      if (t == null) return !1;
      var n = u.get(t);
      if (n != null) return (await n, !1);
      var r = m(e);
      (u.set(t, r), s.set(t, r));
      var o = await r;
      return (
        o || (u.get(t) === r && u.delete(t), s.get(t) === r && s.delete(t)),
        !0
      );
    }
    ((i.shouldPrimeInternalCert = d),
      (i.primeInternalCertOnce = p),
      (i.primeInternalCertForRetryOnce = _));
  },
  66,
);
