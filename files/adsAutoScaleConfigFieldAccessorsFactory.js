__d(
  "adsAutoScaleConfigFieldAccessorsFactory",
  ["AdsAdObjectsAccessorUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n;
      return babelHelpers.extends(
        {},
        (n = o("AdsAdObjectsAccessorUtils")).baseFieldAccessorFactory(e, t),
        {
          budget_value: n.basicFieldAccessorFactory(e, t, "budget_value"),
          budget_value_type: n.basicFieldAccessorFactory(
            e,
            t,
            "budget_value_type",
          ),
          is_enabled: n.basicFieldAccessorFactory(e, t, "is_enabled"),
        },
      );
    }
    l.default = e;
  },
  98,
);
