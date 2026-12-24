__d(
  "WAWebContactsAndGroupsTodoTime",
  ["fbt", "WATimeUtils", "WAWebClock", "WAWebL10N"],
  function (t, n, r, o, a, i, l, s) {
    var e = new Map();
    function u(e, t) {
      var n = Math.max(0, t - e);
      if (n < o("WATimeUtils").MINUTE_SECONDS) return h();
      if (n < o("WATimeUtils").HOUR_SECONDS) {
        var r = Math.floor(n / o("WATimeUtils").MINUTE_SECONDS);
        return s._(/*BTDS*/ "", [s._plural(r, "number")]);
      }
      if (n < o("WATimeUtils").DAY_SECONDS) {
        var a = Math.floor(n / o("WATimeUtils").HOUR_SECONDS);
        return s._(/*BTDS*/ "", [s._plural(a, "number")]);
      }
      var i = Math.floor(n / o("WATimeUtils").DAY_SECONDS);
      return s._(/*BTDS*/ "", [s._plural(i, "number")]);
    }
    function c(e, t) {
      var n,
        r = Math.max(0, t - e);
      if (r < o("WATimeUtils").MINUTE_SECONDS) return h();
      var a = m(r),
        i = a[0],
        l = a[1];
      return (n = p(i, l)) != null ? n : u(e, t);
    }
    function d(e, t) {
      var n = o("WAWebClock").Clock.membershipApprovalRequestSectionDate(e);
      return n.key ===
        o("WAWebClock").Clock.membershipApprovalRequestSectionDate(t).key
        ? c(e, t)
        : n.date;
    }
    function m(e) {
      return e < o("WATimeUtils").HOUR_SECONDS
        ? [Math.floor(e / o("WATimeUtils").MINUTE_SECONDS), "minute"]
        : e < o("WATimeUtils").DAY_SECONDS
          ? [Math.floor(e / o("WATimeUtils").HOUR_SECONDS), "hour"]
          : [Math.floor(e / o("WATimeUtils").DAY_SECONDS), "day"];
    }
    function p(e, t) {
      var n, r;
      return (n = (r = _(t)) == null ? void 0 : r.format(e)) != null ? n : null;
    }
    function _(t) {
      var n = r("WAWebL10N").getNormalizedLocale().replace("_", "-"),
        o = n + " " + t;
      return (e.has(o) || e.set(o, g(n, t)), e.get(o));
    }
    var f = new Set(["fa", "ja"]);
    function g(e, t) {
      try {
        return Intl.NumberFormat.supportedLocalesOf([e]).length === 0
          ? null
          : new Intl.NumberFormat(e, {
              style: "unit",
              unit: t,
              unitDisplay: f.has(e.split("-")[0]) ? "short" : "narrow",
            });
      } catch (e) {
        return null;
      }
    }
    function h() {
      return s._(/*BTDS*/ "");
    }
    ((l.getTodoTimeAgo = u),
      (l.getTodoShortTime = c),
      (l.getTodoUpdateTime = d));
  },
  226,
);
