__d(
  "BillingPayNowLandingViewResources",
  [
    "BillingPayNowLandingViewResources_account.graphql",
    "JSResourceForInteraction",
    "RelayHooks",
    "deferredLoadComponent",
    "lazyLoadComponent",
    "react",
    "requireDeferredForDisplay",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["account"],
      s = ["account"],
      u,
      c,
      d = c || (c = o("react")),
      m =
        u !== void 0
          ? u
          : (u = n("BillingPayNowLandingViewResources_account.graphql")),
      p = r("lazyLoadComponent")(
        r("JSResourceForInteraction")(
          "BillingPayNowLandingView.react",
        ).__setRef("BillingPayNowLandingViewResources"),
      ),
      _ = r("deferredLoadComponent")(
        r("requireDeferredForDisplay")(
          "BillingPayNowLandingViewLegacy.react",
        ).__setRef("BillingPayNowLandingViewResources"),
      );
    function f(t) {
      var n = t.account,
        r = babelHelpers.objectWithoutPropertiesLoose(t, e),
        a = o("RelayHooks").useFragment(m, n);
      return d.jsx(p, babelHelpers.extends({}, r, { account: a }));
    }
    f.displayName = f.name + " [from " + i.id + "]";
    function g(e) {
      var t = e.account,
        n = babelHelpers.objectWithoutPropertiesLoose(e, s),
        r = o("RelayHooks").useFragment(m, t);
      return d.jsx(_, babelHelpers.extends({}, n, { account: r }));
    }
    ((g.displayName = g.name + " [from " + i.id + "]"),
      (l.BillingPayNowLandingView = f),
      (l.BillingPayNowLandingViewLegacy = g));
  },
  98,
);
