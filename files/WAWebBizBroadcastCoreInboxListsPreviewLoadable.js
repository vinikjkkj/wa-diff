__d(
  "WAWebBizBroadcastCoreInboxListsPreviewLoadable",
  [
    "JSResourceForInteraction",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")(
          "WAWebBizBroadcastCoreInboxListsPreview.react",
        )
          .__setRef("WAWebBizBroadcastCoreInboxListsPreviewLoadable")
          .load();
      }, "BizBroadcastCoreInboxListsPreview"),
      c = r("WAWebLoadable")({
        loader: u,
        loading: function () {
          return s.jsx(s.Fragment, {});
        },
      });
    l.WAWebBizBroadcastCoreInboxListsPreviewLoadable = c;
  },
  98,
);
