__d(
  "AdsBusinessIntegrityTwoFactorModalUtils",
  [
    "DOM",
    "ReactDOM",
    "deferredLoadComponent",
    "react",
    "requireDeferredForDisplay",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = r("deferredLoadComponent")(
        r("requireDeferredForDisplay")(
          "AdsBusinessIntegrityPostAuthenticationModal.react",
        ).__setRef("AdsBusinessIntegrityTwoFactorModalUtils"),
      ),
      c = r("deferredLoadComponent")(
        r("requireDeferredForDisplay")(
          "AdsBusinessIntegrityAuthenticationModal.react",
        ).__setRef("AdsBusinessIntegrityTwoFactorModalUtils"),
      );
    function d(e) {
      e === void 0 && (e = !0);
      var t = o("ReactDOM").createRoot(r("DOM").create("div"));
      t.render(s.jsx(c, { showSuccessModalOnComplete: e }));
    }
    function m() {
      var e = o("ReactDOM").createRoot(r("DOM").create("div"));
      e.render(s.jsx(u, {}));
    }
    ((l.showAdsBusinessIntegrityAuthenticationModal = d),
      (l.showAdsBusinessIntegrityPostAuthenticationModal = m));
  },
  98,
);
