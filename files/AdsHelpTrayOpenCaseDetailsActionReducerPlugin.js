__d(
  "AdsHelpTrayOpenCaseDetailsActionReducerPlugin",
  ["AdsHelpTrayNavigationHelper", "CSS", "ExecutionEnvironment"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {
        reduce: function (n, a) {
          var t = n.navigationStack,
            i = a.data,
            l = i.callerID,
            s = i.caseID;
          return (
            (t = []),
            (t = o("AdsHelpTrayNavigationHelper").concatToNavigationStack(t, {
              contentType: "SUPPORT_CASE",
              id: s,
              callerID: l,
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
