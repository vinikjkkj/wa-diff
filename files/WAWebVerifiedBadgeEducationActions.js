__d(
  "WAWebVerifiedBadgeEducationActions",
  [
    "JSResourceForInteraction",
    "WAWebCheckmarkInfoModal.react",
    "WAWebLazyLoadLoading.react",
    "WAWebLazyLoadedRetriable",
    "WAWebLoadable",
    "WAWebMetaOneSubscriptionActions",
    "WAWebModalManager",
    "WAWebVerifiedBadgeGating",
    "WDSDialogBridge",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = r("WAWebLoadable")({
        loader: r("WAWebLazyLoadedRetriable")(function () {
          return r("JSResourceForInteraction")(
            "WAWebVerifiedBadgeEducationDialog.react",
          )
            .__setRef("WAWebVerifiedBadgeEducationActions")
            .load();
        }, "VerifiedBadgeEducationDialog"),
        loading: function (t) {
          var e = t.error,
            n = t.retry;
          return s.jsx(r("WAWebLazyLoadLoading.react"), {
            error: !!e,
            retry: n,
          });
        },
      });
    function c() {
      var e = o("WAWebVerifiedBadgeGating").getVerifiedBadgeEducationVariant(
        o("WAWebVerifiedBadgeGating").hasVerifiedBadgeBenefit(),
        o("WAWebMetaOneSubscriptionActions").hasActiveMetaOneSubscription(),
      );
      if (e === "legacy") {
        o("WAWebModalManager").ModalManager.open(
          s.jsx(r("WAWebCheckmarkInfoModal.react"), {}),
        );
        return;
      }
      o("WDSDialogBridge").openWDSDialog(s.jsx(u, { onFallback: c }));
    }
    l.openVerifiedBadgeEducation = c;
  },
  98,
);
