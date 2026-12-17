__d(
  "WAWebBizBroadcastProAccountInsightsWindow",
  [],
  function (t, n, r, o, a, i) {
    var e = [7, 30, 60, 90],
      l = 30,
      s = 30,
      u = [30, 60, 90],
      c = 1440 * 60;
    function d(e, t) {
      if (e === 90) return { end: null, start: null, windowDays: e };
      var n = Math.floor(t / 1e3);
      return { end: n, start: n - e * c, windowDays: null };
    }
    ((i.ACCOUNT_INSIGHTS_WINDOW_DAYS_OPTIONS = e),
      (i.DEFAULT_ACCOUNT_INSIGHTS_WINDOW_DAYS = l),
      (i.TOP_BROADCASTS_WINDOW_DAYS = s),
      (i.ACCOUNT_INSIGHTS_FALLBACK_ORDER = u),
      (i.getAccountInsightsWindow = d));
  },
  66,
);
