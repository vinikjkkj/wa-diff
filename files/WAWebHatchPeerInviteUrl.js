__d(
  "WAWebHatchPeerInviteUrl",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = new Set(["muse.ai", "www.muse.ai", "production.museai.com"]),
      l = new Set(["/peer/accept", "/hatch/peer/accept"]),
      s = 8192,
      u = 2048,
      c = ["pv", "ff", "pv&ff"],
      d = { ff: 64, pv: 512 };
    function m(e) {
      return _(e) == null;
    }
    function p(e) {
      try {
        var t = new URL(e).hash.slice(1);
        return g(t) ? t : null;
      } catch (e) {
        return null;
      }
    }
    function _(t) {
      if (typeof t != "string" || t.length > s) return "not_url";
      var n;
      try {
        n = new URL(t);
      } catch (e) {
        return "not_url";
      }
      return e.has(n.hostname.toLowerCase())
        ? n.protocol !== "https:"
          ? "not_https"
          : n.username !== "" || n.password !== ""
            ? "credentials"
            : n.port !== "" || !f(n.search)
              ? "port_or_query"
              : l.has(n.pathname.replace(/\/$/, ""))
                ? g(n.hash.slice(1))
                  ? null
                  : "bad_fragment"
                : "other_path"
        : "other_host";
    }
    function f(e) {
      if (e === "") return !0;
      var t = e
        .slice(1)
        .split("&")
        .map(function (e) {
          return e.split("=");
        });
      return (
        c.includes(
          t
            .map(function (e) {
              var t = e[0];
              return t;
            })
            .join("&"),
        ) &&
        t.every(function (e) {
          var t = e[0],
            n = e[1],
            r = babelHelpers.arrayLikeToArray(e).slice(2);
          return (
            r.length === 0 &&
            n != null &&
            n.length > 0 &&
            n.length <= d[t] &&
            /^[A-Za-z0-9_-]+$/.test(n)
          );
        })
      );
    }
    function g(e) {
      return (
        e.length > 0 &&
        e.length <= u &&
        e.length % 4 !== 1 &&
        /^[A-Za-z0-9_-]+$/.test(e)
      );
    }
    ((i.isHatchPeerInviteUrl = m),
      (i.getHatchPeerInviteFragment = p),
      (i.getHatchPeerInviteUrlMismatch = _));
  },
  66,
);
