__d(
  "WAWebBBCapDiscoveryBannerState",
  [
    "Promise",
    "WAWebBBCapDiscoveryArm",
    "WAWebBBCapDiscoveryNuxSyncWriter",
    "WAWebNux",
    "WAWebUserPrefsNuxPreferences",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = "banner_start_",
      u = "banner_retired",
      c = 7,
      d = /^\d{8}$/;
    function m() {
      var e = String(o("WAWebNux").getBBCapDiscoveryNuxSyncKey(s)),
        t = String(o("WAWebNux").getBBCapDiscoveryNuxSyncKey(u)),
        n = o("WAWebUserPrefsNuxPreferences").getNuxSyncList(),
        r = n
          .filter(function (t) {
            return t.startsWith(e);
          })
          .map(function (t) {
            return t.slice(e.length);
          })
          .filter(function (e) {
            return d.test(e);
          })
          .sort();
      return { firstShownDayUtc: r[0], retired: n.includes(t) };
    }
    function p(e) {
      return new Date(e).toISOString().slice(0, 10).replaceAll("-", "");
    }
    function _(e) {
      return Date.UTC(
        Number(e.slice(0, 4)),
        Number(e.slice(4, 6)) - 1,
        Number(e.slice(6, 8)) + c,
      );
    }
    function f(e, t) {
      return (
        !e.retired && (e.firstShownDayUtc == null || t < _(e.firstShownDayUtc))
      );
    }
    function g(t) {
      return m().firstShownDayUtc != null
        ? (e || (e = n("Promise"))).resolve()
        : o("WAWebBBCapDiscoveryNuxSyncWriter").acknowledgeDiscoveryKey(
            "" + s + p(t),
          );
    }
    function h() {
      return o("WAWebBBCapDiscoveryNuxSyncWriter").acknowledgeDiscoveryKey(u);
    }
    function y() {
      if (o("WAWebBBCapDiscoveryArm").isBBCapDiscoveryEnabled()) {
        var e = m();
        e.firstShownDayUtc != null && !e.retired && h();
      }
    }
    ((l.readBannerSyncState = m),
      (l.utcCalendarDate = p),
      (l.bannerRunEndMs = _),
      (l.isWithinBannerRun = f),
      (l.recordBannerDisplay = g),
      (l.retireBanner = h),
      (l.retireBannerOnToolsRowEntry = y));
  },
  98,
);
