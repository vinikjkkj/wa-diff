__d(
  "PerformanceSummaryUnrecordablePurchasesCardWidgetPlugin",
  [
    "AdsPerformanceSummaryTypes",
    "AdsUnrecordablePurchasesKillSwitch",
    "CometPlaceholder.react",
    "JSResource",
    "lazyLoadComponent",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = r("lazyLoadComponent")(
        r("JSResource")(
          "AdsUnrecordablePurchasesPerformanceSummaryCardContainer.react",
        ).__setRef("PerformanceSummaryUnrecordablePurchasesCardWidgetPlugin"),
      );
    function c(e) {
      var t = e.currentLevel,
        n = e.selectedIDsByLevel,
        r = n.get("campaign");
      return t === "campaign" && (r == null ? void 0 : r.length) === 1
        ? r[0]
        : null;
    }
    var d = {
        type: "performanceSummaryWidget",
        key: "unrecordablePurchasesCard",
        name: o("AdsPerformanceSummaryTypes").PerformanceSummaryWidgetNamesEnum
          .UnrecordablePurchasesCard,
        ContentComponent: function (t) {
          return s.jsx(r("CometPlaceholder.react"), {
            fallback: null,
            name: i.id,
            children: s.jsx(u, { campaignGroupID: c(t) }),
          });
        },
        isEnabled: function (t) {
          return (
            c(t) != null &&
            o(
              "AdsUnrecordablePurchasesKillSwitch",
            ).isUnrecordablePurchasesWarningEnabled()
          );
        },
      },
      m = d;
    l.default = m;
  },
  98,
);
