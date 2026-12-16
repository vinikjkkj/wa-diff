__d(
  "WAWebSafariUserAgent",
  [],
  function (t, n, r, o, a, i) {
    var e = /Version\/[\w.,]+ .*Safari\//i,
      l = /Version\/[\w.,]+ .*Mobile\/\w+ Safari/i,
      s =
        /(Chrome|Chromium|CriOS|Edg|EdgA|EdgiOS|OPR|Opera|OPiOS|Firefox|FxiOS|Android|GSA\/|DuckDuckGo|Ddg\/|Epiphany|Mobile ?Safari)/i;
    function u(t) {
      if (t === void 0) {
        var n, r;
        t =
          (n = (r = self.navigator) == null ? void 0 : r.userAgent) != null
            ? n
            : "";
      }
      return e.test(t) && !l.test(t) && !s.test(t);
    }
    i.isSafariUserAgent = u;
  },
  66,
);
