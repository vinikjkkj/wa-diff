__d(
  "WAWebBizBroadcastProAccountInsightsWindow",
  [],
  function (t, n, r, o, a, i) {
    var e = [7, 30, 60, 90],
      l = 30,
      s = 1440 * 60;
    function u(e, t) {
      if (e === 90) return { end: null, start: null, windowDays: e };
      var n = Math.floor(t / 1e3);
      return { end: n, start: n - e * s, windowDays: null };
    }
    ((i.ACCOUNT_INSIGHTS_WINDOW_DAYS_OPTIONS = e),
      (i.DEFAULT_ACCOUNT_INSIGHTS_WINDOW_DAYS = l),
      (i.getAccountInsightsWindow = u));
  },
  66,
);
