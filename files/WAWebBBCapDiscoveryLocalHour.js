__d(
  "WAWebBBCapDiscoveryLocalHour",
  ["WAWebUserPrefsStore", "WAWebUserUtils"],
  function (t, n, r, o, a, i, l) {
    var e = "bb_cap_discovery_banner_local_hour",
      s = 36e5;
    function u(e) {
      var t = p();
      if (t == null) return null;
      var n = t.startMs + s;
      return e < n || t.localDay === _(e) ? n : null;
    }
    function c(e) {
      if (o("WAWebUserUtils").getMaybeMeDeviceId() == null) return !1;
      var t = u(e);
      return t == null || e < t;
    }
    function d(t) {
      var n = o("WAWebUserUtils").getMaybeMeDeviceId();
      n == null ||
        u(t) != null ||
        r("WAWebUserPrefsStore").setUser(e, {
          deviceId: n,
          localDay: _(t),
          startMs: t,
        });
    }
    function m() {
      r("WAWebUserPrefsStore").setUser(e);
    }
    function p() {
      var t = r("WAWebUserPrefsStore").getUser(e);
      if (t == null || typeof t != "object") return null;
      var n = t.deviceId,
        a = t.localDay,
        i = t.startMs;
      return typeof i != "number" ||
        typeof a != "string" ||
        n !== o("WAWebUserUtils").getMaybeMeDeviceId()
        ? null
        : { localDay: a, startMs: i };
    }
    function _(e) {
      var t = new Date(e);
      return t.getFullYear() + "-" + (t.getMonth() + 1) + "-" + t.getDate();
    }
    ((l.getLocalHourEndMs = u),
      (l.isLocalHourOpen = c),
      (l.startLocalHourIfNeeded = d),
      (l.clearLocalHour = m));
  },
  98,
);
