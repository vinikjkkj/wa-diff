__d(
  "BillingWizardContext",
  [
    "BillingContextFactory",
    "BillingWizardGKConfig",
    "BillingWizardQEConfig",
    "RelayHooks",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = o("BillingContextFactory").buildBillingContextFactory(
        o("BillingWizardQEConfig").BillingWizardQEConfig,
        o("BillingWizardGKConfig").BillingWizardGKConfig,
      ),
      c = u.BillingContext,
      d = u.BillingContextProvider,
      m = u.useBillingGK,
      p = u.useBillingQE,
      _ = u.useBillingWizardApp,
      f = u.useBillingWizardEntryPoint,
      g = u.useBillingWizardProduct,
      h = u.useBillingWizardUpsells;
    function y(e) {
      var t = e.appType,
        n = e.billingEntryPoint,
        r = e.children,
        a = e.paymentAccountID,
        i = e.queryRef,
        l = o("RelayHooks").usePreloadedQuery(
          o("BillingContextFactory").BillingContextFactoryQuery,
          i,
        );
      return s.jsx(d, {
        appType: t,
        billingEntryPoint: n,
        fragment: l,
        paymentAccountID: a,
        children: r,
      });
    }
    ((y.displayName = y.name + " [from " + i.id + "]"),
      (l.BillingContext = c),
      (l.BillingContextProvider = d),
      (l.useBillingGK = m),
      (l.useBillingQE = p),
      (l.useBillingWizardApp = _),
      (l.useBillingWizardEntryPoint = f),
      (l.useBillingWizardProduct = g),
      (l.useBillingWizardUpsells = h),
      (l.BillingWizardContext = y));
  },
  98,
);
