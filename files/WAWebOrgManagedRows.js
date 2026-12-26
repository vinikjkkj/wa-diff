__d(
  "WAWebOrgManagedRows",
  ["shallowEqual"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      return t.length === e.length &&
        t.every(function (t, n) {
          return r("shallowEqual")(t, e[n]);
        })
        ? e
        : t;
    }
    l.keepRowsIfEqual = e;
  },
  98,
);
