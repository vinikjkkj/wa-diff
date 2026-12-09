__d(
  "WAWebCustomerManagerResidualFilter",
  [
    "WAWebCustomerManagerFilterRegistry",
    "WAWebCustomerManagerLocalSearch",
    "WAWebCustomerManagerProfileQueryPlan",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, r, a) {
      var i = t.clientFilterKeys,
        l = t.options,
        s = t.query;
      if (
        i.length === 0 &&
        !o("WAWebCustomerManagerProfileQueryPlan").isSearchQueryActive(s)
      )
        return e;
      var u = i.map(function (e) {
          return o("WAWebCustomerManagerFilterRegistry")
            .getFilterSpec(e)
            .matcher(l);
        }),
        c = o(
          "WAWebCustomerManagerLocalSearch",
        ).createCustomerSearchQueryMatcher(s, r);
      return e.filter(function (e) {
        return (
          u.every(function (t) {
            return t(e);
          }) &&
          c(
            e,
            n == null ? void 0 : n.get(String(e.chatJid)),
            a == null ? void 0 : a.get(String(e.chatJid)),
          )
        );
      });
    }
    l.filterCustomersByResidual = e;
  },
  98,
);
