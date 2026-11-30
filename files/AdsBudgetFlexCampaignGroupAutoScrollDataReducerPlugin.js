__d(
  "AdsBudgetFlexCampaignGroupAutoScrollDataReducerPlugin",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = {
        reduce: function (t, n) {
          var e;
          return babelHelpers.extends({}, t, {
            needScroll: n.shouldAutoScroll,
            targetSection: (e = n.targetSection) != null ? e : null,
          });
        },
      },
      l = e;
    i.default = l;
  },
  66,
);
