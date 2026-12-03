__d(
  "WAWebBizBroadcastPerformanceExplainedModalLoadable",
  [
    "JSResourceForInteraction",
    "WAWebBizBroadcastDialogLoading.react",
    "WAWebBizBroadcastsHomeStrings",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = r("WAWebLazyLoadedRetriable")(async function () {
        var e = await r("JSResourceForInteraction")(
          "WAWebBizBroadcastPerformanceExplainedModal.react",
        )
          .__setRef("WAWebBizBroadcastPerformanceExplainedModalLoadable")
          .load();
        return e;
      }, "BizBroadcastPerformanceExplainedModal"),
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
            ).getPerformanceExplainedTitle(),
          });
        },
        renderLoadingImmediately: !0,
      });
    l.WAWebBizBroadcastPerformanceExplainedModalLoadable = c;
  },
  98,
);
