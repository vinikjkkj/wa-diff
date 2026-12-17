__d(
  "WAWebPairedOnLoginMark",
  ["WALogger", "WATimeUtils", "WAWebSessionStorage", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = "WAWebPairedOnLogin",
      u = "WAWebAvailableOnLogin",
      c = 2 * o("WATimeUtils").MINUTE_MILLISECONDS;
    function d() {
      h(function (e) {
        return e.setItem(s, String(Date.now()));
      });
    }
    function m() {
      return f(s);
    }
    function p() {
      h(function (e) {
        return e.setItem(u, String(Date.now()));
      });
    }
    function _() {
      return f(u);
    }
    function f(e) {
      var t;
      return (t = h(function (t) {
        var n = t.getItem(e);
        if (n == null) return !1;
        t.removeItem(e);
        var r = Date.now() - Number(n);
        return r >= 0 && r <= c;
      })) != null
        ? t
        : !1;
    }
    function g() {
      h(function (e) {
        return e.removeItem(s);
      });
    }
    function h(t) {
      try {
        return r("WAWebSessionStorage") == null
          ? null
          : t(r("WAWebSessionStorage"));
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[login] pairing mark storage failed",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
          null
        );
      }
    }
    ((l.PAIRED_ON_LOGIN_MAX_AGE_MS = c),
      (l.markPairedOnLogin = d),
      (l.takePairedOnLogin = m),
      (l.markAvailableOnLogin = p),
      (l.takeAvailableOnLogin = _),
      (l.clearPairedOnLogin = g));
  },
  98,
);
