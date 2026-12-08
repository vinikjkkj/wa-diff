__d(
  "WAWebSelfLidReceiptUtils",
  ["WAWebApiContact", "WAWebUserUtils", "WAWebWidFactory", "justknobx"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      if (!r("justknobx")._("424")) return { to: e, recipient: t };
      var n = s(e),
        o = u(t, e);
      return o != null && m(n, o)
        ? { to: e, recipient: t }
        : { to: n, recipient: o };
    }
    function s(e) {
      if (!o("WAWebUserUtils").isMePnUser(e)) return e;
      var t = o("WAWebUserUtils").getMaybeMeLidUser();
      return t == null
        ? e
        : e.device == null || e.device === 0
          ? t
          : o("WAWebWidFactory").createDeviceWidFromUserAndDevice(
              t.user,
              t.server,
              e.device,
            );
    }
    function u(e, t) {
      if (e == null) return e;
      if (o("WAWebUserUtils").isMePnUser(e)) {
        var n;
        return (n = o("WAWebUserUtils").getMaybeMeLidUser()) != null ? n : e;
      }
      if (
        o("WAWebUserUtils").isMeAccount(t) &&
        e.isRegularUserPn() &&
        !e.isHosted()
      ) {
        var r;
        return (r = o("WAWebApiContact").getCurrentLid(
          o("WAWebWidFactory").asUserWidOrThrow(e),
        )) != null
          ? r
          : e;
      }
      return e;
    }
    function c(e) {
      return (e.isRegularUserPn() || e.isPnBot()) && !e.isHostedLid();
    }
    function d(e) {
      return e.isLid() || e.isHostedLid();
    }
    function m(e, t) {
      return (c(e) && d(t)) || (d(e) && c(t));
    }
    l.resolveSelfLidReceiptWids = e;
  },
  98,
);
