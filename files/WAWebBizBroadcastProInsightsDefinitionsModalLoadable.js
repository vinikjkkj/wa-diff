__d(
  "WAWebBizBroadcastProInsightsDefinitionsModalLoadable",
  [
    "JSResourceForInteraction",
    "WAWebBizBroadcastDialogLoading.react",
    "WAWebBizBroadcastsHomeStrings",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")(
          "WAWebBizBroadcastProInsightsDefinitionsModal.react",
        )
          .__setRef("WAWebBizBroadcastProInsightsDefinitionsModalLoadable")
          .load();
      }, "BizBroadcastProInsightsDefinitionsModal"),
      c = r("WAWebLoadable")({
        loader: u,
        loading: function (t) {
          var e = t.error,
            n = t.retry;
          return s.jsx(r("WAWebBizBroadcastDialogLoading.react"), {
            error: !!e,
            retry: n,
            title: o(
              "WAWebBizBroadcastsHomeStrings",
            ).getPerformanceInsightsSectionTitle(),
          });
        },
        renderLoadingImmediately: !0,
      });
    l.WAWebBizBroadcastProInsightsDefinitionsModalLoadable = c;
  },
  98,
);
