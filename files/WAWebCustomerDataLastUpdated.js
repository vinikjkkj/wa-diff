__d(
  "WAWebCustomerDataLastUpdated",
  ["fbt", "WATimeUtils"],
  function (t, n, r, o, a, i, l, s) {
    var e = 30;
    function u(e, t) {
      var n = [
        e == null ? void 0 : e.modifiedAt,
        t == null ? void 0 : t.modifiedAt,
      ].filter(Boolean);
      return n.length > 0 ? Math.max.apply(Math, n) : null;
    }
    function c(t) {
      var n = Math.max(0, o("WATimeUtils").unixTime() - t);
      if (n < o("WATimeUtils").MINUTE_SECONDS) return s._(/*BTDS*/ "");
      if (n < o("WATimeUtils").HOUR_SECONDS) {
        var r = Math.floor(n / o("WATimeUtils").MINUTE_SECONDS);
        return s._(/*BTDS*/ "", [s._plural(r, "count")]);
      }
      if (n < o("WATimeUtils").DAY_SECONDS) {
        var a = Math.floor(n / o("WATimeUtils").HOUR_SECONDS);
        return s._(/*BTDS*/ "", [s._plural(a, "count")]);
      }
      var i = Math.floor(n / o("WATimeUtils").DAY_SECONDS);
      return i > e
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "", [s._plural(i, "count")]);
    }
    ((l.getLastUpdatedTimestamp = u), (l.formatLastUpdated = c));
  },
  226,
);
