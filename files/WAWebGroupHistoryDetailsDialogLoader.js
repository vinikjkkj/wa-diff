__d(
  "WAWebGroupHistoryDetailsDialogLoader",
  [
    "JSResourceForInteraction",
    "WAWebLazyLoadedRetriable",
    "WAWebNoop",
    "WDSDialogBridge",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = r("WAWebLazyLoadedRetriable")(function () {
        return r("JSResourceForInteraction")(
          "WAWebGroupHistoryDetailsDialog.react",
        )
          .__setRef("WAWebGroupHistoryDetailsDialogLoader")
          .load();
      }, "WAWebGroupHistoryDetailsDialog");
    async function c(e) {
      var t = e.author,
        n = e.metadata,
        a = e.returnFocusTo,
        i = o("WDSDialogBridge").captureWDSDialogRequestCheckpoint(),
        l;
      try {
        l = await u();
      } catch (e) {
        return;
      }
      i() &&
        o("WDSDialogBridge").openWDSDialogWithLifetime(
          s.jsx(l, { author: t, metadata: n }),
          r("WAWebNoop"),
          a,
        );
    }
    l.openGroupHistoryDetailsDialog = c;
  },
  98,
);
