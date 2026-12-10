__d(
  "MAIBAUserAgentGraphPathAllowlist",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "https://graph.invalid",
      l = new Set(["access_token", "batch", "ids"]),
      s = /^[A-Za-z0-9_]+(\.[A-Za-z0-9_]+\([^(){}[\]]*\))*$/,
      u = new Set([
        "access_token",
        "fields",
        "profile_switcher_eligible_profiles",
        "session_info",
      ]);
    function c(e) {
      return (
        e != null &&
        Object.keys(e).some(function (e) {
          return l.has(e.toLowerCase());
        })
      );
    }
    function d(e) {
      var t,
        n = e == null || (t = e.fields) == null ? void 0 : t.trim();
      return n == null || n === ""
        ? !0
        : n.split(",").every(function (e) {
            var t = e.trim();
            return s.test(t)
              ? t
                  .replace(/\([^)]*\)/g, "")
                  .split(".")
                  .every(function (e) {
                    return !u.has(e.toLowerCase());
                  })
              : !1;
          });
    }
    function m(e, t) {
      var n = e.split("/");
      return (
        n.length === t.length &&
        n.every(function (e, n) {
          return e === "*" || e === t[n];
        })
      );
    }
    function p(e) {
      var t,
        n,
        r,
        o = e != null ? e : {},
        a = o.body,
        i = o.method,
        l = o.params;
      return (
        (t =
          (n =
            (r = a == null ? void 0 : a.method) != null
              ? r
              : l == null
                ? void 0
                : l.method) != null
            ? n
            : i) != null
          ? t
          : "GET"
      ).toUpperCase();
    }
    function _(t, n, r) {
      var o = n != null ? n : {},
        a = o.body,
        i = o.params;
      if (c(i) || c(a) || !d(i) || !d(a)) return !1;
      var l = r.allow[p(n)];
      if (l == null || t.includes("?") || t.includes("#")) return !1;
      var s = "/" + r.graph_api_version + "/",
        u;
      try {
        u = new URL(t.replace(/^\/+/, ""), "" + e + s);
      } catch (e) {
        return !1;
      }
      if (u.origin !== e || !u.pathname.startsWith(s)) return !1;
      var _ = u.pathname.slice(s.length).split("/");
      if (
        (_[_.length - 1] === "" && _.pop(),
        _.length === 0 ||
          _.some(function (e) {
            return e === "";
          }))
      )
        return !1;
      var f = _[0],
        g = babelHelpers.arrayLikeToArray(_).slice(1);
      return Object.keys(l).some(function (e) {
        var t = r.root_patterns[e];
        if (t == null || !new RegExp(t).test(f)) return !1;
        var n = l[e];
        return g.length === 0
          ? n.allow_self
          : n.edges.some(function (e) {
              return m(e, g);
            });
      });
    }
    ((i.getEffectiveGraphMethod = p), (i.isGraphRequestAllowed = _));
  },
  66,
);
