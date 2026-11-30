__d(
  "AdsHelpTrayOpenGuidedFixRestrictionInfoReducerPlugin",
  ["AdsHelpTrayNavigationHelper", "CSS", "ExecutionEnvironment"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {
        reduce: function (n, a) {
          var t = n.navigationStack,
            i = a.data.violationType,
            l = o("AdsHelpTrayNavigationHelper").getCurrentNavigationState(n);
          return (
            (l.contentType !== "GUIDED_FIX_RESTRICTION_INFO" ||
              l.violationType !== i) &&
              (t = o("AdsHelpTrayNavigationHelper").concatToNavigationStack(t, {
                contentType: "GUIDED_FIX_RESTRICTION_INFO",
                violationType: i,
              })),
            (e || (e = r("ExecutionEnvironment"))).canUseDOM &&
              document.body &&
              o("CSS").conditionClass(document.body, "has-helptray", !0),
            babelHelpers.extends({}, n, { isTrayOpen: !0, navigationStack: t })
          );
        },
      },
      u = s;
    l.default = u;
  },
  98,
);
