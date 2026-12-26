__d(
  "createLevelFiltersFromFilterSet",
  ["AdsPELevelFilters", "adsPECustomLabelFilterUtils", "createFilterFn"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = new (r("AdsPELevelFilters"))(),
        n = e.toAPI();
      return (
        n.forEach(function (e) {
          var n,
            a = e.operator,
            i = e.value,
            l =
              (n = o(
                "adsPECustomLabelFilterUtils",
              ).getCustomLabelFilterBaseType(e.field)) != null
                ? n
                : e.field,
            s = r("createFilterFn")({ field: l, operator: a, value: i });
          t.addFilter(s, babelHelpers.extends({}, e, { field: l }));
        }),
        t
      );
    }
    l.default = e;
  },
  98,
);
