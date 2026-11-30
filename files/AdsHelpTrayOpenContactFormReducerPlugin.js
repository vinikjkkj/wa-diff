__d(
  "AdsHelpTrayOpenContactFormReducerPlugin",
  [
    "AdsHelpTrayNavigationHelper",
    "AdsHelpTrayUILogger",
    "CSS",
    "ExecutionEnvironment",
    "last",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {
        reduce: function (n, a) {
          var t,
            i = n.navigationStack;
          if (!n.isTrayOpen) {
            var l;
            o("AdsHelpTrayUILogger").logHelpTrayOpen(
              (l = a.source) != null ? l : "contact_support",
            );
          }
          return (
            ((t = r("last")(i)) == null ? void 0 : t.contentType) !==
              "SUPPORT_FORM" &&
              (i = o("AdsHelpTrayNavigationHelper").concatToNavigationStack(i, {
                contentType: "SUPPORT_FORM",
                id: a.assetID,
                isReadOnly: a.isReadOnly,
                lbdIssueOrPlanID: a.lbdIssueID,
                shouldPreSelectAsset: a.shouldPreSelectAsset,
                shouldSkipGranularAssetSelection:
                  a.shouldSkipGranularAssetSelection,
                issueDescription: a.issueDescription,
                showGuidanceCard: a.showGuidanceCard,
                lbdCaller: a.lbdCaller,
                source: a.source,
              })),
            (e || (e = r("ExecutionEnvironment"))).canUseDOM &&
              document.body &&
              o("CSS").conditionClass(document.body, "has-helptray", !0),
            babelHelpers.extends({}, n, { isTrayOpen: !0, navigationStack: i })
          );
        },
      },
      u = s;
    l.default = u;
  },
  98,
);
