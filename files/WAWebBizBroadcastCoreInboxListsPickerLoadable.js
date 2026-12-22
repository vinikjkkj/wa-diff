__d(
  "WAWebBizBroadcastCoreInboxListsPickerLoadable",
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
          "WAWebBizBroadcastCoreInboxListsPicker.react",
        )
          .__setRef("WAWebBizBroadcastCoreInboxListsPickerLoadable")
          .load();
      }, "BizBroadcastCoreInboxListsPicker"),
      c = r("WAWebLoadable")({
        loader: u,
        loading: function () {
          return s.jsx(s.Fragment, {});
        },
      });
    l.WAWebBizBroadcastCoreInboxListsPickerLoadable = c;
  },
  98,
);
