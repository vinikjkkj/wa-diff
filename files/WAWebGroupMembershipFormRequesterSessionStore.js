__d(
  "WAWebGroupMembershipFormRequesterSessionStore",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebPermanentStorage",
    "WAWebPonyfillsCryptoRandomUUID",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u(e) {
      var t = c(e, "string");
      return typeof t == "symbol" ? t : t + "";
    }
    function c(e, t) {
      if (typeof e != "object" || !e) return e;
      var n =
        e[typeof Symbol == "function" ? Symbol.toPrimitive : "@@toPrimitive"];
      if (n !== void 0) {
        var r = n.call(e, t || "default");
        if (typeof r != "object") return r;
        throw new TypeError("@@toPrimitive must return a primitive value.");
      }
      return (t === "string" ? String : Number)(e);
    }
    var d = "WAWebGroupMembershipFormRequesterSessions",
      m = 1440 * 60 * 1e3;
    function p(e) {
      var t,
        n = o("WATimeUtils").unixTimeMs(),
        a = f(n),
        i = e.toString(),
        l = a[i];
      if (l != null) return l.id;
      var s = r("WAWebPonyfillsCryptoRandomUUID")();
      return (
        C(
          babelHelpers.extends(
            {},
            a,
            ((t = {}), (t[i] = { id: s, startedAt: n }), t),
          ),
        ),
        s
      );
    }
    function _(e) {
      var t = f(o("WATimeUtils").unixTimeMs()),
        n = e.toString(),
        r = t[n],
        a = babelHelpers.objectWithoutPropertiesLoose(t, [n].map(u));
      C(a);
    }
    function f(e) {
      var t = y(h()),
        n = {};
      return (
        t == null ||
          typeof t != "object" ||
          Array.isArray(t) ||
          Object.keys(t).forEach(function (r) {
            var o = g(t[r], e);
            o != null && (n[r] = o);
          }),
        n
      );
    }
    function g(e, t) {
      if (e == null || typeof e != "object") return null;
      var n = e.id,
        r = e.startedAt;
      if (typeof n != "string" || typeof r != "number") return null;
      var o = t - r;
      return o >= 0 && o < m ? { id: n, startedAt: r } : null;
    }
    function h() {
      try {
        return r("WAWebPermanentStorage").getItem(d);
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[GMF] reading the requester logging sessions failed",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
          null
        );
      }
    }
    function y(e) {
      if (e == null) return null;
      try {
        return JSON.parse(e);
      } catch (e) {
        return null;
      }
    }
    function C(e) {
      try {
        if (Object.keys(e).length === 0) {
          r("WAWebPermanentStorage").removeItem(d);
          return;
        }
        r("WAWebPermanentStorage").setItem(d, JSON.stringify(e));
      } catch (e) {
        o("WALogger")
          .WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[GMF] storing the requester logging sessions failed",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    ((l.getGroupMembershipFormRequesterSessionId = p),
      (l.endGroupMembershipFormRequesterSession = _));
  },
  98,
);
