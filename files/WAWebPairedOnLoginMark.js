__d(
  "WAWebPairedOnLoginMark",
  ["WALogger", "WATimeUtils", "WAWebSessionStorage", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = "WAWebPairedOnLogin",
      u = 2 * o("WATimeUtils").MINUTE_MILLISECONDS;
    function c() {
      p(function (e) {
        return e.setItem(s, String(Date.now()));
      });
    }
    function d() {
      var e;
      return (e = p(function (e) {
        var t = e.getItem(s);
        if (t == null) return !1;
        e.removeItem(s);
        var n = Date.now() - Number(t);
        return n >= 0 && n <= u;
      })) != null
        ? e
        : !1;
    }
    function m() {
      p(function (e) {
        return e.removeItem(s);
      });
    }
    function p(t) {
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
    ((l.PAIRED_ON_LOGIN_MAX_AGE_MS = u),
      (l.markPairedOnLogin = c),
      (l.takePairedOnLogin = d),
      (l.clearPairedOnLogin = m));
  },
  98,
);
