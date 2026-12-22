__d(
  "WAWebGlobalSearchPeoplePresentation",
  ["WAWebContactModel", "WAWebContactUtils", "WAWebGlobalSearchPeopleOrder"],
  function (t, n, r, o, a, i, l) {
    var e = 100;
    function s(t, n, a) {
      if (a == null) return null;
      var i = o("WAWebContactUtils").mergeSortedContacts(
          t,
          n.map(function (e) {
            return e.outContact;
          }),
        ),
        l = o("WAWebGlobalSearchPeopleOrder").orderPeople(i, a.query, a.ranks),
        s = l.displayed !== i,
        c = s
          ? l.displayed.filter(function (e) {
              return e instanceof r("WAWebContactModel");
            })
          : null;
      return {
        order: l,
        ids:
          c == null
            ? void 0
            : c.map(function (e) {
                return e.id;
              }),
        first: c == null ? void 0 : c[0],
        metrics: {
          strategy: a.strategy,
          eligible: l.eligible,
          changed: s,
          fallback: u(a, l),
          queryLength: Math.min(a.query.trim().length, e),
        },
      };
    }
    function u(e, t) {
      if (e.strategy !== 0)
        return t.eligible
          ? e.unavailable
            ? 2
            : e.ranks == null
              ? 1
              : t.hasScores
                ? 0
                : 3
          : 4;
    }
    function c(e, t) {
      if (e == null) return null;
      if (!(t instanceof r("WAWebContactModel"))) return e.metrics;
      var n = e.metrics,
        o = e.order,
        a = o.displayed.indexOf(t) + 1;
      return a === 0
        ? n
        : babelHelpers.extends({}, n, {
            selectedRank: a,
            originalRank: o.original.indexOf(t) + 1,
          });
    }
    ((l.presentPeople = s), (l.selectedPeopleMetrics = c));
  },
  98,
);
