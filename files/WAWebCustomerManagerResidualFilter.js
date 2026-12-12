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
      return o("WAWebCustomerManagerProfileQueryPlan").hasResidual(t)
        ? e.filter(s(t, n, r, a))
        : e;
    }
    function s(e, t, n, r) {
      var a = e.clientFilterKeys,
        i = e.options,
        l = e.query,
        s = a.map(function (e) {
          return o("WAWebCustomerManagerFilterRegistry")
            .getFilterSpec(e)
            .matcher(i);
        }),
        u = o(
          "WAWebCustomerManagerLocalSearch",
        ).createCustomerSearchQueryMatcher(l, n);
      return function (e) {
        return (
          s.every(function (t) {
            return t(e);
          }) &&
          u(
            e,
            t == null ? void 0 : t.get(String(e.chatJid)),
            r == null ? void 0 : r.get(String(e.chatJid)),
          )
        );
      };
    }
    ((l.filterCustomersByResidual = e), (l.createCustomerResidualMatcher = s));
  },
  98,
);
