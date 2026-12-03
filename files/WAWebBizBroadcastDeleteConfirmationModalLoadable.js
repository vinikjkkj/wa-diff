__d(
  "WAWebBizBroadcastDeleteConfirmationModalLoadable",
  [
    "JSResourceForInteraction",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "WAWebLoadableWDSDialog.react",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = r("WAWebLazyLoadedRetriable")(async function () {
        var e = await r("JSResourceForInteraction")(
          "WAWebBizBroadcastDeleteConfirmationModal.react",
        )
          .__setRef("WAWebBizBroadcastDeleteConfirmationModalLoadable")
          .load();
        return e;
      }, "BizBroadcastDeleteConfirmationModal"),
      c = r("WAWebLoadable")({
        loader: u,
        loading: function (t) {
          var e = t.error;
          return s.jsx(
            o("WAWebLoadableWDSDialog.react").WAWebLoadableWDSDialogLoading,
            { error: e != null },
          );
        },
        renderLoadingImmediately: !0,
      });
    function d(e) {
      o("WAWebLoadableWDSDialog.react").openWAWebLoadableWDSDialog(
        s.jsx(c, babelHelpers.extends({}, e)),
      );
    }
    ((l.WAWebBizBroadcastDeleteConfirmationModalLoadable = c),
      (l.openBizBroadcastDeleteConfirmationModal = d));
  },
  98,
);
