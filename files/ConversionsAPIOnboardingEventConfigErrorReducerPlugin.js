__d(
  "ConversionsAPIOnboardingEventConfigErrorReducerPlugin",
  ["LoadObject"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          return r("LoadObject").withError(n.error, { creatorModuleID: i.id });
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
