__d(
  "WAWebCancelHatchPreapprovedPurchase",
  [
    "fbt",
    "WAWebHatchPreapprovedPurchasesStore",
    "WAWebHatchWalletLogging",
    "WAWebToast.react",
    "WAWebToastManager",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react")),
      c = new Set(["exchange_failed", "failure", "unreadable"]);
    async function d(e) {
      var t = await o(
        "WAWebHatchPreapprovedPurchasesStore",
      ).cancelListedHatchPreapprovedPurchase(e);
      if (t == null) {
        o("WAWebHatchWalletLogging").logHatchPreapprovedPurchaseCancelResult(
          e,
          "failed",
        );
        return;
      }
      if (t.kind === "ok") {
        o("WAWebHatchWalletLogging").logHatchPreapprovedPurchaseCancelResult(
          e,
          t.value,
        );
        return;
      }
      if (
        t.kind === "unavailable" &&
        c.has(t.reason) &&
        (await o(
          "WAWebHatchPreapprovedPurchasesStore",
        ).refreshHatchPreapprovedPurchases(),
        !m(e))
      ) {
        o("WAWebHatchWalletLogging").logHatchPreapprovedPurchaseCancelResult(
          e,
          "cancelled",
        );
        return;
      }
      (o("WAWebHatchWalletLogging").logHatchPreapprovedPurchaseCancelResult(
        e,
        "failed",
      ),
        o("WAWebToastManager").ToastManager.open(
          u.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
        ));
    }
    function m(e) {
      return o("WAWebHatchPreapprovedPurchasesStore")
        .getHatchPreapprovedPurchasesSnapshot()
        .purchases.some(function (t) {
          var n = t.id;
          return n === e;
        });
    }
    l.cancelHatchPreapprovedPurchaseFromWallet = d;
  },
  226,
);
