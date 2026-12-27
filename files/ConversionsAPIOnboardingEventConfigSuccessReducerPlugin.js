__d(
  "ConversionsAPIOnboardingEventConfigSuccessReducerPlugin",
  ["LoadObject"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          return r("LoadObject").withValue(n.result, { creatorModuleID: i.id });
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
