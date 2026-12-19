__d(
  "WAWebBizBroadcastProWebOnboardingModalLoadable",
  [
    "JSResourceForInteraction",
    "WAWebLoadingModal.react",
    "WAWebModal.react",
    "WAWebModalLoadable",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = r("WAWebModalLoadable")(
        r("JSResourceForInteraction")(
          "WAWebBizBroadcastProWebOnboardingModal.react",
        ).__setRef("WAWebBizBroadcastProWebOnboardingModalLoadable"),
        "BizBroadcastProWebOnboardingModal",
        function (e) {
          return s.jsx(r("WAWebLoadingModal.react"), {
            error: !!e.error,
            theme: o("WAWebModal.react").ModalTheme.BizBroadcastVerifyOnPhone,
          });
        },
      );
    l.WAWebBizBroadcastProWebOnboardingModalLoadable = u;
  },
  98,
);
