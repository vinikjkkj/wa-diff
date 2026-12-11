__d(
  "WAWebMetaOneMobileHandoffActions",
  [
    "WAWebActiveSubscriptionProductTypes",
    "WAWebMetaOneEntryPointLogger",
    "WAWebMetaOneMobileHandoffDialog.react",
    "WAWebMetaOneMobileHandoffUtils",
    "WAWebModalManager",
    "WAWebNullFunc",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react"));
    function u(e) {
      var t = e.onClose,
        n = e.origin,
        a = n === void 0 ? "meta-one" : n,
        i = e.purchaseParams,
        l = e.quickPromotionId,
        u = e.sessionId;
      o("WAWebModalManager").ModalManager.open(
        s.jsx(r("WAWebMetaOneMobileHandoffDialog.react"), {
          onClose: t != null ? t : o("WAWebNullFunc").returnNull,
          onView: function () {
            return o(
              "WAWebMetaOneEntryPointLogger",
            ).logMetaOneMobileHandoffView(
              a,
              u,
              o(
                "WAWebActiveSubscriptionProductTypes",
              ).getActiveSubscriptionProductTypes(),
              l,
            );
          },
          qrUrl: o("WAWebMetaOneMobileHandoffUtils").getMetaOneMobileHandoffUrl(
            a,
            u,
            l,
            i,
          ),
        }),
      );
    }
    l.openMetaOneMobileHandoff = u;
  },
  98,
);
