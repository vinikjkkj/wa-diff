__d(
  "AdsInsightsTableViewSelectors",
  [
    "AdsInsightsTableViewStore",
    "AdsInsightsTimeRange",
    "adsCreateSelector",
    "adsCreateStoreThunkSelector",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateStoreThunkSelector")(
        r("AdsInsightsTableViewStore"),
        function () {
          return r("AdsInsightsTableViewStore").get();
        },
      ),
      s = r("adsCreateSelector")(
        [e],
        function (t) {
          return t().timeRange;
        },
        {
          equal: function (t, n) {
            return r("AdsInsightsTimeRange").equals(t, n);
          },
          name: i.id + ".timeRangeSelector",
        },
      );
    ((l.viewSelector = e), (l.timeRangeSelector = s));
  },
  98,
);
