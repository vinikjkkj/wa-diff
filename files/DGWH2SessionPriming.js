__d(
  "DGWH2SessionPriming",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "gateway.",
      l = new Set(["gateway.internalfb.com", "gateway.internalmeta.com"]),
      s = 2e3,
      u = new Map(),
      c = new Map();
    function d(t) {
      try {
        var n = new URL(t),
          r = n.hostname.replace(/\.$/, "");
        return n.protocol === "wss:" && r.startsWith(e) && !l.has(r)
          ? "https://" + n.host
          : null;
      } catch (e) {
        return null;
      }
    }
    function m(e) {
      return d(e) != null;
    }
    function p(e) {
      var t = u.get(e);
      if (t != null) return t;
      if (typeof globalThis.fetch != "function") return Promise.resolve(!1);
      var n;
      try {
        n = globalThis
          .fetch(e + "/", {
            credentials: "include",
            method: "HEAD",
            mode: "no-cors",
          })
          .then(
            function () {
              return !0;
            },
            function () {
              return !1;
            },
          )
          .then(function (t) {
            return (u.get(e) === n && u.delete(e), t);
          });
      } catch (e) {
        return Promise.resolve(!1);
      }
      return (u.set(e, n), n);
    }
    async function _(e) {
      var t = d(e);
      if (t == null || c.has(t)) return !1;
      var n = Reflect.get(globalThis, "clearTimeout"),
        r = Reflect.get(globalThis, "setTimeout"),
        o,
        a = new Promise(function (e) {
          o = r(function () {
            return e(!1);
          }, s);
        });
      try {
        return await Promise.race([p(t), a]);
      } finally {
        o != null && n(o);
      }
    }
    function f(e) {
      var t,
        n = d(e);
      if (n == null) return function () {};
      c.set(n, ((t = c.get(n)) != null ? t : 0) + 1);
      var r = !1;
      return function () {
        var e;
        if (!r) {
          r = !0;
          var t = ((e = c.get(n)) != null ? e : 1) - 1;
          t > 0 ? c.set(n, t) : c.delete(n);
        }
      };
    }
    ((i.shouldPrimeH2Session = m),
      (i.primeH2Session = _),
      (i.trackOpenPrimedTransport = f));
  },
  66,
);
