__d(
  "adsPETimeRangeSelector",
  [
    "AdsAccountStore",
    "AdsPEStatRangeUIStoreSelectors",
    "adsCreateSelector",
    "adsPETimeRangeSelectorUtils",
    "isFalsey",
    "shallowEqual",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("adsCreateSelector")(
        [
          r("AdsAccountStore").getSelectedAccount,
          o("AdsPEStatRangeUIStoreSelectors").getStatRangeStringSelector,
          o("AdsPEStatRangeUIStoreSelectors")
            .getStatRangeWithoutAccountSelector,
          o("AdsPEStatRangeUIStoreSelectors").getRangeTypeSelector,
        ],
        function (t, n, o, a) {
          var e = a(),
            i = null;
          if (r("isFalsey")(e))
            if (t.hasValueWithoutError()) {
              var l = t.getValueEnforcing(),
                s = l.timezone_id;
              i = n(s);
            } else i = o();
          return { rangeType: e, statRange: i };
        },
        { equal: r("shallowEqual"), name: i.id + ".dataSelector" },
      ),
      s = r("adsCreateSelector")(
        [e],
        function (t) {
          var e = t.rangeType,
            n = t.statRange;
          return o("adsPETimeRangeSelectorUtils").adsPETimeRange(e, n);
        },
        { name: i.id + ".adsPETimeRangeSelector" },
      ),
      u = s;
    l.default = u;
  },
  98,
);
