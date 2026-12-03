__d(
  "WAWebBizAIPaymentNativeMethodsAdapter",
  [
    "WAWebBizFrontendGatingUtils",
    "WAWebConnGetters",
    "WAWebConnModel",
    "WAWebPrimaryFeaturesModel",
    "WAWebUprPaymentKeySyncGating",
    "WAWebUserPrefsCustomPaymentMethods",
    "WAWebUserPrefsKeys",
    "WAWebUserPrefsLocalStorage",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      return o(
        "WAWebBizFrontendGatingUtils",
      ).isCustomPaymentMethodsSyncEnabled();
    }
    function s() {
      return (
        o("WAWebConnGetters").getIsSMB(o("WAWebConnModel").Conn) &&
        o("WAWebPrimaryFeaturesModel").PrimaryFeatures
          .customPaymentMethodsSyncSupport &&
        o("WAWebUprPaymentKeySyncGating").isCustomPaymentMethodsSyncEnabled()
      );
    }
    function u() {
      var e = r("WAWebUserPrefsLocalStorage").getItemFromLocalStorage(
        o("WAWebUserPrefsKeys").KEYS.CUSTOM_PAYMENT_METHODS,
      );
      if (e == null) return { count: null, pix: null, status: "unknown" };
      var t = o("WAWebUserPrefsCustomPaymentMethods").getPIX();
      return t != null
        ? { count: 1, pix: babelHelpers.extends({}, t), status: "available" }
        : { count: 0, pix: null, status: "available" };
    }
    function c() {
      var e = r("WAWebUserPrefsLocalStorage").getItemFromLocalStorage(
        o("WAWebUserPrefsKeys").KEYS.CUSTOM_PAYMENT_METHODS,
      );
      if (e == null) return { count: null, keys: null, status: "unknown" };
      var t = o("WAWebUserPrefsCustomPaymentMethods")
        .getAllUprStoredKeys()
        .filter(function (e) {
          return o(
            "WAWebUprPaymentKeySyncGating",
          ).isCustomPaymentMethodsSyncEnabledForCountry(e.country);
        });
      return { count: t.length, keys: t, status: "available" };
    }
    function d() {
      return { pix: u(), upr: c() };
    }
    ((l.isNativeSyncEligible = e),
      (l.isUprSyncEligible = s),
      (l.readPixSnapshot = u),
      (l.readUprSnapshot = c),
      (l.readNativeMethodsSnapshot = d));
  },
  98,
);
