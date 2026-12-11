__d(
  "WAWebBizBroadcastAfterPartyModalLoadable",
  [
    "JSResourceForInteraction",
    "WAWebBizBroadcastDialogLoading.react",
    "WAWebBizBroadcastsAfterPartyStrings",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "WAWebNoop",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = e.useState;
    function c(e) {
      var t = e.onDismiss,
        n = e.onLoadFailure,
        a = e.onSendToMore,
        i = u(function () {
          var e;
          return (e = d.getModuleIfRequired()) != null
            ? e
            : r("WAWebLoadable")({
                loader: function () {
                  return m().catch(function (e) {
                    throw (n(), e);
                  });
                },
                loading: function () {
                  return s.jsx(r("WAWebBizBroadcastDialogLoading.react"), {
                    error: !1,
                    retry: r("WAWebNoop"),
                    title: o(
                      "WAWebBizBroadcastsAfterPartyStrings",
                    ).getAfterPartyTitle(),
                  });
                },
                renderLoadingImmediately: !0,
              });
        }),
        l = i[0];
      return s.jsx(l, { onDismiss: t, onSendToMore: a });
    }
    c.displayName = c.name + " [from " + i.id + "]";
    var d = r("JSResourceForInteraction")(
        "WAWebBizBroadcastAfterPartyModal.react",
      ).__setRef("WAWebBizBroadcastAfterPartyModalLoadable"),
      m = r("WAWebLazyLoadedRetriable")(function () {
        return d.load();
      }, "BizBroadcastAfterPartyModal");
    l.WAWebBizBroadcastAfterPartyModalLoadable = c;
  },
  98,
);
